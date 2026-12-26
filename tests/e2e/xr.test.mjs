// The headset game played with two hands: nothing here clicks a menu or calls a rule.
import assert from 'node:assert/strict'
import run from 'node:test'
import { session } from './session.mjs'
import { listen } from './audio.mjs'
import { lines } from '../../web/game/eva.js'
import { clockIn,caseOf,carry,squeeze,spot,push,serve,open,arrival,takeOut,mend,rewind,pack,walk,step,letGo,noMenus,reach,tapPC,grab,thing,fetchFar,scanner,patience } from './hands.mjs'
import { Phase as P,Hand as H,Status as S,Spot as Z,Key as K,Item as I,Action as A,Incident as E } from '../../content/contract.js'
import { game,visit } from '../play.mjs'
import { IN_VIEW_COUNT, IN_HANDS, HAND_KIND, HAND_TRACKED, HAND_STICK_Y, HAND_CONTROLLER, TRACKED_AIM, TRACKED_GRIP } from '../../vendor/blood-xr/host/abi.js'

// PART=1/3 runs every third test, so a build machine can share the headset work between several browsers.
const [part,parts]=(process.env.PART??'1/1').split('/').map(Number)
let count=0
const test=(name,fn)=>{if(count++%parts===part-1)run(name,fn)}

const small={page:{viewport:{width:960,height:640},deviceScaleFactor:.5}}
const wait=(page,fn,arg)=>page.waitForFunction(fn,arg,{timeout:9000*patience})

for(const model of ['metaQuest3','android'])test('WebXR • '+model+' • a sale and a whole return by hand, then the same save on a flat screen',async t=>{
  const ctx=await session(t,small),{page,state,frames}=ctx
  await listen(page)
  // A deliberate press must leave the greeting for the headset.
  await clockIn(ctx,model,'',300)
  const [views,hz]=await page.evaluate(i=>[shift.host.x.input[i],shift.host.xr.session.frameRate],IN_VIEW_COUNT)
  assert.equal(views,2)
  assert.equal(hz,model==='metaQuest3'?90:undefined)
  assert.ok(Math.abs(await page.evaluate(()=>shift.host.signal[13])-1.57)<.01)
  assert.ok(Math.abs(await page.evaluate(()=>shift.host.seatLift)-(model==='android'?.4:0))<.01)
  await wait(page,()=>shift.mix.radio.track?.source&&shift.host.controls[17])
  assert.equal(await page.evaluate(()=>shift.eva.text),lines.nights)
  await page.evaluate(()=>headset.updateVisibilityState('visible-blurred'))
  await wait(page,()=>shift.mix.ctx.state==='suspended')
  assert.equal(await page.evaluate(()=>shift.eva.text),'')
  await page.evaluate(()=>headset.updateVisibilityState('visible'))
  await wait(page,()=>shift.mix.ctx.state==='running'&&shift.mix.radio.track?.source)

  await serve(ctx)
  const bill=await state()
  assert.equal(bill.last_total,299)
  assert.equal(bill.phase,P.RETURN,'handing over the case brings up the next customer')

  const id=bill.return_id,box=(await caseOf(ctx,id)).index
  await open(ctx,box)
  await takeOut(ctx)
  assert.ok((await state()).checked,'holding the tape up is enough to inspect it')
  await mend(ctx)
  await rewind(ctx)
  await pack(ctx,box)
  assert.equal((await state()).hand,H.CLOSED)
  await step(ctx,-1.55)
  await carry(ctx,'left',box,[-1.8,1.3,-.5],{within:.04})
  await letGo(ctx,'left')
  assert.equal(await page.evaluate(id=>shift.s.stock[id].status,id),S.MISPLACED,'it waits in the bin until someone shelves it')
  assert.notEqual((await state()).phase,P.RETURN)
  await noMenus(ctx)
  const log=await page.evaluate(()=>shopAudio.log())
  assert.deepEqual(log.map(e=>e.id).filter(id=>['reader','unlatch','coast','brake','latch'].includes(id)),['reader','unlatch','coast','brake','latch'])
  assert.ok(log.some(e=>e.id.startsWith('eva-')),'recorded clerk in the headset')
  assert.ok(await page.evaluate(()=>shopAudio.peak>.01&&shopAudio.peak<1))

  await page.evaluate(()=>shift.host.exit())
  await wait(page,()=>!shift.host.xr)
  await frames()
  assert.equal((await state()).cash,bill.cash)
  assert.ok(await page.locator('#hud').isVisible())
  assert.equal(await page.evaluate(()=>shopAudio.contexts),1)
  assert.equal((await page.evaluate(()=>shopAudio.log())).filter(e=>e.id==='rain'&&!e.ended).length,1)
  assert.equal(await page.evaluate(()=>shift.host.canvas.getContext('webgl2').getError()),0)
})

