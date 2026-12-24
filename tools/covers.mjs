import { catalog } from '../content/catalog.mjs'
import { drawCover } from '../web/art/covers.js'
import {scene,save,loadFonts} from './paint.mjs'
import {mkdirSync, existsSync,readFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {loadImage} from '@napi-rs/canvas'

// Besides a low-bandwidth shared atlas, the title in your hand has its own print.
export async function covers(out='dist',cache=true){
  loadFonts()
  mkdirSync(out+'/covers',{recursive:true})
  mkdirSync(out+'/textures',{recursive:true})
  const sheet=scene(4096,4096)
  const ctx=sheet.getContext('2d'),W=4096/24
  for (const item of catalog) {
    const id=item.id
    const w=id<8?720:360,h=w*1.5
    const file=out+'/covers/'+id+'.webp'
    let pic
    if (cache && existsSync(file)) pic=await loadImage(readFileSync(file))
    else {
      pic=scene(w,h)
      drawCover(pic.getContext('2d'),item,w,h)
      save(pic,file,id<8?93:85)
    }
    if(id<384)ctx.drawImage(pic,(id%24)*W,Math.floor(id/24)*256,W,256)
  }
  save(sheet,out+'/textures/2.webp',82)
  console.log(catalog.length+' portraits and 4K case atlas')
}
if(process.argv[1]===fileURLToPath(import.meta.url))await covers('dist',false)
