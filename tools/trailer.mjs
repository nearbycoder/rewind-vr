// Re-record the promotional tape from the actual WebGL build. No external footage or music.
// Requires npm run build, Chrome and FFmpeg with libx264. Game sounds play in the site host.
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { copyFileSync,mkdirSync,writeFileSync } from 'node:fs'
import { launch } from '../tests/e2e/browser.mjs'
import { Action,Hand } from '../content/contract.js'

const fps=24
const preview=process.argv.includes('--proof')
const {page,url,errors,end}=await launch({page:{viewport:{width:1280,height:720}}})
mkdirSync('.generated/trailer',{recursive:true})
try {
  await page.goto(url+'play.html?inspect')
  await page.waitForFunction(()=>window.shift?.host?.frames>4)
  await page.evaluate(async ({Action,Hand})=>{
    const g=window.shift,h=g.host,s=h.store,c=h.canvas
    cancelAnimationFrame(h.raf)
    h.running=false
    h.last=0;h.time=0;h.controls[18]=1
    s.start(s.campaign,{seed:42})
    g.refresh()
    const video=document.createElement('canvas')
    video.width=1280;video.height=720
    const ctx=video.getContext('2d',{alpha:false})
    function load(path){const img=new Image();img.src=path;return img.decode().then(()=>img)}
    const [mark,store]=await Promise.all([load('images/wordmark.svg'),load('images/storefront.png'),...s.catalog.slice(0,8).map(i=>g.electronics.cover(i.id).decode()),document.fonts.ready])
    const cuts=[
      [0,7,'FRIDAY NIGHT, 1998','THE VIDEO STORE IS YOURS'],
      [3.25,0,'FIND THEIR MOVIE','TWELVE KINDS OF REGULARS'],
      [8.25,0,'BE KIND, REWIND','CHECK • REPAIR • REWIND'],
      [13.25,1,'384 ORIGINAL TITLES','EVERY CASE HAS A STORY'],
      [15.85,4,'HOT POPCORN','COLD SODA • STICKY FLOORS'],
      [18.15,3,'ONE MORE CREDIT','FOUR PLAYABLE ARCADE GAMES'],
      [21.25,7,'','']
    ]
    const A=Action,H=Hand
    const events=[
      [5.25,()=>g.act(A.PICK,4)],[5.78,()=>g.act(A.CARD)],[6.62,()=>g.act(A.SCAN)],[7.2,()=>g.act(A.CHARGE)],
      [8.25,()=>g.act(A.NEXT)],[8.55,()=>{g.zoomed=true}],[9,()=>g.act(A.OPEN_CASE)],[9.55,()=>g.act(A.REMOVE)],
      [9.9,()=>g.act(A.INSPECT)],[10.14,()=>{g.zoomed=false;const t=s.stock[s.a.selected];while(t.damage)g.act(A.REPAIR,t.damage)}],
      [10.53,()=>g.act(A.LOAD,H.REWINDER)],[10.9,()=>g.act(A.REWIND)],[12.8,()=>g.act(A.EJECT)],
      [16.1,()=>g.act(A.POP)],[18.4,()=>g.startGame(0)]
    ]
    let cut=-1,frame=0,op=0,now=1000
    const step=()=>{now+=1000/24;h.step(now,null,true)}
    const chrome=(t,x,y,str,sub)=>{
      ctx.save()
      ctx.translate(x,y)
      ctx.transform(1,0,-.156,1,0,0)
      ctx.font='900 66px "Barlow Condensed"'
      const width=ctx.measureText(str).width+42
      ctx.fillStyle='#0d173cf7'
      ctx.fillRect(0,-64,width,79)
      ctx.fillStyle='#ffce32'
      ctx.fillText(str,20,-2)
      ctx.fillStyle='#fe4871';ctx.fillRect(0,17,width,7)
      ctx.fillStyle='#fff2d6'
      ctx.font='700 20px "Space Mono"'
      const w=ctx.measureText(sub).width+26
      ctx.fillStyle='#142b87';ctx.fillRect(0,24,w,38)
      ctx.fillStyle='#fff3d8';ctx.fillText(sub,13,50)
      ctx.restore()
    }
    const dark=ctx.createLinearGradient(0,0,0,720)
    dark.addColorStop(0,'#09071eb0');dark.addColorStop(.24,'#0b102000')
    dark.addColorStop(.63,'#0b102000');dark.addColorStop(1,'#04091b79')
    const time=(t)=>'00:00:'+String(Math.floor(t)).padStart(2,'0')
    window.capture=async (i,need)=>{
      const t=i/24
      if(cut<cuts.length-1&&t>=cuts[cut+1][0]){
        cut++;frame=0
        h.controls[18]=cut===0?1:0
        h.go(cuts[cut][1])
        step()
      }
      while(op<events.length&&events[op][0]<=t){
        events[op][1]()
        if(s.a.selected>=0)await g.electronics.cover(s.a.selected).decode()
        op++
      }
      const [start,,label,sub]=cuts[cut],elapsed=t-start
      const k=elapsed/((cuts[cut+1]?.[0]??24)-start)
      let yaw=0,pitch=-16,fov=1.06
      if(cut===0){yaw=-11+k*17;pitch=-6;fov=1.22-.33*k}
      if(cut===1){yaw=-5+Math.max(0,k-.52)*52;pitch=-12-6*k;fov=1.1-.15*k}
      if(cut===2){yaw=-Math.max(0,Math.min(1,(elapsed-1.65)*1.4))*32;pitch=-15-13*k;fov=1.08-.12*k}
      if(cut===3){yaw=-22+43*k;pitch=-19;fov=.79}
      if(cut===4){yaw=-11+22*k;pitch=-7;fov=1.18-.14*k}
      if(cut===5){
        yaw=3-23*k;pitch=-6-4*k;fov=1.07-.49*k
        g.keys.clear();g.keys.add(elapsed<1?'down':elapsed<1.7?'right':'left')
      }
      h.flat.fov=fov
      h.flat.lookAt(Math.sin(yaw*Math.PI/180),1.57+Math.tan(pitch*Math.PI/180),-Math.cos(yaw*Math.PI/180))
      step()
      const idx=frame++
      if(!need)return
      if(cut<6){
        ctx.drawImage(c,0,0)
        ctx.fillStyle=dark;ctx.fillRect(0,0,1280,720)
        ctx.fillStyle='#fff7e7'
        ctx.shadowColor='#0a0c27';ctx.shadowBlur=6
        ctx.font='400 36px VT323';ctx.fillText('PLAY ▶',46,61);ctx.fillText(time(t),1091,61)
        ctx.shadowBlur=0
        const slide=Math.max(0,1-elapsed*3.5)
        chrome(t,65-slide*slide*660,597,label,sub)
        if(idx<4){
          for(let line=0;line<11;line++){
            const y=(idx*103+line*67)%702
            const dx=Math.round(Math.cos(line*11+idx)*16)
            ctx.drawImage(video,0,y,1280,12,dx,y,1280,12)
            ctx.fillStyle='#f4ffff3b';ctx.fillRect(0,y+8,1280,1)
          }
        }
      }else{
        ctx.imageSmoothingEnabled=false
        ctx.drawImage(store,-140,-4,1638,728)
        const shade=ctx.createLinearGradient(0,0,820,0)
        shade.addColorStop(0,'#060820dd');shade.addColorStop(1,'#07091b24')
        ctx.fillStyle=shade;ctx.fillRect(0,0,1280,720)
        ctx.imageSmoothingEnabled=true
        const ease=1-Math.pow(1-Math.min(elapsed*3.5,1),3)
        ctx.drawImage(mark,51,145-(1-ease)*104,554,284)
        ctx.font='700 26px "Space Mono"';ctx.fillStyle='#fff3da'
        ctx.fillText('WEBXR  •  DESKTOP  •  MOBILE',72,492)
        ctx.fillStyle='#ffcd32';ctx.font='900 43px "Barlow Condensed"'
        ctx.fillText('FREE TO PLAY  /  OPEN SOURCE',71,550)
      }
      return video.toDataURL('image/jpeg',.96).split(',')[1]
    }
  },{Action,Hand})
  const output='.generated/trailer/promo.mp4'
  const encode=preview?null:spawn('ffmpeg',['-loglevel','error','-y','-f','image2pipe','-framerate',String(fps),'-vcodec','mjpeg','-i','-',
    '-an','-pix_fmt','yuv420p','-c:v','libx264','-preset','slow','-crf','25','-threads','4','-g','48','-movflags','+faststart',output],{stdio:['pipe','inherit','inherit']})
  const frames=[1,4.6,7.7,9.3,10,11.9,14.2,17,20,23].map(t=>Math.floor(t*fps))
  const exit=encode&&once(encode,'exit')
  for(let i=0;i<fps*24;i++){
    const proof=frames.includes(i)
    const data=await page.evaluate(([n,needed])=>window.capture(n,needed),[i,proof||!preview])
    if(!data)continue
    const bytes=Buffer.from(data,'base64')
    if(proof)writeFileSync('.generated/trailer/'+String(i).padStart(3,'0')+'.jpg',bytes)
    if(encode&&!encode.stdin.write(bytes))await once(encode.stdin,'drain')
    if(i%96===0)console.log('Tape counter',i/fps,'s')
  }
  if(encode){
    encode.stdin.end()
    if((await exit)[0]!==0)throw Error('FFmpeg failed')
  }
  if(errors.length)throw Error(errors.join('\n'))
  if(encode)copyFileSync(output,'public/trailer.mp4')
}finally{await end()}
