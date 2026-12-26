// Test hands. They work in metres on the shop floor, so a test can only do what a clerk's arms could:
// move, squeeze and let go. Nothing here calls a rule or presses a menu.
import assert from 'node:assert/strict'
import { install } from './headset.mjs'
import { Item as I,Key as K,Spot as Z,Phase as P,Hand as H } from '../../content/contract.js'

const LIST=21
// Shared build machines draw a few frames a second, and an arm moves a few centimetres a frame.
export const patience=process.env.CI?6:1
// From shoulder to fingertips, with a little lean.
const ARM=1
export const scanner=[.352,1.128,-.306]
const drawer=[.75,1.14,-.36]

export async function clockIn(ctx,model='metaQuest3',query='',press=0){
  const {page,visit,frames}=ctx
  await install(page,model)
  await visit(query)
  await page.locator('#vr').click({delay:press})
  await page.waitForFunction(()=>shift.host.xr?.session&&shift.host.signal[13]>0)
  await page.evaluate(LIST=>{
    const h=shift.host,x=h.x,bare=headset.primaryInputMode==='hand',size=(LIST+4)*6
    const at=x.e.blood_alloc(size*4,16)>>>0
    const input=side=>bare?headset.hands[side]:headset.controllers[side]
    const rows=()=>{
      x.e.store_things(x.h,at,size)
      const d=new Float32Array(x.e.memory.buffer,at,size)
      return Array.from({length:LIST+4},(_,i)=>({id:d[i*6],p:[...d.subarray(i*6+1,i*6+4)],hand:d[i*6+4],pinned:d[i*6+5]}))
    }
    const targets={left:null,right:null}
    window.arms={
      input,targets,
      things:()=>rows().slice(0,LIST),
      point:(side,tip)=>rows()[LIST+(tip?2:0)+(side==='right'?1:0)].p,
      squeeze(side,v){bare?input(side).updatePinchValue(v):input(side).updateButtonValue('squeeze',v)},
      // An arm: every frame it moves up to 6 cm toward the target, measured where the shop sees the hand.
      menus:new Set(),walk:null,
      steer(){
        if(shift.panel)arms.menus.add(shift.panel.id)
        const w=arms.walk
        if(w){
          const [x,z]=[w[0]-h.signal[12],w[1]-h.signal[14]],far=Math.hypot(x,z),yaw=h.signal[15],k=Math.max(.55,Math.min(1,far*3))/(far||1)
          if(far<.1){arms.walk=null;input('left').updateAxes('thumbstick',0,0)}
          else input('left').updateAxes('thumbstick',(x*Math.cos(yaw)-z*Math.sin(yaw))*k,(x*Math.sin(yaw)+z*Math.cos(yaw))*k)
        }
        for(const side of ['left','right']){
          const t=targets[side]
          if(!t)continue
          // Whatever it was carrying has been taken, by a customer or a deck. The arm is done.
          if(t.item>=0&&!(rows()[t.item].id>=0&&rows()[t.item].hand>=0)){t.far=0;targets[side]=null;continue}
          const now=t.item>=0?rows()[t.item].p:arms.point(side,t.tip)
          const d=t.p.map((v,i)=>v-now[i]),far=Math.hypot(...d),k=far>t.speed?t.speed/far:.8
          // The rig turns when the clerk does, so go from the shop's axes back to the room's.
          const yaw=h.signal[15]-arms.look,c=Math.cos(yaw),s=Math.sin(yaw)
          const p=input(side).position
          p.set(p.x+(d[0]*c-d[2]*s)*k,p.y+d[1]*k,p.z+(d[0]*s+d[2]*c)*k)
          t.far=far
        }
      },
      spot(kind,value){
        if(!x.e.store_spot(x.h,kind,value,at,3))return null
        return [...new Float32Array(x.e.memory.buffer,at,3)]
      },
      look:0
    }
    input('left').connected=true
    input('left').position.set(-.22,headset.position.y-.42,-.2)
    input('right').position.set(.22,headset.position.y-.42,-.2)
    const loop=()=>{arms.steer();h.xr?.session.requestAnimationFrame(loop)}
    h.xr.session.requestAnimationFrame(loop)
  },LIST)
  await frames(8)
}
const all=ctx=>ctx.page.evaluate(()=>arms.things())
export const thing=async(ctx,i)=>(await all(ctx))[i]
export async function caseOf(ctx,id){
  const list=await all(ctx),index=list.slice(0,I.TAPE).findIndex(t=>t.id===id)
  assert.notEqual(index,-1,'case '+id+' is out in the shop')
  return {...list[index],index}
}
// Reaches until the pinch, the fingertip, or the thing being held is at a point in the shop.
export async function reach(ctx,side,p,{tip=false,item=-1,speed=.05,within=.008,wait=6000}={}){
  await ctx.page.evaluate(([side,t])=>{arms.targets[side]=t},[side,{p,tip,item,speed,far:9}])
  await ctx.page.waitForFunction(([side,within])=>!arms.targets[side]||arms.targets[side].far<within,[side,within],{timeout:wait*patience}).catch(async()=>{
    throw Error(side+' hand stopped '+await ctx.page.evaluate(s=>arms.targets[s]?.far.toFixed(3)+' m short at '+arms.point(s).map(n=>n.toFixed(2)),side)+' going to '+p.map(n=>n.toFixed(2)))
  })
  await ctx.frames(3)
  const far=await ctx.page.evaluate(side=>{
    const s=shift.host.signal,p=arms.point(side),way=side==='right'?.18:-.18
    return Math.hypot(p[0]-s[12]-way*Math.cos(s[15]),p[1]-s[13]+.22,p[2]-s[14]+way*Math.sin(s[15]))
  },side)
  assert.ok(far<ARM,side+' hand would need a '+far.toFixed(2)+' m arm to reach '+p.map(n=>n.toFixed(2)))
}
export async function rest(ctx,side){
  await ctx.page.evaluate(side=>{arms.targets[side]=null},side)
}
export async function squeeze(ctx,side,on=true){
  await ctx.page.evaluate(([side,v])=>arms.squeeze(side,v),[side,on?1:0])
  await ctx.frames(on?4:8)
}
// Customers walk to the counter, and lay things down once they are there.
export async function arrival(ctx){
  await ctx.page.waitForFunction(()=>shift.host.sense[0]===1,null,{timeout:12000*patience}).catch(()=>{throw Error('the customer never reached the counter')})
  await ctx.frames(3)
}
// Until something has stopped moving.
async function still(ctx,index){
  for(let i=0,old;i<60;i++){
    const {p}=await thing(ctx,index)
    if(old&&Math.hypot(...p.map((v,k)=>v-old[k]))<.0008)return
    old=p
    await ctx.frames(3)
  }
}
export async function grab(ctx,side,index,offset=[0,0,0]){
  await still(ctx,index)
  const t=await thing(ctx,index)
  assert.ok(t.id>=0,'thing '+index+' is there to take')
  await reach(ctx,side,t.p.map((v,i)=>v+offset[i]))
  await squeeze(ctx,side)
  assert.equal((await thing(ctx,index)).hand,side==='right'?1:0,side+' hand took thing '+index)
}
export const carry=(ctx,side,index,p,opts)=>reach(ctx,side,p,{item:index,...opts})
export async function poke(ctx,side,p){
  await squeeze(ctx,side,false)
  const above=[p[0],p[1]+.115,p[2]+.02]
  await reach(ctx,side,above,{tip:true})
  await reach(ctx,side,p,{tip:true,speed:.02})
  await reach(ctx,side,above,{tip:true})
}
export async function spot(ctx,kind,value=0){
  const p=await ctx.page.evaluate(([k,v])=>arms.spot(k,v),[kind,value])
  assert.ok(p,'the shop has a spot '+kind+'/'+value)
  return p
}
export const push=async(ctx,side,kind,value=0)=>poke(ctx,side,await spot(ctx,kind,value))
export async function letGo(ctx,side){await squeeze(ctx,side,false);await ctx.frames(14)}
export async function noMenus(ctx){
  assert.deepEqual(await ctx.page.evaluate(()=>[...arms.menus]),[],'no menu opened while working')
}
// One real step to the side, for anyone without a thumbstick. The whole body moves.
export async function step(ctx,x){
  await ctx.page.evaluate(async x=>{
    const by=x-shift.host.signal[12]
    for(let i=0;i<20;i++){
      for(const o of [headset,arms.input('left'),arms.input('right')])o.position.x+=by/20
      await new Promise(done=>shift.host.xr.session.requestAnimationFrame(done))
    }
  },x)
  await ctx.frames(3)
}
export async function walk(ctx,...stops){
  for(const p of stops){
    await ctx.page.evaluate(p=>{arms.walk=p},p)
    await ctx.page.waitForFunction(()=>!arms.walk,null,{timeout:9000*patience}).catch(async()=>{
      throw Error('stuck at '+await ctx.page.evaluate(()=>[shift.host.signal[12],shift.host.signal[14]].map(v=>v.toFixed(2)))+' on the way to '+p)
    })
  }
  await ctx.frames(4)
}

