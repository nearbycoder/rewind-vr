// Records the promotional tape from the real game: an emulated headset, two hands doing the job, and the game's own
// sound, in real time. No outside footage, music or voices. Needs npm run build, Chrome and FFmpeg with libx264.
//   node tools/trailer.mjs              records every reel, then cuts them together
//   node tools/trailer.mjs sale arcade  records only those reels
//   node tools/trailer.mjs --cut        cuts again from the reels already recorded
import { execFileSync } from 'node:child_process'
import { copyFileSync,existsSync,mkdirSync,readFileSync,writeFileSync } from 'node:fs'
import { launch } from '../tests/e2e/browser.mjs'
import * as hands from '../tests/e2e/hands.mjs'
import { Action as A,Hand as H,Item as I,Key as K,Phase as P,Spot as Z } from '../content/contract.js'

const dir='.generated/trailer/'
const args=process.argv.slice(2),only=args.filter(a=>!a.startsWith('--'))
mkdirSync(dir,{recursive:true})

const wait=ms=>new Promise(done=>setTimeout(done,ms))
const reels={
  // Lightning over the street, seen through the front window, then the shop behind it.
  async street({go,look,strike,mark}){
    await go(7);await look(180,-3,99);await wait(1700);mark('in')
    await wait(900);await strike(.95);await wait(1900);await look(330,-5,.6);await wait(2600);mark('turned');await wait(900)
  },
  // Rows of tubes catch one after another, and somebody comes in out of the rain.
  async opening({ctx,look,mark}){
    await look(0,-5,99);mark('in');await wait(2600);await look(0,-9,.8)
    await hands.arrival(ctx);mark('arrived');await wait(2600)
  },
  async sale({ctx,look,mark}){
    await hands.arrival(ctx);await look(0,-19,99);await wait(900);mark('in')
    const {target}=await ctx.state(),box=(await hands.caseOf(ctx,target)).index
    await hands.grab(ctx,'right',box);mark('held')
    await hands.carry(ctx,'right',box,[.02,1.3,-.27],{within:.02});await wait(700)
    await hands.carry(ctx,'right',box,hands.scanner,{within:.03});mark('scanned')
    await look(0,-13,1.6);await wait(2300)
    await hands.serve(ctx);mark('served');await wait(300)
  },
  async tape({ctx,look,mark}){
    await hands.serve(ctx)
    if((await ctx.state()).phase!==P.RETURN)throw Error('nobody brought a tape back')
    const box=(await hands.caseOf(ctx,(await ctx.state()).return_id)).index
    await look(0,-20,2);await wait(500);mark('in')
    await hands.open(ctx,box);mark('opened')
    await hands.takeOut(ctx);mark('out');await wait(500)
    await hands.mend(ctx);mark('mended')
    await look(20,-25,1.6)
    await hands.rewind(ctx);mark('rewound')
    await look(0,-20,1.6)
    await hands.pack(ctx,box);mark('packed');await wait(900)
  },
  // Out from behind the counter to put a hand on the shelves.
  async shelves({ctx,page,go,look,mark}){
    await page.evaluate(()=>shift.set('fetch',2))
    await go(6);await look(38,-4,99);await wait(1500);mark('in')
    await look(-34,-7,.45);await wait(3200);mark('end');await wait(500)
  },
  async arcade({ctx,page,go,look,mark}){
    await go(3);await look(9,-12,99);await wait(1200);mark('in')
    await hands.reach(ctx,'left',[4.99,1.29,.14],{within:.04});await hands.squeeze(ctx,'left')
    await page.waitForFunction(()=>shift.media==='game');mark('on')
    for(const [x,ms] of [[1,900],[-1,700],[.6,900],[-1,900]]){
      await page.evaluate(x=>{shift.keys.clear();shift.keys.add(x>0?'right':'left')},x);await wait(ms)
    }
    await page.evaluate(()=>shift.keys.clear());mark('end')
  },
  // Someone is standing by the snack bar. Then they are not.
  async horror({ctx,page,look,mark}){
    await look(0,-6,99);await wait(1200);mark('in')
    await page.waitForFunction(()=>shift.host.sense[41]>.12,null,{timeout:40000});mark('there')
    await look(-45,-5,.9);await wait(3600);mark('gone');await wait(1500)
  },
  async cursed({page,look,mark}){
    await page.evaluate(([A,H])=>{const s=shift.s;shift.act(A.FIND,0);shift.act(A.OPEN_CASE);shift.act(A.REMOVE);shift.act(A.LOAD,H.PLAYER);shift.act(A.PLAY);for(let i=0;i<12;i++)s.step(.5);shift.act(A.REWIND);for(let i=0;i<4;i++)s.step(.5);shift.act(A.WORLD)},[A,H])
    await look(12,-3,99);await wait(1300);mark('in');await look(-22,-4,.4);await wait(3600);mark('end')
  }
}
const query={horror:'mode=nightmare',cursed:'mode=nightmare'}

// ── Recording ──────────────────────────────────────────────────────────────────────────────────