test('WebXR • walking out to the aisles, a title is put back, fetched and rung up',async t=>{
  const ctx=await session(t,small),{page,state}=ctx
  await clockIn(ctx)
  await page.evaluate(()=>shift.set('fetch',2))
  const {target}=await state(),gap=await spot(ctx,Z.SHELF,target)
  // Round the end of the counter, up the middle and along the far aisle.
  await walk(ctx,[2.75,.2],[2.75,-2.6],[.5,-3],[.5,-6],[gap[0],gap[2]+.62])
  await reach(ctx,'right',gap)
  await squeeze(ctx,'right')
  const held=await caseOf(ctx,target)
  assert.equal(held.hand,1,'the case came off the shelf into the hand')
  assert.equal((await state()).selected,target)
  await carry(ctx,'right',held.index,[gap[0],gap[1]+.1,gap[2]+.3])
  await carry(ctx,'right',held.index,gap,{within:.05})
  await letGo(ctx,'right')
  assert.equal((await state()).selected,-1,'in its own gap it is back on the shelf')
  await squeeze(ctx,'right')
  await walk(ctx,[.5,-6],[.5,-3],[2.75,-2.6],[2.75,.2],[0,.09])
  await serve(ctx)
  assert.equal((await state()).last_total,299)
  await noMenus(ctx)
})

test('WebXR • a paid case survives a reload and can be handed over exactly once',async t=>{
  const ctx=await session(t,small),{page,visit,click,state}=ctx
  await visit()
  for(const label of ['My Dad Is a Robot','Scan case','Join & scan card','Charge $2.99'])await click(label)
  const paid=await state()
  await clockIn(ctx)
  await arrival(ctx)
  await wait(page,()=>shift.host.sense[40]===7)
  const {index}=await caseOf(ctx,paid.last_title)
  await grab(ctx,'right',index)
  await carry(ctx,'right',index,[-.06,1.15,-.78],{within:.03})
  await letGo(ctx,'right')
  await wait(page,p=>shift.s.a.phase===p,P.RETURN)
  const next=await state()
  assert.equal(next.tonight,1)
  assert.equal(next.cash,paid.cash)
  assert.equal(await page.evaluate(id=>shift.s.stock[id].rents,paid.last_title),1)
  await noMenus(ctx)
})

test('WebXR • a misplaced case leads the clerk to its gap, then leaves the bin for good',async t=>{
  const ctx=await session(t,small),{page,state}=ctx
  await clockIn(ctx,'metaQuest3','mode=asmr')
  const id=5,box=(await caseOf(ctx,id)).index,gap=await spot(ctx,Z.SHELF,id)
  assert.equal(await page.evaluate(id=>shift.s.stock[id].status,id),S.MISPLACED)
  await step(ctx,-1.5)
  await grab(ctx,'left',box)
  await carry(ctx,'left',box,[-1.52,1.25,-.31])
  await wait(page,()=>shift.host.sense[40]===30)
  await page.evaluate(()=>{arms.targets.left=null})
  await walk(ctx,[-2.9,.2],[-2.9,-2.5],[gap[0],gap[2]+.62])
  await carry(ctx,'left',box,gap,{within:.04})
  await letGo(ctx,'left')
  await wait(page,id=>arms.things().slice(0,10).every(t=>t.id!==id),id)
  assert.equal(await page.evaluate(id=>shift.s.stock[id].status,id),S.SHELF)
  assert.equal((await state()).sorted,1)
  assert.equal((await state()).selected,-1)
  await noMenus(ctx)
})