// ── The job ────────────────────────────────────────────────────────────────────────────────────

const phase=(ctx,p)=>ctx.page.waitForFunction(p=>shift.s.a.phase===p,p,{timeout:6000*patience})
// Scan, card, cash, hand it over.
export async function serve(ctx){
  await arrival(ctx)
  const {target}=await ctx.state(),box=(await caseOf(ctx,target)).index
  if((await thing(ctx,box)).hand<0)await grab(ctx,'right',box)
  await carry(ctx,'right',box,scanner,{within:.03})
  await phase(ctx,P.APPROVED)
  await carry(ctx,'right',box,[0,1.15,-.4])
  await letGo(ctx,'right')
  await grab(ctx,'right',I.CARD)
  await carry(ctx,'right',I.CARD,scanner,{within:.03})
  await ctx.page.waitForFunction(()=>shift.s.a.card,null,{timeout:16000*patience})
  await letGo(ctx,'right')
  await push(ctx,'right',Z.BUTTON,K.TOTAL)
  await grab(ctx,'right',I.CASH)
  await carry(ctx,'right',I.CASH,drawer,{within:.04})
  await letGo(ctx,'right')
  await phase(ctx,P.RECEIPT)
  await grab(ctx,'right',box)
  await carry(ctx,'right',box,[-.06,1.15,-.68],{within:.03})
  await letGo(ctx,'right')
  await ctx.page.waitForFunction(p=>shift.s.a.phase!==p,P.RECEIPT,{timeout:6000*patience})
  if((await ctx.state()).guest>=0)await arrival(ctx)
}
// One hand holds the case and the other draws the lid away.
export async function open(ctx,box){
  await grab(ctx,'left',box,[-.05,0,0])
  await carry(ctx,'left',box,[-.2,1.3,-.3])
  const [x,y,z]=(await thing(ctx,box)).p
  await reach(ctx,'right',[x+.08,y,z+.02])
  await squeeze(ctx,'right')
  await reach(ctx,'right',[x+.18,y,z+.08])
  await letGo(ctx,'right')
  assert.equal((await ctx.state()).hand,H.OPEN)
}
export async function takeOut(ctx,look=true){
  await grab(ctx,'right',I.TAPE)
  await carry(ctx,'right',I.TAPE,[.12,1.42,-.3],{within:.03})
  if(look)await ctx.page.waitForFunction(()=>shift.s.a.checked,null,{timeout:16000*patience})
}
export async function mend(ctx){
  const damage=()=>ctx.page.evaluate(()=>shift.s.stock[shift.s.a.selected].damage)
  if(!await damage())return
  await carry(ctx,'right',I.TAPE,[.17,1.1,-.3])
  await letGo(ctx,'right')
  for(let d;(d=await damage());){
    // The kit is a step to the left, so the tool can come to hand the way it does for a player: pointed at.
    const tool=d>1?I.PENCIL:I.SWAB
    await reach(ctx,'right',[-.25,1.42,-.12])
    await fetchFar(ctx,'right',tool)
    const p=(await thing(ctx,I.TAPE)).p
    for(let i=0;i<14&&await damage()===d;i++)await carry(ctx,'right',tool,[p[0]+(i%2?.04:-.04),p[1]+.05,p[2]+.03],{within:.02})
    assert.ok(await damage()<d,'rubbing with the right tool mends it')
    await letGo(ctx,'right')
  }
  await grab(ctx,'right',I.TAPE)
}
export async function rewind(ctx){
  if(!await ctx.page.evaluate(()=>shift.s.stock[shift.s.a.selected].position))return
  await carry(ctx,'right',I.TAPE,[-.5,1.16,-.33],{within:.03})
  await squeeze(ctx,'right',false)
  await ctx.page.waitForFunction(h=>shift.s.a.hand===h,H.REWINDER,{timeout:16000*patience})
  await push(ctx,'right',Z.REWIND)
  await ctx.page.waitForFunction(()=>!shift.s.a.motor&&!shift.s.stock[shift.s.a.selected].position,null,{timeout:12000*patience})
  await ctx.frames(16)
  await grab(ctx,'right',I.TAPE)
  // Nobody is in a hurry. The deck must not take it straight back.
  await ctx.frames(34)
  assert.equal((await ctx.state()).hand,H.OUTSIDE,'the tape stays in the hand that took it')
}
export async function pack(ctx,box){
  const [x,y,z]=(await thing(ctx,box)).p
  await carry(ctx,'right',I.TAPE,[x,y,z+.03],{within:.03})
  await letGo(ctx,'right')
  assert.equal((await ctx.state()).hand,H.OPEN,'the tape is back in its case')
  await reach(ctx,'right',[x-.15,y,z+.02])
  await squeeze(ctx,'right')
  await letGo(ctx,'right')
}
// Reach assistance: point an open hand at something out of reach and squeeze.
export async function fetchFar(ctx,side,index,p){
  p??=(await thing(ctx,index)).p
  await ctx.page.evaluate(([side,p])=>{
    arms.targets[side]=null
    const s=shift.host.signal,r=arms.input(side),yaw=s[15]-arms.look,c=Math.cos(yaw),n=Math.sin(yaw)
    const o=arms.point(side,true),d=[p[0]-o[0],p[1]-o[1],p[2]-o[2]]
    const v=[d[0]*c-d[2]*n,d[1],d[0]*n+d[2]*c],l=Math.hypot(...v)
    // Shortest turn from straight ahead to the target.
    const q=[v[1]/l,-v[0]/l,0,1-v[2]/l],m=Math.hypot(...q)
    r.quaternion.set(...q.map(k=>k/m))
  },[side,p])
  await ctx.frames(30)
  await squeeze(ctx,side)
  assert.equal((await thing(ctx,index)).hand,side==='right'?1:0,'pointing fetched thing '+index+', not '+await ctx.page.evaluate(()=>[...shift.host.signal].slice(0,8)))
  await ctx.page.evaluate(side=>arms.input(side).quaternion.set(0,0,0,1),side)
  await ctx.frames(24)
}
// Puts a fingertip on a named key of the office PC. The numbers are pc_screen in game/workplace.blood.
export async function tapPC(ctx,side,label){
  const [u,v]=await ctx.page.evaluate(label=>{
    const bottom=['Log off','Office','Orders','Report'].indexOf(label),t=shift.ui.tablet.targets.at(bottom-4)
    return [(t.x+t.w/2)/1024,(t.y+t.h/2)/768]
  },label)
  const x=(u-.5)*.62,y=.014+(.5-v)*.465,z=.199,c=Math.cos(.09),n=Math.sin(.09)
  const p=[.95-x,1.2+y*c+z*n,2.74-(z*c-y*n)]
  await squeeze(ctx,side,false)
  await reach(ctx,side,[p[0],p[1],p[2]-.09],{tip:true})
  await reach(ctx,side,p,{tip:true,speed:.02,within:.006})
  await reach(ctx,side,[p[0],p[1],p[2]-.09],{tip:true})
}
