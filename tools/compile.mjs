import { spawnSync } from 'node:child_process'
import { homedir,tmpdir } from 'node:os'
import { mkdirSync,statSync,mkdtempSync,rmSync } from 'node:fs'
import { delimiter, dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
export const root = fileURLToPath(new URL('../',import.meta.url))
const PATH = [process.env.PATH, join(homedir(),'.blood/bin'),'/opt/homebrew/opt/lld/bin','/usr/local/opt/lld/bin'].join(delimiter)
export function blood(args) {
  const r = spawnSync('blood', args, {cwd:root, env:{...process.env,PATH},stdio:'inherit'})
  if (r.error) throw r.error
  if (r.status) throw Error('Blood command failed. See diagnostics above.')
}
export function compile(file = '.generated/game.wasm', symbols=false) {
  mkdirSync(dirname(file), {recursive:true})
  // Incremental caches can assign different function indices after a source edit.
  // A private codegen database gives releases and tests a stable link order.
  const work=mkdtempSync(join(tmpdir(),'rewind-compile-'))
  try {
    blood(['build','game','--db',join(work,'db'),'--target','wasm32-unknown-unknown',
      '--emit','cdylib',...(symbols?['--symbols']:[]),'-o',file])
  } finally { rmSync(work,{recursive:true,force:true}) }
  console.log('Blood XR game · '+Math.round(statSync(file).size/1024)+' KiB')
}
if (process.argv[1] === fileURLToPath(import.meta.url)) compile(undefined,process.argv.includes('--debug'))