test('WebXR • the office PC, clipboard, bell, sign and arcade cabinet are things you touch',async t=>{
  const ctx=await session(t,small),{page,state,frames}=ctx
  await clockIn(ctx)
  const y=async()=>{for(const v of [1,0]){await page.evaluate(v=>arms.input('left').updateButtonValue('y-button',v),v);await frames(4)}}
  await push(ctx,'right',Z.BUTTON,K.BELL)
  await noMenus(ctx)
  await y()
  assert.equal(await page.evaluate(()=>shift.panel?.id),'menu','Y holds up the clipboard')
  await y()
  assert.equal(await page.evaluate(()=>shift.panel?.id),undefined)

  await page.evaluate(()=>shift.host.go(3))
  await frames(8)
  const ball=[4.99,1.29,.14]
  await reach(ctx,'left',ball,{within:.04})
  await squeeze(ctx,'left')
  await page.waitForFunction(()=>shift.media==='game')
  await reach(ctx,'left',[ball[0]+.07,ball[1],ball[2]],{within:.03})
  assert.ok(await page.evaluate(()=>shift.host.signal[10])>.4,'pushing the stick away steers up')
  await reach(ctx,'right',[4.97,1.5,.54])
  const played=await page.evaluate(()=>shift.game.frame)
  await page.evaluate(()=>arms.input('right').updateButtonValue('trigger',1))
  await frames(6)
  assert.ok(await page.evaluate(n=>shift.game.frame>n&&shift.game.keys.action>0,played),'a trigger facing the cabinet plays without restarting')
  await page.evaluate(()=>arms.input('right').updateButtonValue('trigger',0))
  await squeeze(ctx,'left',false)
  await walk(ctx,[3,1])
  await page.waitForFunction(()=>!shift.media)

  // Close early with the sign, read the books on the office PC, then open for the next Friday.
  await page.evaluate(()=>shift.host.go(8))
  await frames(8)
  await push(ctx,'right',Z.BUTTON,K.SIGN)
  assert.equal((await state()).phase,P.REQUEST,'one flip only asks')
  await push(ctx,'right',Z.BUTTON,K.SIGN)
  await wait(page,p=>shift.s.a.phase===p,P.CLOSED)
  await page.evaluate(()=>shift.host.go(10))
  await frames(8)
  await tapPC(ctx,'right','Orders')
  assert.equal(await page.evaluate(()=>shift.panel?.id),'orders','a fingertip on the glass works the PC')
  await page.evaluate(()=>shift.host.go(8))
  await frames(8)
  const heard=()=>page.evaluate(()=>({bells:shift.host.sense[16],lights:shift.host.sense[17],steps:shift.host.sense[4]}))
  await wait(page,()=>shift.host.sense[8]===0)
  const quiet=await heard()
  await push(ctx,'right',Z.BUTTON,K.SIGN)
  await wait(page,p=>shift.s.a.phase!==p,P.CLOSED)
  // The first customer of the night comes in off the street once the lights are up.
  assert.equal(await page.evaluate(()=>shift.host.sense[0]),0,'nobody is at the counter yet')
  await arrival(ctx)
  const night=await heard()
  assert.equal(night.lights-quiet.lights,4,'four rows of lights struck, one after another')
  assert.ok(night.bells>quiet.bells,'the bells rang on the front door')
  assert.ok(night.steps>8,'and somebody walked to the counter')
})

