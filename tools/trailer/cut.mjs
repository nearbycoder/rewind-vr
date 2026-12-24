// Cuts the reels from tools/trailer.mjs into public/trailer.mp4: titles, end card, sound levels and encoding.
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { copyFileSync,readFileSync } from 'node:fs'
import { loadImage } from '@napi-rs/canvas'
import { loadFonts,save,scene,rect,grad } from '../paint.mjs'

const run=promisify(execFile),fps=30
// Reel, the mark it starts from, seconds after that, how long, and the two lines of its title.
const cuts=[
  ['street','in',.45,3.6,'Friday night, 1998','Rain, neon and late fees'],
  ['opening','in',.02,2.5,'The video store is yours','Career • Quick shifts • Sandbox'],
  ['sale','held',-.7,5,'Two hands, real work','Find the movie they mean'],
  ['tape','out',-2.7,3.4,'Be kind, rewind','Open • Check • Repair • Rewind'],
  ['tape','mended',-3.1,2.7],
  ['tape','packed',-1.8,2.5],
  ['sale','served',-4.4,3.6,'Twelve regulars','Every one of them has a story'],
  ['shelves','in',.1,3,'384 original titles','Every cover painted for this shop'],
  ['arcade','on',.1,3.1,'One more credit','Four playable arcade games'],
  ['horror','there',.7,4.5,'Something came back late','A separate, optional horror campaign'],
  ['cursed','in',.3,2.5]
]
const card=4.2

function caption(path,label,sub){
  const c=scene(1280,720),x=c.getContext('2d')
  const shade=x.createLinearGradient(0,470,0,720)
  shade.addColorStop(0,'#04091b00');shade.addColorStop(1,'#04091bb0')
  rect(x,0,470,1280,250,shade)
  x.translate(66,606);x.transform(1,0,-.156,1,0,0)
  x.font='900 66px "Barlow Condensed"'
  label=label.toUpperCase()
  const w=x.measureText(label).width+42
  rect(x,0,-64,w,79,'#0d173cf7')
  x.fillStyle='#ffce32';x.fillText(label,20,-2)
  rect(x,0,17,w,7,'#fe4871')
  x.font='700 20px "Space Mono"'
  rect(x,0,24,x.measureText(sub).width+26,38,'#142b87')
  x.fillStyle='#fff3d8';x.fillText(sub,13,50)
  save(c,path)
}
async function ending(path){
  const c=scene(1280,720),x=c.getContext('2d')
  x.imageSmoothingEnabled=false
  x.drawImage(await loadImage('public/images/storefront.png'),-140,-4,1638,728)
  x.imageSmoothingEnabled=true
  rect(x,0,0,1280,720,grad(x,0,0,820,0,'#060820e6','#07091b24'))
  x.drawImage(await loadImage('public/images/wordmark.svg'),51,128,554,284)
  x.font='900 43px "Barlow Condensed"';x.fillStyle='#ffcd32';x.fillText('FREE TO PLAY  /  OPEN SOURCE',71,486)
  x.font='700 24px "Space Mono"';x.fillStyle='#fff3da';x.fillText('WEBXR  •  DESKTOP  •  MOBILE',72,532)
  x.font='400 20px "Space Mono"';x.fillStyle='#c5cdf0';x.fillText('nearbycoder.github.io/rewind-vr',72,570)
  save(c,path)
}
export async function cut(dir){
  loadFonts()
  await ending(dir+'end.png')
  const enc=['-r',String(fps),'-pix_fmt','yuv420p','-c:v','libx264','-preset','fast','-crf','12','-c:a','pcm_s16le','-ar','48000','-ac','2']
  await Promise.all(cuts.map(async([reel,mark,after,length,label,sub],i)=>{
    const from=JSON.parse(readFileSync(dir+reel+'.json'))[mark]+after,out=dir+'cut'+i+'.mkv'
    if(label)caption(dir+'cut'+i+'.png',label,sub)
    const sound=`[0:a]aresample=48000:async=1,afade=t=in:d=0.05,afade=t=out:st=${length-.12}:d=0.12,apad=whole_dur=${length}[a]`
    const base=`[0:v]fps=${fps},scale=1280:720:flags=lanczos,setsar=1`
    const video=label?`${base}[b];[1:v]format=rgba,fade=t=in:st=0.15:d=0.12:alpha=1,fade=t=out:st=${length-.3}:d=0.18:alpha=1[t];[b][t]overlay=x='-900*pow(max(0,1-(t-.15)*3.4),2)':eval=frame[v]`:base+'[v]'
    await run('ffmpeg',['-v','error','-y','-ss',String(from),'-t',String(length),'-i',dir+reel+'.webm',...(label?['-loop','1','-t',String(length),'-i',dir+'cut'+i+'.png']:[]),
      '-filter_complex',video+';'+sound,'-map','[v]','-map','[a]','-t',String(length),...enc,out])
  }))
  // The rain carries on under the end card.
  const n=cuts.length,total=cuts.reduce((t,c)=>t+c[3],card)
  await run('ffmpeg',['-v','error','-y','-loop','1','-t',String(card),'-i',dir+'end.png','-stream_loop','-1','-i','public/sounds/rain.mp3','-i','public/sounds/doorClose.mp3',
    '-filter_complex',`[0:v]fps=${fps},setsar=1,fade=t=in:d=0.35[v];[1:a]volume=0.35,afade=t=in:d=0.4,afade=t=out:st=${card-1.1}:d=1.1[r];[2:a]volume=0.6,adelay=250:all=1[d];[r][d]amix=normalize=0:duration=first[a]`,
    '-map','[v]','-map','[a]','-t',String(card),...enc,dir+'cut'+n+'.mkv'])
  const inputs=Array.from({length:n+1},(_,i)=>['-i',dir+'cut'+i+'.mkv']).flat()
  await run('ffmpeg',['-v','error','-y',...inputs,'-filter_complex',
    inputs.filter(x=>x!=='-i').map((_,i)=>`[${i}:v][${i}:a]`).join('')+`concat=n=${n+1}:v=1:a=1[v][s];[s]loudnorm=I=-17:TP=-1.5:LRA=11,aresample=48000[a]`,
    '-map','[v]','-map','[a]','-pix_fmt','yuv420p','-c:v','libx264','-preset','slow','-crf','25','-maxrate','4500k','-bufsize','9000k','-g','60','-c:a','aac','-b:a','128k','-movflags','+faststart',dir+'promo.mp4'],{maxBuffer:1e8})
  copyFileSync(dir+'promo.mp4','public/trailer.mp4')
  console.log('public/trailer.mp4 •',total.toFixed(1),'s')
}
