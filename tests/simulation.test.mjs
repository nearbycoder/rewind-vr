import { test } from 'node:test'
import assert from 'node:assert/strict'
import { game, visit, finish } from './play.mjs'
import { campaigns, configuration } from '../content/campaigns.js'
import { Action as A, End, Phase as P, Note as N, Hand as H, Status as S, Upgrade as U, Incident as E, Spot as Z } from '../content/contract.js'
import { physical } from '../web/game/physical.js'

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
test('a restart or restore can grow memory without detaching the next frame’s input and draw buffers',()=>{
  const s=game(),{x}=s
  for(const action of ['restart','restore']){
    const save=s.save()
    x.e.memory.grow(1)
    if(action==='restart')s.start(s.campaign,{seed:42})
    else assert.ok(s.restore(save))
    for(const key of ['input','out','inst','draws','env']){
      assert.equal(x[key].buffer===x.e.memory.buffer,true,action+' refreshes '+key)
      assert.equal(x[key].length,x.size[key])
    }
    assert.deepEqual(s.save(),save)
  }
})

test('a key on the VCR or DVD player cannot start or eject a cartridge',()=>{
  const s=game('career',3),opened=[]
  for(const op of [A.PICK,A.OPEN_CASE,A.REMOVE])s.act(op,6)
  assert.equal(s.act(A.LOAD,H.CONSOLE),N.LOADED)
  const g={s,act:(...args)=>s.act(...args),goto:id=>opened.push(id)}
  physical(g,Z.PLAY,Z.VCR,1)
  physical(g,Z.EJECT,Z.DVD,1)
  assert.deepEqual(opened,['vcr','dvd'])
  assert.deepEqual([s.a.hand,s.a.playing],[H.CONSOLE,0])
  physical(g,Z.PLAY,Z.CONSOLE,1)
  assert.equal(s.a.playing,1)
  physical(g,Z.EJECT,Z.CONSOLE,1)
  assert.deepEqual([s.a.hand,s.a.playing],[H.OUTSIDE,0])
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
// A manager who serves everyone, buys one release a year and adds departments in a sensible order.
function manage(id,seed,year,order){
  const s=game(id,seed,year),{a}=s
  while(a.phase!==P.FINISHED){
    if(a.phase===P.CLOSED)s.act(A.BEGIN)
    if(order){
      for(const u of order){
        // From 2004 on, save for the boutique first.
        if(a.year>=2004 && !s.has(U.BOUTIQUE) && u!==U.BOUTIQUE)continue
        if(a.cash>5000 && s.act(A.INVEST,u)===N.UPGRADED)break
      }
      const fresh=s.catalog.filter(m=>m.year<=a.year && s.stock[m.id].status===S.ABSENT).sort((x,y)=>y.year-x.year||y.popularity-x.popularity)[0]
      if(fresh && a.cash>3000 && s.act(A.QUOTE,fresh.id,s.titles[fresh.id].kind)===N.QUOTED){
        s.act(A.HAGGLE,a.deal)
        s.act(A.BUY,fresh.id,s.titles[fresh.id].kind)
      }
    }
    for(let i=0;i<a.quota;i++){
      if(a.phase===P.RECEIPT)s.act(A.NEXT)
      visit(s)
    }
    s.act(A.END)
  }
  return s
}
test('investment beats standing still, and neglect fails, in every long campaign',()=>{
  const order=[U.BOUTIQUE,U.MAIL,U.GAMES,U.NEON,U.LOYALTY,U.STAFF]
  for(const [id,year] of [['career',1988],['career',1998],['last']])for(const seed of [1,44,1234]){
    const still=manage(id,seed,year),managed=manage(id,seed,year,order)
    const label=[id,year,seed].join(' ')
    assert.equal(managed.a.ending,End.LANDMARK,label)
    assert.ok(managed.a.cash>still.a.cash,label)
    const s=game(id,seed,year)
    while(s.a.phase!==P.FINISHED){
      if(s.a.phase===P.CLOSED)s.act(A.BEGIN)
      if(s.a.phase===P.RETURN)visit(s)
      s.act(A.END)
    }
    assert.equal(s.a.ending,End.BANKRUPT,label)
  }
})
test('a career meets all twelve regulars and Walter pays for the lost years once',()=>{
  for(const seed of [1,7,44,99]){
    const s=game('career',seed,1998),{a}=s,met=new Set()
    let ancient=0
    while(a.phase!==P.FINISHED){
      if(a.phase===P.CLOSED)s.act(A.BEGIN)
      for(let i=0;i<a.quota;i++){
        if(a.phase===P.RECEIPT)s.act(A.NEXT)
        const coins=a.incident===E.COINS && !a.resolved
        if(a.due>4000 && !coins)ancient++
        visit(s)
        met.add(a.last_guest)
      }
      s.act(A.END)
    }
    assert.equal(met.size,12,'seed '+seed)
    assert.ok(ancient<=1,'seed '+seed)
  }
})
test('Midnight Shift stays in 1998 for all four nights',()=>{
  const s=game('midnight',5)
  finish(s,{invest:false})
  assert.equal(s.a.day,4)
  assert.equal(s.a.year,1998)
})

test('a checked return can wait in the bin and be shelved later, but an unchecked one cannot',()=>{
  const s=game()
  do{visit(s,false);s.act(A.NEXT)}while(s.a.phase!==P.RETURN)
  const id=s.a.return_id,t=()=>s.stock[id]
  if(s.a.wrong_case)s.act(A.RESOLVE,id)
  assert.equal(s.act(A.PARK),N.NOT_CHECKED)
  s.act(A.OPEN_CASE);s.act(A.REMOVE);s.act(A.INSPECT)
  while(t().damage)s.act(A.REPAIR,t().damage)
  if(t().position){
    s.act(A.PACK);s.act(A.CLOSE_CASE)
    assert.equal(s.act(A.PARK),N.NEED_REWIND)
    s.act(A.OPEN_CASE);s.act(A.REMOVE);s.act(A.LOAD,H.REWINDER);s.act(A.REWIND)
    for(let i=0;i<400&&s.a.motor;i++)s.step(.5)
    s.act(A.EJECT)
  }
  s.act(A.PACK);s.act(A.CLOSE_CASE)
  assert.equal(s.act(A.PARK),N.PARKED)
  assert.equal(t().status,S.MISPLACED)
  assert.notEqual(s.a.phase,P.RETURN)
  assert.equal(s.act(A.PICK,id),N.PICKED)
  assert.equal(s.act(A.SHELVE,s.titles[id].genre,s.titles[id].rank),N.FILED)
  assert.equal(t().status,S.SHELF)
})