test('WebXR • the shop fits tall, short and seated clerks, and arms can be lengthened',async t=>{
  const ctx=await session(t,small),{page,frames}=ctx
  await clockIn(ctx)
  const eyes=()=>page.evaluate(()=>shift.host.signal[13])
  const press=async label=>{
    await page.evaluate(label=>{shift.show('fit');shift.sheet.items.find(o=>o.label===label).run();shift.close()},label)
    await frames(6)
  }
  for(const real of [1.85,1.42,1.12]){
    await page.evaluate(y=>{headset.position.y=y},real)
    await frames(3)
    await press('Fit to me')
    assert.ok(Math.abs(await eyes()-1.57)<.011,real+' m eyes are fitted to the counter')
  }
  await press('Make me taller')
  assert.ok(Math.abs(await eyes()-1.62)<.011)
  await press('Reset fit')
  await page.evaluate(()=>{headset.position.y=1.57;shift.host.calibrated=false;arms.input('right').position.set(.2,1.35,-.5);arms.input('left').position.set(-.12,1.42,-.1)})
  await frames(8)
  const hands=()=>page.evaluate(()=>['left','right'].map(s=>arms.point(s)))
  const before=await hands()
  for(let i=0;i<5;i++)await press('Longer arms')
  const after=await hands()
  assert.ok(before[1][2]-after[1][2]>.15,'an outstretched hand goes further')
  assert.ok(Math.hypot(...after[0].map((v,i)=>v-before[0][i]))<.05,'a hand near the face stays put')
  assert.equal(await page.evaluate(()=>shift.settings.arm),150)
  await press('Reset fit')
  await page.evaluate(()=>{shift.set('reach',0)})
  await frames(6)
  assert.equal(await page.evaluate(()=>shift.host.controls[1]),0,'nothing is grabbed from afar once that is off')
})

// With three CI jobs, the longer controller console test runs apart from both full returns.
for(const model of ['android','metaQuest3'])test('WebXR • '+model+' • an inserted cartridge takes game input and the console keys work',async t=>{
  const ctx=await session(t,small),{page,frames,state}=ctx
  await clockIn(ctx,model)
  await arrival(ctx)
  await open(ctx,(await caseOf(ctx,6)).index)
  await takeOut(ctx)
  await letGo(ctx,'left')
  await carry(ctx,'right',I.TAPE,[.02,1.34,-.3],{within:.04})
  await step(ctx,-.69)
  await carry(ctx,'right',I.TAPE,[-1.08,1.13,-.34],{within:.045})
  await squeeze(ctx,'right',false)
  await wait(page,()=>shift.game?.frame>3)
  assert.equal((await state()).hand,H.CONSOLE)
  if(model==='android'){
    await reach(ctx,'left',[-.86,1.35,-.2])
    await squeeze(ctx,'left')
    await reach(ctx,'left',[-.74,1.35,-.2])
    await frames(6)
    assert.ok(await page.evaluate(()=>shift.game.keys.right>0&&!shift.game.keys.action),'a steering pinch never fires')
    await squeeze(ctx,'right')
    await wait(page,()=>shift.game.keys.action>0)
    await squeeze(ctx,'right',false)
    await squeeze(ctx,'left',false)
    await wait(page,()=>!shift.game.keys.right&&!shift.game.keys.action)
  }else{
    await step(ctx,.03)
    await reach(ctx,'right',(await thing(ctx,I.CARD)).p)
    await page.evaluate(()=>arms.input('right').updateButtonValue('trigger',1))
    await wait(page,()=>shift.game.keys.action>0)
    assert.equal((await thing(ctx,I.CARD)).hand,-1,'playing does not pick up the nearby card')
    await page.evaluate(()=>arms.input('right').updateButtonValue('trigger',0))
    await reach(ctx,'right',[0,1.4,-.3])
    await step(ctx,-.69)
    const menu=async()=>{for(const v of [1,0]){await page.evaluate(v=>arms.input('left').updateButtonValue('y-button',v),v);await frames(5)}}
    await menu()
    assert.deepEqual(await page.evaluate(()=>[shift.panel?.id,shift.game,shift.s.a.playing]),['menu',null,0])
    await menu()
    await push(ctx,'right',Z.PLAY,Z.CONSOLE)
    await wait(page,()=>shift.game?.frame>3)
  }
  await push(ctx,'right',Z.EJECT,Z.CONSOLE)
  await wait(page,()=>!shift.media)
  assert.deepEqual(await page.evaluate(()=>[shift.s.a.hand,shift.s.a.playing,shift.projection]),[H.OUTSIDE,0,null])
})

