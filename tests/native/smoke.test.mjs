import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { byId } from '../../content/campaigns.js'
import { catalog } from '../../content/catalog.mjs'
import { fields, patrons } from '../../content/contract.js'
import { inputAt } from '../../native/replay.mjs'
import * as abi from '../../vendor/blood-xr/host/abi.js'

const script = fileURLToPath(new URL('../../native/check.mjs', import.meta.url))
const source = fileURLToPath(new URL('../../native/smoke.c', import.meta.url))

function workspace(t) {
  const cwd = mkdtempSync(join(tmpdir(), 'rewind native test-'))
  t.after(() => rmSync(cwd, { recursive: true, force: true }))
  return { cwd, env: { ...process.env, TMPDIR: cwd }, encoding: 'utf8' }
}

test('synthetic stereo input has two views and a distinct trigger down and up', () => {
  const frame = inputAt(30)
  assert.equal(frame.length, abi.IN_WORDS)
  assert.equal(frame[abi.IN_DEVICE], abi.DEVICE_UNKNOWN)
  assert.equal(frame[abi.IN_MODE], abi.MODE_VR)
  assert.equal(frame[abi.IN_VIEW_COUNT], 2)
  assert.ok(Math.abs(frame[abi.IN_VIEWS + 12] - frame[abi.IN_VIEWS + abi.VIEW_STRIDE + 12] - .064) < 1e-6)
  const button = abi.IN_HANDS + abi.HAND_STRIDE + abi.HAND_BUTTONS
  assert.equal(inputAt(29)[button], 0)
  assert.equal(frame[button], abi.BTN_TRIGGER)
  assert.equal(inputAt(35)[button], 0)
})

test('the real native game matches the WebAssembly rental, save, frames and geometry', t => {
  const options = workspace(t)
  const report = JSON.parse(execFileSync(process.execPath, [script], options))
  const result = report.matched
  assert.equal(result.titles, catalog.length)
  assert.equal(result.saveWords, 2 + fields.Ledger.length + patrons * fields.Member.length + catalog.length * fields.Tape.length)
  assert.ok(result.receiptCents > 0)
  assert.equal(result.cashCents, byId('career').cash + result.receiptCents)
  assert.equal(result.frames, 90)
  for (const key of ['instances', 'draws', 'triangles', 'meshes', 'materials']) assert.ok(result[key] > 0, key)
  for (const key of ['frameHash', 'geometryHash']) assert.match(result[key], /^[a-f0-9]{8}$/)
  assert.deepEqual(readdirSync(options.cwd), [])
})

test('the AArch64 object has the game API and the retained host detects a damaged reference', t => {
  const options = workspace(t)
  const report = JSON.parse(execFileSync(process.execPath, [script, '--android-object', '--keep'], options))
  const dir = report.artifacts
  assert.equal(existsSync(join(dir, 'source')), false)
  assert.equal(report.android.abi, 'arm64-v8a')
  assert.ok(report.android.exports >= 17)
  const object = readFileSync(join(dir, 'arm64-v8a/rewind.o'))
  assert.equal(object.length, report.android.objectBytes)
  assert.equal(object.readUInt16LE(16), 1) // ET_REL
  assert.equal(object.readUInt16LE(18), 183) // EM_AARCH64
  assert.equal(existsSync(join(dir, 'arm64-v8a/librewind.so')), false)
  assert.deepEqual(JSON.parse(execFileSync(join(dir, 'rewind-smoke'), [], options)), report.matched)

  // Flip just one expected bit. Recompile the test host against the original game.
  const header = join(dir, 'replay.h')
  const changed = readFileSync(header, 'utf8').replace(/(frame_hashes\[\] = \{\s*)(\d+)/,
    (_, prefix, hash) => prefix + ((Number(hash) ^ 1) >>> 0))
  writeFileSync(header, changed)
  const exe = join(dir, 'bad-reference')
  const rpath = process.platform === 'darwin' ? '@loader_path' : '$ORIGIN'
  execFileSync('cc', ['-std=c11', '-I', dir, source, '-L', dir, '-lrewind', '-Wl,-rpath,' + rpath, '-o', exe], options)
  const failed = spawnSync(exe, [], options)
  assert.equal(failed.status, 1)
  assert.match(failed.stderr, /Frame 0 differs/)
})

test('the Android library build diagnoses a missing NDK and conflicting flags before compiling', t => {
  const options = workspace(t)
  options.env.ANDROID_NDK_HOME = ''
  for (const [args, expected] of [
    [['--android'], /Set ANDROID_NDK_HOME/],
    [['--android', '--android-object'], /Choose either/],
  ]) {
    const run = spawnSync(process.execPath, [script, ...args], options)
    assert.equal(run.status, 1)
    assert.match(run.stderr, expected)
  }
  assert.deepEqual(readdirSync(options.cwd), [])
})

test('help needs no compiler and a failed --keep build leaves no workspace', t => {
  const options = workspace(t)
  options.env.PATH = options.cwd
  assert.match(execFileSync(process.execPath, [script, '--help'], options), /ANDROID_NDK_HOME/)
  const run = spawnSync(process.execPath, [script, '--keep'], options)
  assert.equal(run.status, 1)
  assert.match(run.stderr, /blood ENOENT/)
  assert.deepEqual(readdirSync(options.cwd), [])
})

test('the NDK produces a linked arm64-v8a library and command', {
  skip: !process.env.ANDROID_NDK_HOME && 'set ANDROID_NDK_HOME to exercise the NDK link',
}, t => {
  const options = workspace(t)
  const report = JSON.parse(execFileSync(process.execPath, [script, '--android', '--keep'], options))
  assert.ok(report.android.libraryBytes && report.android.hostBytes)
  assert.ok(existsSync(join(report.artifacts, 'arm64-v8a/librewind.so')))
  assert.ok(existsSync(join(report.artifacts, 'arm64-v8a/rewind-smoke')))
})
