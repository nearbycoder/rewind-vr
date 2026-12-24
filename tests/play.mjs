import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import { Store } from '../web/engine/store.js'
import { catalog, genres, colors } from '../content/catalog.mjs'
import { byId } from '../content/campaigns.js'
import { Action as A, Mode as M, Hand as H, Incident as E, Phase as P, Note as N, Status as S, Upgrade as U } from '../content/contract.js'

let wasm
export function game(id='career',seed=42,year) {
  wasm ??= new WebAssembly.Module(readFileSync('.generated/game.wasm'))
  const library = {catalog: catalog.filter((m,i)=>m.id===i),genres,colors}
  return new StoreInstance(wasm,library).start(byId(id),{year,seed})
}
import {Experience} from '../vendor/blood-xr/host/core.js'
class StoreInstance extends Store {
  constructor(module,library) { super(Experience.of(module),library) }
}

export function visit(s,withSnack=true) {
  const {a}=s
  const act=(op,x,y)=>s.act(op,x,y)
  if (!a.power) act(A.POWER)
  if (a.incident===E.CRASH && !a.resolved) act(A.CONNECT)
  if (a.phase===P.RETURN) {
    const id = a.return_id
    const t=s.stock[id]
    if (a.wrong_case) assert.equal(act(A.RESOLVE,id),N.RESOLVED)
    assert.equal(act(A.OPEN_CASE),N.OPENED)
    assert.equal(act(A.REMOVE),N.REMOVED)
    assert.equal(act(A.INSPECT),N.CHECKED)
    while (t.damage) assert.equal(act(A.REPAIR,t.damage),N.FIXED)
    if (!t.format && t.position) {
      assert.equal(act(A.LOAD,H.REWINDER),N.LOADED)
      if (act(A.REWIND)===N.BROKEN) {
        act(A.EJECT)
        act(A.INSPECT)
        while (t.damage) assert.equal(act(A.REPAIR,t.damage),N.FIXED)
        act(A.LOAD,H.REWINDER)
        act(A.REWIND)
      }
      for (let i=0;i<7;i++) s.step(.5)
      assert.equal(t.position,0)
      act(A.EJECT)
    }
    act(A.PACK)
    act(A.CLOSE_CASE)
    assert.equal(act(A.SHELVE,s.titles[id].genre,s.titles[id].rank),N.FILED)
    assert.equal(t.status,S.SHELF)
  }
  if (a.incident===E.COINS && !a.resolved) act(A.RESOLVE,a.due)
  if (a.target<0) {
    act(A.DECLINE)
  } else if (a.mode === M.CHALLENGE) {
    assert.equal(act(A.CHOOSE,a.target),N.CORRECT)
  } else {
    if (a.guest===0) {
      act(A.VERIFY)
      if (s.rated) { assert.equal(act(A.DENY),N.REFUSED);return }
    }
    assert.equal(act(A.CARD),N.MEMBER)
    if (withSnack) {
      if (a.snacks===2 && !a.popcorn) act(A.POP)
      if (a.snacks<2 && !(a.snacks ? a.soda : a.candy)) act(A.RESUPPLY,a.snacks,5)
      act(A.SELL,a.snacks)
    }
    assert.equal(act(A.PICK,a.target),N.PICKED)
    assert.equal(act(A.SCAN),N.SCANNED)
    const cash=a.cash, total=s.total
    assert.equal(act(A.CHARGE),N.PAID)
    if (!s.free) assert.equal(a.cash,cash+total)
  }
  assert.equal(a.phase,P.RECEIPT)
}
export function finish(s,{invest=true,save=true}={}) {
  const {a}=s
  const incomes=[]
  for (let shift=0;shift<30 && a.phase!==P.FINISHED;shift++) {
    if (a.phase===P.CLOSED) s.act(A.BEGIN)
    if (invest) {
      for (const u of [U.NEON,U.LOYALTY,U.GAMES,U.STAFF,U.KIOSK,U.EXPAND,U.BRANCH,U.MAIL,U.BOUTIQUE]) {
        if (a.cash>12000 && !s.has(u) && s.act(A.INVEST,u)===N.UPGRADED) break
      }
    }
    for (let i=0;i<a.quota;i++) {
      if (a.phase===P.RECEIPT) s.act(A.NEXT)
      visit(s)
      if (save) assert.ok(s.restore(s.save()),'invalid save on day '+a.day)
    }
    s.act(A.END)
    assert.ok(a.phase===P.CLOSED || a.phase===P.FINISHED)
    assert.equal(a.cash,a.opening+a.prev_income-a.prev_cost)
    incomes.push([a.year,a.cash,a.rep])
  }
  return incomes
}