// Plays the rules alone until something interesting walks in, then hands that shift to the headset.
function shiftWith(wanted){
  for(let seed=1;seed<60;seed++){
    const s=game('career',seed)
    for(let i=0;i<40;i++){
      if(s.a.phase===P.CLOSED)s.act(A.BEGIN)
      if(wanted(s))return s.save()
      visit(s,false)
      s.act(s.a.tonight>=s.a.quota?A.END:A.NEXT)
    }
  }
  throw Error('no such shift')
}
const arrive=async(ctx,save)=>{
  assert.ok(await ctx.page.evaluate(save=>{const ok=shift.s.restore(save);shift.setScene();return ok},save))
  await ctx.frames(3)
  await arrival(ctx)
  await ctx.frames(20)
}

test('WebXR • an ID is checked by eye, a snack is set on the mat, and a tape in the wrong box is caught',async t=>{
  const ctx=await session(t,small),{page,state,frames}=ctx
  await clockIn(ctx)
  await arrive(ctx,shiftWith(({a,rated})=>a.phase===P.REQUEST&&a.guest===0&&rated&&a.power&&!a.incident))
  await grab(ctx,'right',I.CARD)
  await carry(ctx,'right',I.CARD,[.08,1.46,-.28],{within:.03})
  await page.waitForFunction(()=>shift.s.a.verified)
  await carry(ctx,'right',I.CARD,[-.05,1.15,-.7],{within:.04})
  await letGo(ctx,'right')
  await wait(page,p=>shift.s.a.phase===p,P.RECEIPT)

  await arrive(ctx,shiftWith(({a})=>a.phase===P.REQUEST&&a.guest>0&&a.power&&a.candy&&!a.incident))
  await reach(ctx,'right',[.3,1.4,-.1])
  await fetchFar(ctx,'right',I.SNACK,await spot(ctx,Z.CANDY))
  await carry(ctx,'right',I.SNACK,[.05,1.1,-.42],{within:.03})
  await letGo(ctx,'right')
  assert.equal((await state()).basket,1,'candy on the mat is on the bill')
  assert.ok((await thing(ctx,I.SNACK)).p[1]<1.1,'and it rests there')

  await arrive(ctx,shiftWith(({a})=>a.phase===P.RETURN&&a.wrong_case&&a.power))
  const {return_id}=await state()
  await open(ctx,(await caseOf(ctx,return_id)).index)
  await takeOut(ctx,false)
  await carry(ctx,'right',I.TAPE,scanner,{within:.04})
  await page.waitForFunction(()=>!shift.s.a.wrong_case)
  await frames(4)
  await noMenus(ctx)
})

test('WebXR • Nightmare mode has no guide, no guests bearing gifts and no roll sign',async t=>{
  const ctx=await session(t,small),{page,frames}=ctx
  await clockIn(ctx,'metaQuest3','mode=nightmare')
  await frames(40)
  assert.equal(await page.evaluate(()=>shift.host.sense[40]),0)
  await noMenus(ctx)
  // After a while somebody turns up, quietly, and a heart starts to beat.
  await page.waitForFunction(()=>shift.host.sense[41]>.2,null,{timeout:30000*patience})
  assert.equal(await page.evaluate(()=>shift.s.a.spooky),0,'it changes nothing in the campaign')
})

