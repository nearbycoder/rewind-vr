// node native/check.mjs [--android-object | --android] [--keep]
import { execFileSync } from 'node:child_process'
import { accessSync, constants, cpSync, mkdirSync, mkdtempSync,
  readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import { replay } from './replay.mjs'

const root = fileURLToPath(new URL('../', import.meta.url))
const flags = ['-std=c11', '-O2', '-Wall', '-Wextra', '-Werror']
// Blood would keep a compiler database for every temporary folder in ~/.cache/blood.
// This one is removed with the folder.
const here = ['--db', '.blood']
const bytes = path => statSync(path).size
const usage = `Usage: node native/check.mjs [--android-object | --android] [--keep]

Replay the WebAssembly game in a headless native host and check the results.
  --android-object  Also compile an AArch64 relocatable object with Clang and LLD.
  --android         Also link the arm64-v8a library and command using ANDROID_NDK_HOME.
  --keep            Keep successful build outputs in a private temporary directory.

No device is accessed. See docs/native.md for requirements and device checks.`

// Google's darwin-x86_64 toolchain directory is also used on Apple silicon.
function ndkBin(home = process.env.ANDROID_NDK_HOME) {
  if (!home) throw Error('Set ANDROID_NDK_HOME to the root of an installed Android NDK (r27 or newer).')
  const bin = resolve(home, 'toolchains/llvm/prebuilt', process.platform + '-x86_64', 'bin')
  for (const tool of ['clang', 'llvm-nm', 'llvm-readelf']) {
    const path = join(bin, tool)
    try { accessSync(path, constants.X_OK) }
    catch { throw Error(`Missing executable ${path}. Check ANDROID_NDK_HOME.`) }
  }
  return bin
}

function androidElf(path, type) {
  const elf = readFileSync(path)
  // ELF64, little endian, ET_REL or ET_DYN, EM_AARCH64.
  if (elf.length < 64 || elf.toString('hex', 0, 6) !== '7f454c460201' ||
      elf.readUInt16LE(16) !== type || elf.readUInt16LE(18) !== 183) {
    throw Error(`Wrong ELF architecture or file type for ${path}`)
  }
}

function androidBuild(run, dir, bin) {
  const folder = join(dir, 'arm64-v8a')
  mkdirSync(folder)
  const library = join(folder, bin ? 'librewind.so' : 'rewind.o')
  const header = join(folder, 'rewind.h')
  const cc = bin ? join(bin, 'clang') : null
  const compiler = { BLOOD_CC: cc ?? join(root, 'native/cc-object.sh') }
  run('blood', ['build', 'game', ...here, '--target', 'android-arm64', '--emit', 'cdylib',
    '--emit-header', header, '-o', library], compiler)
  androidElf(library, bin ? 3 : 1)
  const symbols = bin ? run(join(bin, 'llvm-nm'), ['-D', '-g', library]) : run('nm', ['-g', library])
  const exported = [...readFileSync(header, 'utf8').matchAll(/\b((?:bxr|store)_\w+)\(/g)].map(m => m[1])
  if (!exported.includes('bxr_frame') || !exported.includes('store_start')) throw Error('Missing game API in rewind.h')
  for (const name of exported) {
    if (!new RegExp(` T ${name}$`, 'm').test(symbols)) throw Error(`Missing Android symbol ${name}`)
  }
  const result = { abi: 'arm64-v8a', exports: exported.length }
  if (!bin) return { ...result, objectBytes: bytes(library) }

  const host = join(folder, 'rewind-smoke')
  run(cc, [...flags, '--target=aarch64-linux-android28', '-Wl,-z,max-page-size=16384',
    '-Wl,-rpath,$ORIGIN', '-I', folder, '-I', dir, 'smoke.c', '-L', folder, '-lrewind', '-o', host])
  androidElf(host, 3)
  for (const file of [library, host]) {
    const headers = run(join(bin, 'llvm-readelf'), ['-lW', file])
    const segments = headers.split('\n').filter(line => /^\s*LOAD\s/.test(line))
    if (!segments.length || !segments.every(line => Number(line.trim().split(/\s+/).at(-1)) >= 16384)) {
      throw Error(`Expected 16 KiB or greater LOAD alignment for ${file}`)
    }
  }
  return { ...result, libraryBytes: bytes(library), hostBytes: bytes(host) }
}

export async function check({ android = false, object = false, keep = false } = {}) {
  if (android && object) throw Error('Choose either --android or --android-object.')
  const bin = android ? ndkBin() : null
  const dir = mkdtempSync(join(resolve(tmpdir()), 'rewind-native-'))
  const source = join(dir, 'source')
  const run = (cmd, args, env) => execFileSync(cmd, args, {
    cwd: source, env: { ...process.env, TMPDIR: source, ...env }, encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  })
  let complete = false
  try {
    // Never contend with the web build's Blood database. Copy only the inputs,
    // including uncommitted changes. The locked math package comes from Blood's own
    // cache, or from the network when it isn't there yet.
    for (const file of ['workspace.blood', 'package.lock', 'game', 'vendor/blood-xr/engine']) {
      cpSync(join(root, file), join(source, file), { recursive: true })
    }
    run('blood', ['pkg', 'fetch'])
    cpSync(join(root, 'native/smoke.c'), join(source, 'smoke.c'))

    const mac = process.platform === 'darwin'
    const wasm = join(dir, 'rewind.wasm')
    const library = join(dir, mac ? 'librewind.dylib' : 'librewind.so')
    const host = join(dir, 'rewind-smoke')
    const build = ['build', 'game', ...here, '--emit', 'cdylib']
    run('blood', [...build, '--target', 'wasm32-unknown-unknown', '-o', wasm])
    run('blood', [...build, '--emit-header', join(dir, 'rewind.h'), '-o', library])
    writeFileSync(join(dir, 'replay.h'), await replay(readFileSync(wasm)))
    const rpath = mac ? '@loader_path' : '$ORIGIN'
    run('cc', [...flags, '-I', dir, 'smoke.c', '-L', dir, '-lrewind', '-Wl,-rpath,' + rpath, '-o', host])
    const result = {
      platform: process.platform + '-' + process.arch,
      nativeBytes: bytes(library), wasmBytes: bytes(wasm),
      matched: JSON.parse(run(host, [])),
    }
    if (android || object) result.android = androidBuild(run, dir, bin)
    if (keep) result.artifacts = dir
    complete = true
    return result
  } finally {
    rmSync(complete && keep ? source : dir, { recursive: true, force: true })
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  try {
    const { values } = parseArgs({ options: {
      android: { type: 'boolean' }, 'android-object': { type: 'boolean' }, keep: { type: 'boolean' },
      help: { type: 'boolean', short: 'h' },
    } })
    if (values.help) console.log(usage)
    else {
      const report = await check({ android: values.android, object: values['android-object'], keep: values.keep })
      console.log(JSON.stringify(report, null, 2))
    }
  } catch (error) {
    console.error(error.message)
    process.exitCode = 1
  }
}
