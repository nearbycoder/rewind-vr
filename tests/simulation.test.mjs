import { test } from 'node:test'
import assert from 'node:assert/strict'
import { game, visit, finish } from './play.mjs'
import { campaigns, configuration } from '../content/campaigns.js'
import { Action as A, End, Phase as P, Note as N, Hand as H, Status as S, Upgrade as U } from '../content/contract.js'

test('all rule sets initialize and round-trip via the real wasm ABI',()=>{
  const s=game()
  for (const c of campaigns) {
    s.start(c,{seed:98})
    const snap=s.save()
    assert.ok(s.restore(snap))
    assert.deepEqual(s.save(),snap)
    assert.equal(s.a.mode,c.mode)
    assert.equal(s.act(A.PICK,2000000000),N.NO_ITEM)
  }
})
test('an imported save is rejected before changing the live store',()=>{
  const s=game()
  const before=s.save()
  for (const data of [[],[...before.data,2],before.data.map((v,i)=>i===1?1:v),before.data.map((v,i)=>i===2?9:v)]) {
    assert.equal(s.restore({...before,data}),false)
    assert.deepEqual(s.save(),before)
  }
})
test('a full career survives both starting years with sound investment',()=>{
  for (const year of [1988,1998]) for (const seed of [1,7,44,65536]) {
    const s=game('career',seed,year)
    const history=finish(s)
    assert.equal(history.at(-1)[0],2012, JSON.stringify(history))
    assert.ok([End.SURVIVED,End.LANDMARK].includes(s.a.ending))
  }
})
test('neglect can close the shop',()=>{
  const s=game('last',89)
  for(let i=0;i<10 && s.a.phase!==P.FINISHED;i++){
    if(s.a.phase===P.CLOSED)s.act(A.BEGIN)
    if(s.a.phase===P.RETURN)visit(s)
    s.act(A.END)
  }
  assert.equal(s.a.ending,End.BANKRUPT)
})
test('distributor bargaining changes cost and a receipt cannot be replayed',()=>{
  const s=game()
  const i=s.catalog.find(m=>m.year<=1998 && s.stock[m.id].status===S.ABSENT).id
  const f=s.titles[i].kind
  assert.equal(s.act(A.QUOTE,i,f),N.QUOTED)
  const list=s.a.qprice
  assert.equal(s.act(A.HAGGLE,s.a.deal),N.DEAL)
  assert.ok(s.a.qprice<list)
  assert.equal(s.act(A.HAGGLE,s.a.deal),N.CANT_NOW)
  const paid=s.a.qprice
  assert.equal(s.act(A.BUY,i,f),N.BOUGHT)
  assert.equal(s.act(A.BUY,i,f),N.BAD_CODE)
  assert.equal(s.a.opening-s.a.cash,paid)
  assert.equal(s.act(A.INVEST,U.DVD),N.UPGRADED)
})
test('one completed challenge and a timed rush end with independent scores',()=>{
  const s=game('challenge')
  for (let n=0;n<10;n++) {visit(s); s.act(A.NEXT)}
  assert.equal(s.a.ending,End.SCORE)
  assert.equal(s.a.correct,10)
  const r=game('rush')
  visit(r)
  for (let i=0;i<360;i++) r.step(.5)
  assert.equal(r.a.ending,End.SCORE)
  assert.equal(r.a.tonight,1)
})
test('daily seeds change at UTC midnight',()=>{
  const c=campaigns.find(c=>c.id==='daily')
  const cfg=date=>configuration(c,{date:new Date(date)})[2]
  assert.equal(cfg('2026-12-01T23:59:59Z'),20261201)
  assert.equal(cfg('2026-12-02T00:00:00Z'),20261202)
})
test('the three tapes require playback, rewinding and a clue. Retail stays clean',()=>{
  const s=game('nightmare')
  for (let i=0;i<3;i++) {
    assert.equal(s.act(A.FIND,i),N.FOUND)
    assert.equal(s.act(A.WORLD),N.NEED_REWIND)
    for (const op of [A.OPEN_CASE,A.REMOVE,A.LOAD,A.PLAY])s.act(op,H.PLAYER)
    for (let i=0;i<12;i++)s.step(.5)
    assert.equal(s.a.watched,1)
    s.act(A.REWIND)
    s.step(.5); s.step(.5)
    assert.equal(s.act(A.WORLD),N.WORLD)
    assert.equal(s.act(A.WORLD,(s.a.clue+1)%3),N.WRONG_WORLD)
    assert.equal(s.act(A.WORLD,s.a.clue),N.CORRECT)
  }
  assert.equal(s.act(A.RECORD,2),N.WON)
  assert.equal(s.a.ending,End.SOLVED)
  s.start(campaigns[0])
  assert.equal(s.act(A.FIND,0),N.CANT_NOW)
  assert.equal(s.a.spooky,0)
})