for(const model of ['metaQuest3','android'])test('WebXR • '+model+' • a jam changes the guide from REW to taking the tape out for repair',async t=>{
  const ctx=await session(t,small),{page,state}=ctx
  await clockIn(ctx,model)
  const s=game()
  assert.ok(s.restore(shiftWith(({a})=>a.incident===E.JAM&&!a.resolved&&a.phase===P.REQUEST)))
  s.act(A.PICK,s.a.special)
  for(const op of [A.OPEN_CASE,A.REMOVE,A.INSPECT])s.act(op)
  s.act(A.LOAD,H.REWINDER)
  await arrive(ctx,s.save())
  const on=code=>wait(page,code=>shift.host.sense[40]===code,code)
  await on(16)
  await push(ctx,'right',Z.REWIND)
  await on(29)
  assert.equal(await page.evaluate(()=>shift.s.stock[shift.s.a.selected].damage),2)
  await grab(ctx,'right',I.TAPE)
  await carry(ctx,'right',I.TAPE,[.12,1.42,-.3],{within:.03})
  await on(13)
  await mend(ctx)
  await rewind(ctx)
  assert.equal((await state()).reel_count,s.a.reel_count+1)
  await noMenus(ctx)
})

test('WebXR • recommendation clues use the cases and score, even when Nico is playing',async t=>{
  const ctx=await session(t,small),{page,state}=ctx
  const s=game('challenge',24)
  assert.ok(s.a.guest===0&&s.rated)
  await clockIn(ctx,'metaQuest3','mode=challenge')
  // A new game and a restored game can both start at clue one. Deal the old
  // choices first so a quick headset cannot mask cases left under the new ones.
  const checkCases=async()=>{
    const [cases,choices]=await page.evaluate(n=>[
      arms.things().slice(0,n).filter(t=>t.id>=0).map(t=>[t.id,t.hand]),
      shift.choices.map(t=>[t.id,-1])
    ],I.TAPE)
    assert.equal(choices.length,3)
    assert.deepEqual(cases,choices,'only the three current cases are on the counter, in order')
  }
  await arrival(ctx)
  await page.evaluate(()=>{
    shift.s.start(shift.s.campaign,{seed:1})
    shift.setScene()
    // A new shift can need another page of memory between headset frames.
    shift.host.x.e.memory.grow(1)
  })
  await ctx.frames(3)
  await arrival(ctx)
  await checkCases()
  const held=(await caseOf(ctx,(await state()).target)).index
  await grab(ctx,'right',held)
  assert.equal(await page.evaluate(()=>{const save=shift.s.save();save.data[0]=-1;return shift.s.restore(save)}),false)
  assert.equal((await thing(ctx,held)).hand,1,'a rejected save leaves the current hand alone')
  await arrive(ctx,s.save())
  await checkCases()
  await letGo(ctx,'right')
  await wait(page,()=>shift.host.sense[40]===1)
  assert.equal((await thing(ctx,I.CARD)).id,-1,'there is no ID to check in the quiz')
  assert.ok(!await page.evaluate(()=>shift.pad.rows.some(r=>r.text.includes('card'))))
  const box=(await caseOf(ctx,s.a.target)).index
  await grab(ctx,'right',box)
  await carry(ctx,'right',box,scanner,{within:.03})
  await wait(page,()=>shift.pad.head.startsWith('Correct'))
  assert.equal(await page.evaluate(()=>shift.pad.sub),'Clue 1 of 10')
  assert.ok((await state()).score>0)
  await carry(ctx,'right',box,[-.06,1.15,-.68],{within:.03})
  await letGo(ctx,'right')
  await wait(page,()=>shift.pad.sub==='Clue 2 of 10')
  await noMenus(ctx)
})

