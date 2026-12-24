import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { game, visit } from './play.mjs'
import { campaigns, configuration } from '../content/campaigns.js'
import { layout } from '../content/layout.js'
import { Action as A, End, Mode, Incident, Phase as P } from '../content/contract.js'

const within=(v,lo,hi,label)=>assert.ok(Number.isInteger(v)&&v>=lo&&v<=hi,label+' must be a whole number from '+lo+' to '+hi+', got '+v)

// These are the limits enforced by Store.start. Failing here gives contributors a readable message.
function check(c){
  assert.match(c.id,/^[a-z][a-z0-9-]*$/,'id')
  for(const key of ['name','line','goal'])assert.ok(c[key]?.trim(),c.id+' needs a '+key)
  assert.ok(c.line.length<=75,c.id+' line is too long for the mode card')
  assert.ok(Object.values(Mode).includes(c.mode),c.id+' mode')
  within(c.year,1988,2012,c.id+' year')
  within(c.cash,0,999999,c.id+' cash')
  within(c.copies,10,1536,c.id+' copies')
  within(c.nights??99,1,100,c.id+' nights')
  within(c.quota??0,0,30,c.id+' quota')
  within(c.rent??0,-2000,3000,c.id+' rent')
  within(c.cashGoal??0,0,990000,c.id+' cashGoal')
  for(const e of c.events??[])assert.ok(e>Incident.QUIET&&e<Incident.FOOTAGE,c.id+' events')
}

test('every campaign has a unique save slot and values the simulation accepts',()=>{
  assert.equal(new Set(campaigns.map(c=>c.id)).size,campaigns.length)
  for(const c of campaigns)check(c)
})

test('the campaign in the contributor guide is valid and can be won',()=>{
  const guide=readFileSync(new URL('../docs/campaigns.md',import.meta.url),'utf8')
  const source=guide.match(/```js campaign\n([\s\S]+?)```/)[1]
  const example=new Function('Mode','Incident','return '+source.trim().replace(/,$/,''))(Mode,Incident)
  check(example)
  assert.equal(campaigns.some(c=>c.id===example.id),false)
  assert.equal(configuration(example,{seed:7})[5],example.events.reduce((n,e)=>n|1<<e,0))
  const s=game()
  s.start(example,{seed:7})
  const seen=new Set()
  while(s.a.phase!==P.FINISHED){
    if(s.a.phase===P.CLOSED)s.act(A.BEGIN)
    seen.add(s.a.incident)
    for(let i=0;i<s.a.quota;i++){if(s.a.phase===P.RECEIPT)s.act(A.NEXT);visit(s)}
    s.act(A.END)
  }
  assert.equal(s.a.day,example.nights)
  assert.equal(s.a.ending,End.VICTORY)
  for(const e of seen)assert.ok(e===Incident.QUIET||example.events.includes(e))
})

test('store stations stay inside the walls and clear of the racks',()=>{
  for(const {name,pose:[x,,z]} of layout.stations){
    assert.ok(Math.abs(x)<5.6&&z>-9.6&&z<3,name+' is outside the shop')
    for(const {pose:[rx,,rz,yaw],columns} of layout.racks){
      const half=columns*.203/2
      const dx=Math.abs(x-rx),dz=Math.abs(z-rz)
      const [along,across]=yaw%180?[dz,dx]:[dx,dz]
      assert.ok(along>half||across>.5,name+' is inside a rack')
    }
  }
})