async function record(name){
  const b=await launch({page:{viewport:{width:1280,height:720},deviceScaleFactor:1.5},args:['--autoplay-policy=no-user-gesture-required']})
  const {page,url,errors}=b,marks={}
  page.setDefaultTimeout(16000)
  const frames=async(n=3)=>{const at=await page.evaluate(()=>shift.host.frames);await page.waitForFunction(e=>shift.host.frames>=e,at+n)}
  const visit=async(q='')=>{await page.goto(url+'play.html?inspect&'+q);await page.waitForSelector('html[data-ready]',{timeout:15000});await frames()}
  const state=()=>page.evaluate(()=>({...shift.s.a})),ctx={...b,frames,visit,state}
  try{
    await page.addInitScript(()=>{
      // Someone who has worked here for a while needs no arrows.
      addEventListener('DOMContentLoaded',()=>{const wait=()=>{if(window.shift?.settings){shift.settings.learned=255}else setTimeout(wait,5)};wait()})
    })
    await hands.clockIn(ctx,'metaQuest3',query[name]??'')
    await page.evaluate(()=>{
      const h=shift.host,m=shift.mix,dest=m.ctx.createMediaStreamDestination()
      headset.fovy=1.3
      m.bus.connect(dest)
      // A head that moves like a head: it eases into a turn, and it is never quite still.
      const cam=window.cam={yaw:0,pitch:-6,to:[0,-6],ease:99,t:0}
      const speeds={left:0,right:0}
      arms.steer=(old=>()=>{
        cam.t+=1/60
        const k=Math.min(1,cam.ease/30)
        cam.vy=(cam.vy??0)+(((cam.to[0]-cam.yaw)*k)-(cam.vy??0))*(k===1?1:.09)
        cam.vp=(cam.vp??0)+(((cam.to[1]-cam.pitch)*k)-(cam.vp??0))*(k===1?1:.09)
        cam.yaw+=cam.vy;cam.pitch+=cam.vp
        const y=(cam.yaw+.55*Math.sin(cam.t*.7))*Math.PI/360,p=(cam.pitch+.4*Math.sin(cam.t*.93+1))*Math.PI/360
        headset.quaternion.set(Math.sin(p)*Math.cos(y),Math.cos(p)*Math.sin(y),-Math.sin(p)*Math.sin(y),Math.cos(p)*Math.cos(y))
        arms.look=y*2
        // Arms speed up, slow down and arrive, instead of moving at one speed.
        for(const side of ['left','right']){
          const t=arms.targets[side]
          if(!t){speeds[side]=0;continue}
          t.top??=Math.min(t.speed,.026)
          speeds[side]=Math.min(speeds[side]+.0016,t.top,Math.max(.0022,Math.min(9,t.far)*.13))
          t.speed=speeds[side]
        }
        old()
      })(arms.steer)
      const stream=h.canvas.captureStream(60)
      for(const t of dest.stream.getAudioTracks())stream.addTrack(t)
      const type=['video/webm;codecs=h264,opus','video/webm;codecs=vp9,opus','video/webm'].find(t=>MediaRecorder.isTypeSupported(t))
      const rec=window.rec=new MediaRecorder(stream,{mimeType:type,videoBitsPerSecond:45e6,audioBitsPerSecond:192e3}),parts=[]
      rec.ondataavailable=e=>parts.push(e.data)
      rec.done=new Promise(ok=>{rec.onstop=()=>ok(new Blob(parts,{type}))})
      rec.start()
      rec.began=performance.now()
    })
    const began=Date.now()
    const mark=k=>{marks[k]=(Date.now()-began)/1000}
    const look=(yaw,pitch,ease=1)=>page.evaluate(([yaw,pitch,ease])=>{cam.to=[yaw,pitch];cam.ease=ease;if(ease>50){cam.yaw=yaw;cam.pitch=pitch;cam.vy=cam.vp=0}},[yaw,pitch,ease])
    const go=async n=>{await page.evaluate(n=>shift.host.go(n),n);await frames(6)}
    const strike=near=>page.evaluate(n=>shift.weather.strike(shift,n),near)
    try{await reels[name]({ctx,page,look,go,strike,mark})}
    finally{
      const path=page.waitForEvent('download')
      await page.evaluate(async()=>{rec.stop();const a=document.createElement('a');a.href=URL.createObjectURL(await rec.done);a.download='reel.webm';a.click()})
      await (await path).saveAs(dir+name+'.webm')
      writeFileSync(dir+name+'.json',JSON.stringify(marks))
    }
    if(errors.length)throw Error(errors.join('\n'))
    console.log(name,JSON.stringify(marks))
  }finally{await b.end()}
}

// ── Cutting ────────────────────────────────────────────────────────────────────────────────────

if(!args.includes('--cut'))for(const name of only.length?only:Object.keys(reels))await record(name).catch(e=>{console.log(name,'FAILED',e.message);process.exitCode=1})
if(existsSync('tools/trailer/cut.mjs')&&!only.length)await (await import('./trailer/cut.mjs')).cut(dir)