test('WebXR • a new clerk is shown each step until they have done it, and the third visit brings a keepsake',async t=>{
  const ctx=await session(t,small),{page,state,frames}=ctx
  await clockIn(ctx)
  // Bea has been in twice before.
  await page.evaluate(()=>{const s=shift.s,save=s.save();save.data[2+Object.keys(s.a).length+5+1]=2;if(!s.restore(save))throw Error('restore');shift.refresh()})
  await arrival(ctx)
  const on=code=>wait(page,code=>shift.host.sense[40]===code,code)
  await on(1)
  // What is on the counter is shown at full size, not from the shelf atlas.
  await wait(page,()=>[7,8,9].every(i=>shift.host.controls[i]<0||shift.host.controls.slice(24,31).includes(shift.host.controls[i])))
  assert.equal(await page.evaluate(()=>shift.settings.learned),0)
  await page.waitForTimeout(700)
  assert.equal(await page.evaluate(()=>shift.host.sense[40]),1,'it waits for the clerk')
  const {target}=await state(),box=(await caseOf(ctx,target)).index
  await grab(ctx,'right',box)
  await on(2)
  await carry(ctx,'right',box,scanner,{within:.03})
  await on(3)
  assert.equal((await state()).phase,P.APPROVED)
  // The two that were not wanted are gathered up again.
  await wait(page,([target,n])=>arms.things().slice(0,n).filter(t=>t.id>=0).every(t=>t.id===target),[target,I.TAPE])
  // It takes two sales to be trusted with it, and this is the second.
  await page.evaluate(()=>{shift.practice={1:1}})
  await serve(ctx)
  assert.ok(await page.evaluate(()=>shift.settings.learned&1),'a whole sale has been learned')
  assert.equal(await page.evaluate(()=>shift.s.members[1].visits),3)
  assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem(Object.keys(localStorage).find(k=>k.endsWith('settings')))).learned&1),1,'and that is remembered')
  await frames(4)
  await noMenus(ctx)
})

// Keep the actual input source, buttons and axes connected. Only its poses go missing.
async function occlude(page,side){
  await page.evaluate(side=>{
    const session=shift.host.xr.session,source=[...session.inputSources].find(s=>s.handedness===side)
    const getPose=XRFrame.prototype.getPose
    arms.hidden=''
    XRFrame.prototype.getPose=function(space,base){
      if(space===source.gripSpace&&['grip','both'].includes(arms.hidden))return null
      if(space===source.targetRaySpace&&['aim','both'].includes(arms.hidden))return null
      return getPose.call(this,space,base)
    }
    arms.frame=()=>new Promise(resolve=>session.requestAnimationFrame(resolve))
  },side)
}

test('WebXR • a connected controller with no poses cannot keep walking down the aisle',async t=>{
  const ctx=await session(t,small),{page,frames}=ctx
  await clockIn(ctx)
  await occlude(page,'left')
  await page.evaluate(()=>shift.host.go(7))
  await frames(8)
  const [start,seen,settled,lost,aim,grip]=await page.evaluate(async indices=>{
    const h=shift.host,left=arms.input('left')
    const measure=async (hidden,seconds)=>{
      arms.hidden=hidden
      const until=h.time+seconds
      do{await arms.frame()}while(h.time<until)
      return {z:h.signal[14],raw:indices.map(i=>h.x.input[i])}
    }
    const start=h.signal[14]
    left.updateAxes('thumbstick',0,-1)
    const path=[start,await measure('',.3),await measure('both',.65),await measure('both',.55),
      await measure('grip',.35),await measure('aim',.35)]
    left.updateAxes('thumbstick',0,0)
    return path
  },[HAND_KIND,HAND_TRACKED,HAND_STICK_Y].map(i=>IN_HANDS+i))
  assert.ok(seen.z>start+.05)
  assert.deepEqual(lost.raw,[HAND_CONTROLLER,0,-1])
  assert.ok(Math.abs(lost.z-settled.z)<.002,'walking stops after the normal braking interval')
  assert.equal(aim.raw[1],TRACKED_AIM)
  assert.equal(grip.raw[1],TRACKED_GRIP)
  assert.ok(aim.z>lost.z+.05&&grip.z>aim.z+.05,'either pose lets the clerk walk again')
})

