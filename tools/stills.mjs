// Takes the pictures on the website from the real game in an emulated headset, plus the cover that links show.
// Needs npm run build and Chrome. node tools/stills.mjs [name...]
import { mkdirSync } from 'node:fs'
import { loadImage } from '@napi-rs/canvas'
import { launch } from '../tests/e2e/browser.mjs'
import * as hands from '../tests/e2e/hands.mjs'
import { Item as I } from '../content/contract.js'
import { loadFonts,save,scene,rect,grad } from './paint.mjs'

const out='public/images/'
mkdirSync(out+'shots',{recursive:true})
const wait=ms=>new Promise(done=>setTimeout(done,ms))
const sale=async ctx=>{await hands.arrival(ctx);await wait(700);const {target}=await ctx.state();return (await hands.caseOf(ctx,target)).index}
// Landscape gallery. Turn off the optional hand hints, keeping the dialogue and all in-store displays.
const gallery={
  async 'first-try'({ctx,page,snap}){
    const box=await sale(ctx)
    await hands.grab(ctx,'right',box,[.065,.045,0])
    await hands.carry(ctx,'right',box,hands.scanner,{within:.02})
    await page.waitForFunction(()=>shift.s.a.scanned)
    await hands.carry(ctx,'right',box,[.194,1.378,-.363],{within:.02})
    await page.waitForFunction(()=>!shift.message)
    await snap('first-try',-13,-10,1.15)
  },
  async 'new-releases'({ctx,page,go,snap}){
    await go(1);await wait(2300)
    await hands.step(ctx,-3.4)
    await page.evaluate(()=>headset.position.z+=.21)
    await hands.reach(ctx,'right',[-2.99,1.33,-4.36],{tip:true,within:.02})
    await snap('new-releases',-28,-9,1.16)
  },
  async 'please-rewind'({ctx,page,snap}){
    await hands.serve(ctx)
    const box=(await hands.caseOf(ctx,(await ctx.state()).return_id)).index
    await hands.open(ctx,box)
    await hands.takeOut(ctx)
    await page.evaluate(()=>{const a=Math.PI/4;arms.input('right').quaternion.set(0,0,Math.sin(a),Math.cos(a))})
    await hands.carry(ctx,'left',box,[-.12,1.32,-.345],{within:.02})
    await hands.carry(ctx,'right',I.TAPE,[.119,1.33,-.318],{within:.02})
    await page.waitForFunction(()=>!shift.message)
    await snap('please-rewind',3,-17,1.28)
  },
  async 'free-play'({ctx,page,go,snap}){
    await go(3);await wait(2100)
    await page.evaluate(()=>headset.position.x-=.252)
    await ctx.frames(12)
    await hands.reach(ctx,'left',[4.934,1.29,.14],{within:.02})
    await hands.squeeze(ctx,'left')
    await hands.reach(ctx,'right',[4.975,1.16,.55],{tip:true,within:.02})
    await hands.reach(ctx,'left',[4.87,1.29,.14],{within:.02})
    await page.waitForFunction(()=>shift.game?.score>0)
    await snap('free-play',20,-12,1.24)
  }
}
const shots={
  ...gallery,
  async counter({ctx,snap}){
    const box=await sale(ctx)
    await hands.grab(ctx,'right',box)
    await hands.carry(ctx,'right',box,[.16,1.27,-.28],{within:.02});await snap('counter',-2,-15)
  },
  async cover({ctx,snap}){
    const box=await sale(ctx)
    await hands.grab(ctx,'right',box)
    await hands.carry(ctx,'right',box,[.2,1.31,-.36],{within:.02});await ctx.frames(20)
    await snap('cover',12,-13,1.36)
  },
  async tape({ctx,snap}){
    await hands.serve(ctx)
    const box=(await hands.caseOf(ctx,(await ctx.state()).return_id)).index
    await hands.open(ctx,box);await hands.takeOut(ctx);await ctx.frames(20);await snap('tape',-2,-17,1.25)
  },
  async street({ctx,go,snap}){await go(7);await wait(2500);await snap('street',158,-2,1.5)},
  async shelves({ctx,go,snap}){await go(6);await wait(2500);await snap('shelves',-24,-5,1.35)},
  async arcade({ctx,go,snap}){await go(3);await wait(1500);await hands.reach(ctx,'left',[4.99,1.29,.14],{within:.04});await hands.squeeze(ctx,'left');await wait(1500);await snap('arcade',4,-9,1.55)},
  async horror({ctx,page,snap}){await page.waitForFunction(()=>shift.host.sense[41]>.15,null,{timeout:40000});await snap('horror',-44,-5,1.3)}
}

async function take(name){
  const {page,url,errors,end}=await launch({page:{viewport:{width:1920,height:1080}}})
  page.setDefaultTimeout(16000)
  const frames=async(n=3)=>{const at=await page.evaluate(()=>shift.host.frames);await page.waitForFunction(e=>shift.host.frames>=e,at+n)}
  const visit=async q=>{await page.goto(url+'play.html?inspect&'+q);await page.waitForSelector('html[data-ready]',{timeout:15000});await page.evaluate(()=>{shift.settings.learned=255});await frames()}
  const ctx={page,frames,visit,state:()=>page.evaluate(()=>({...shift.s.a}))}
  const snap=async(file,yaw,pitch,fov=1.3)=>{
    await page.evaluate(([y,p,fov])=>{const a=y*Math.PI/360,b=p*Math.PI/360;headset.fovy=fov;headset.quaternion.set(Math.sin(b)*Math.cos(a),Math.cos(b)*Math.sin(a),-Math.sin(b)*Math.sin(a),Math.cos(b)*Math.cos(a))},[yaw,pitch,fov])
    await frames(4)
    const big=await loadImage(await page.screenshot()),c=scene(1280,720),x=c.getContext('2d')
    x.imageSmoothingQuality='high'
    x.drawImage(big,0,0,1280,720)
    if(file!=='cover'){save(c,out+'shots/'+file+'.webp',84);return}
    // The cover leaves the left third for the name of the game.
    const o=scene(1200,630),k=o.getContext('2d')
    k.imageSmoothingQuality='high'
    k.drawImage(big,0,30,1920,1008,0,0,1200,630)
    rect(k,0,0,1200,630,grad(k,0,0,760,0,'#070b24f7','#070b24b8','#070b2400'))
    k.drawImage(await loadImage(out+'wordmark.svg'),46,62,470,241)
    k.fillStyle='#ffd23c';k.font='900 32px "Barlow Condensed"';k.fillText('RUN THE LAST GOOD VIDEO STORE IN TOWN',56,372)
    save(o,out+'cover.png')
  }
  try{
    await hands.clockIn(ctx,'metaQuest3',name==='horror'?'mode=nightmare':'')
    if(name in gallery)await page.evaluate(()=>shift.settings.hints=false)
    await shots[name]({ctx,page,snap,go:async n=>{await page.evaluate(n=>shift.host.go(n),n);await frames(6)}})
    if(errors.length)throw Error(errors.join('\n'))
    console.log('Took',name)
  }finally{await end()}
}
loadFonts()
const names=process.argv.slice(2)
// Three at a time. More than that and a frame takes too long for an arm to move well.
const queue=names.length?names:Object.keys(shots)
await Promise.all([1,2,3].map(async()=>{for(let n;(n=queue.shift());)await take(n).catch(e=>{console.error(n,e.message);process.exitCode=1})}))
