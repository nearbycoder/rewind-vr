// Rebuild all browser artifacts from the locked sources, independently of the development server.
import { copyFileSync,cpSync,mkdirSync,rmSync,readFileSync,readdirSync,statSync,writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { build } from 'esbuild'
import { compile, root } from './compile.mjs'
import { covers } from './covers.mjs'
import { textures } from './textures.mjs'
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'

process.chdir(root)
for(const file of ['schema','layout'])execFileSync(process.execPath,['tools/'+file+'.mjs','--check'],{stdio:'inherit'})
compile()
const out='dist'
rmSync(out,{recursive:true,force:true})
mkdirSync(out)
cpSync('public',out,{recursive:true,filter:src=>!src.includes('/.')})
copyFileSync('.generated/game.wasm',join(out,'game.wasm'))
await build({
  entryPoints:['web/play.js','web/site.js'],format:'esm',bundle:true,charset:'utf8',splitting:true,
  target:['es2022'],minify:true,outdir:out,chunkNames:'modules/[name]-[hash]',logLevel:'info'
})
await covers(out,false)
await textures(out)
for(const [src,dest] of [
  ['vendor/blood-xr/assets/font/atlas.png','textures/letters.png'],
  ['vendor/blood-xr/assets/font/OFL.txt','textures/B612-LICENSE.txt'],
  ['vendor/blood-xr/LICENSE','blood-xr-LICENSE.txt'],['LICENSE','LICENSE.txt']
])copyFileSync(src,join(out,dest))

// The manifest is independent of timestamps and the checkout directory.
let bytes=0
const sums=[]
for(const path of readdirSync(out,{recursive:true}).sort()){
  const file=join(out,path)
  if(!statSync(file).isFile())continue
  const data=readFileSync(file)
  bytes+=data.length
  sums.push(createHash('sha256').update(data).digest('hex')+'  '+path)
}
writeFileSync(join(out,'SHA256SUMS.txt'),sums.join('\n')+'\n')
console.log(sums.length+' files • '+(bytes/1048576).toFixed(1)+' MiB including every cover, sound and the optional video')