test('WebXR • missing poses cannot grab a case, flip its lid or eject a return',async t=>{
  const ctx=await session(t,small),{page,frames,state}=ctx
  await clockIn(ctx)
  await occlude(page,'right')
  await arrival(ctx)
  const {target}=await state(),box=(await caseOf(ctx,target)).index
  const blindGrab=async index=>{
    await reach(ctx,'right',(await thing(ctx,index)).p)
    await page.evaluate(()=>{arms.targets.right=null;arms.hidden='both'})
    await squeeze(ctx,'right')
    assert.equal((await thing(ctx,index)).hand,-1,'an unseen squeeze has no target')
    await page.evaluate(()=>{arms.hidden=''})
    await frames(4)
    assert.equal((await thing(ctx,index)).hand,-1,'no late press on recovery')
    await squeeze(ctx,'right',false)
  }
  await blindGrab(box)
  assert.equal((await state()).selected,-1)
  await grab(ctx,'right',box)
  await carry(ctx,'right',box,[.21,1.3,-.31])
  // Two frames fit inside the hold grace period even on the software renderer.
  await page.evaluate(async()=>{
    arms.targets.right=null
    arms.hidden='both'
    arms.input('right').updateButtonValue('trigger',1)
    await arms.frame()
    await arms.frame()
    arms.input('right').updateButtonValue('trigger',0)
    arms.hidden=''
  })
  await frames(4)
  assert.equal((await thing(ctx,box)).hand,1)
  assert.equal((await state()).hand,H.CLOSED)
  await letGo(ctx,'right')

  const s=game()
  visit(s,false)
  s.act(A.NEXT)
  for(const op of [A.OPEN_CASE,A.REMOVE,A.INSPECT])s.act(op)
  const tape=s.stock[s.a.selected]
  while(tape.damage)s.act(A.REPAIR,tape.damage)
  s.act(A.LOAD,H.REWINDER)
  await arrive(ctx,s.save())
  await blindGrab(I.TAPE)
  assert.equal((await state()).hand,H.REWINDER)
  await grab(ctx,'right',I.TAPE)
  await wait(page,h=>shift.s.a.hand===h,H.OUTSIDE)
  await noMenus(ctx)
})

test('WebXR • losing the second hand cancels the lid gesture without dropping the case',async t=>{
  const ctx=await session(t,small),{page,frames,state}=ctx
  await clockIn(ctx)
  await occlude(page,'right')
  await arrival(ctx)
  const box=(await caseOf(ctx,(await state()).target)).index
  await grab(ctx,'left',box,[-.05,0,0])
  await carry(ctx,'left',box,[-.2,1.3,-.3])
  const [x,y,z]=(await thing(ctx,box)).p
  await reach(ctx,'right',[x+.08,y,z+.02])
  await squeeze(ctx,'right')
  await page.evaluate(async()=>{
    arms.targets.right=null
    arms.hidden='both'
    const until=shift.host.time+.8
    while(shift.host.time<until)await arms.frame()
    arms.squeeze('right',0)
    await arms.frame()
    arms.hidden=''
  })
  await frames(5)
  assert.equal((await thing(ctx,box)).hand,0)
  assert.equal((await state()).hand,H.CLOSED)
  await squeeze(ctx,'right')
  await reach(ctx,'right',[x+.18,y,z+.08])
  await letGo(ctx,'right')
  assert.equal((await state()).hand,H.OPEN,'a fresh grip still opens the case')
})
