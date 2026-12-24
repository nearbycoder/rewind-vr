// What the shop does around the player: weather, sharp covers and the light behind them.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Weather } from '../web/game/weather.js'
import { Prints } from '../web/game/prints.js'

const shop=(over={})=>{
  const played=[]
  return {played,paused:false,mix:{room:true,ambience:.5,play:(...x)=>played.push(x)},...over}
}

test('lightning is two soft pulses with the thunder behind them, and never a strobe',()=>{
  for(const near of [0,.5,1]){
    const g=shop(),w=new Weather,dt=1/90,sky=[]
    w.next=1e9
    w.strike(g,near)
    for(let i=0;i<270;i++)sky.push(w.step(g,dt))
    assert.ok(Math.max(...sky)<=.85&&Math.max(...sky)>.15)
    assert.equal(sky.at(-1),0)
    const rises=sky.filter((x,i)=>i>1&&x>sky[i-1]&&sky[i-1]<=sky[i-2]).length
    assert.ok(rises<=2,'at most two pulses')
    const [[name,,delay]]=g.played
    assert.equal(name,'thunder')
    assert.ok(delay>0,'light is faster than sound')
  }
  const late=near=>{const g=shop();new Weather().strike(g,near);return g.played[0][2]}
  assert.ok(late(0)>late(1),'a far strike is heard later')
})

test('storms are minutes apart, and stop for a paused, silent or unopened shop',()=>{
  const storm=g=>{const w=new Weather;for(let t=0;t<600;t+=.1)w.step(g,.1);return g.played.length}
  const n=storm(shop())
  assert.ok(n>=5&&n<=14,n+' strikes in ten minutes')
  assert.equal(storm(shop({paused:true})),0)
  assert.equal(storm(shop({mix:{room:true,ambience:0,play(){throw Error('silent')}}})),0)
  assert.equal(storm(shop({mix:{room:false,ambience:.5,play(){throw Error('unopened')}}})),0)
})

test('covers in reach are loaded sharp, one upload a frame, and kept while they are wanted',async t=>{
  const asked=[],uploads=[]
  let missing=-1
  t.mock.method(globalThis,'fetch',async url=>{const id=parseInt(url.split('/')[1]);asked.push(id);return {ok:id!==missing,blob:async()=>id}})
  globalThis.createImageBitmap=async id=>({id})
  t.after(()=>{delete globalThis.createImageBitmap})
  const ctl=new Float32Array(32).fill(-1),s={a:{selected:-1,return_id:-1,staffpick:3,promo:4}}
  const g={s,host:{frames:0,renderer:{setTexture:(tex,image)=>uploads.push([g.host.frames,tex,image.id])}}}
  const p=new Prints
  const run=async n=>{for(let i=0;i<n;i++){g.host.frames++;p.update(g,ctl);await new Promise(setImmediate)}}
  const shown=()=>[...ctl.slice(24,31)].filter(x=>x>=0).sort((a,b)=>a-b)
  ctl.set([10,11,12],7)
  s.a.selected=10
  await run(20)
  assert.deepEqual(shown(),[3,4,10,11,12])
  assert.equal(new Set(uploads.map(u=>u[0])).size,uploads.length,'never two uploads in one frame')
  assert.ok(uploads.every(([,tex])=>tex>=25&&tex<=31))
  assert.equal(asked.length,5,'nothing is fetched twice')
  // A long shift: every new face pushes out the one that has been away for longest, never one in use.
  for(let i=20;i<60;i++){
    s.a.selected=i
    await run(6)
    for(const id of [i,3,4,11,12])assert.ok(shown().includes(id),'cover '+id)
  }
  // A cover that fails to load leaves the shelf picture and is not mistaken for another one.
  missing=99
  s.a.selected=99
  await run(8)
  assert.ok(!shown().includes(99))
  const tries=asked.length
  await run(100)
  assert.equal(asked.length,tries,'without asking again every frame')
  missing=-1
  await run(90)
  assert.ok(shown().includes(99),'and is tried again')
})
