import test from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync,statSync } from 'node:fs'
import files from '../public/sounds/manifest.json' with {type:'json'}
import { Action as A,Note as N,Hand as H,Mode as M,Upgrade as U,Status as S } from '../content/contract.js'
import { game } from './play.mjs'
import { Eva,lines,remark } from '../web/game/eva.js'
import { Mixer } from '../web/engine/sound.js'
import { prefs } from '../web/engine/saves.js'

test('the sound library ships one compressed file per cue, including every caption',()=>{
  const dir='public/sounds/',tracks=Object.values(files)
  assert.deepEqual(tracks.sort(),readdirSync(dir).filter(f=>f!=='manifest.json').sort())
  assert.equal(tracks.length,56)
  assert.ok(tracks.reduce((n,f)=>n+statSync(dir+f).size,0)<2*1024*1024)
  assert.deepEqual(Object.keys(files).filter(id=>id.startsWith('eva-')).sort(),Object.keys(lines).map(k=>'eva-'+k).sort())
})

test('every counter and cartridge event points to a shipped sound',()=>{
  const m=new Mixer()
  m.play=id=>assert.ok(Object.hasOwn(files,id),'missing cue '+id)
  for(const note of Object.values(N))m.action(A.SCAN,note,0)
  for(let i=0;i<5;i++)m.action(A.SELL,N.SOLD,i)
  m.action(A.REPAIR,N.FIXED,1)
  m.action(A.POWER,N.RESOLVED,0)
  for(const cue of ['coin','hit','win','lose','bonus','move','action'])m.game(cue)
})

test('Eva follows the actual copy through a mismatch, approval, repair, filing and the next Friday',()=>{
  const s=game('career',1),{a,stock}=s
  function act(op,x,y){
    const before=a.selected,status=stock[before]?.status,n=s.act(op,x,y)
    return remark(s,n,before,status)
  }
  assert.equal(act(A.PICK,7),'request')
  assert.equal(act(A.SCAN),'wrong')
  assert.equal(a.selected,-1,'the rule already put the wrong case down')
  assert.equal(act(A.PICK,6),undefined)
  assert.equal(act(A.SCAN),undefined,'a cartridge is never a wrong movie')
  act(A.PICK,a.target)
  assert.equal(act(A.SCAN),'pick')
  assert.equal(act(A.CHARGE),'card')
  act(A.CARD);act(A.CHARGE)
  assert.equal(act(A.NEXT),undefined,'a return needs servicing before the next request')
  const tape=stock[a.selected],title=s.titles[a.selected]
  act(A.OPEN_CASE);act(A.REMOVE)
  assert.equal(act(A.INSPECT),undefined,'fix the damage first')
  assert.equal(act(A.REPAIR,tape.damage),'rewind')
  act(A.LOAD,H.REWINDER);act(A.REWIND)
  for(let i=0;i<7&&a.motor;i++)s.step(.5)
  assert.equal(tape.position,0)
  act(A.EJECT);act(A.PACK);act(A.CLOSE_CASE)
  assert.equal(remark(s,N.PARKED,a.selected,S.BIN),undefined)
  assert.equal(act(A.SHELVE,title.genre,title.rank),'shelf')
  assert.equal(tape.status,S.SHELF)
  assert.equal(act(A.END),'sleep')
  assert.equal(act(A.BEGIN),'nights')
})

test('no answers given away in the quiz, no clerk on quiet shifts or in free play',()=>{
  const quiz=game('challenge')
  assert.equal(remark(quiz,N.ARRIVED),undefined)
  assert.equal(remark(quiz,quiz.act(A.CHOOSE,quiz.a.target)),'pick')
  for(const mode of [M.ASMR,M.NIGHTMARE,M.ARCADE]){
    for(const n of Object.values(N))assert.equal(remark({a:{mode},stock:[]},n,0,S.BIN),undefined)
  }
})

test('a fast scan cancels the prompt, captions clear with the task and repeated chatter is suppressed',()=>{
  const s=game('career',1),host={time:1},heard=[],read=[]
  const eva=new Eva({s,host,mix:{room:true,say:id=>heard.push(id),quiet(){}},ui:{caption:str=>read.push(str)}})
  eva.react(s.act(A.PICK,7))
  host.time+=.3
  eva.react(s.act(A.SCAN),7)
  host.time+=.8;eva.frame()
  assert.deepEqual(heard,['eva-wrong'])
  eva.react(s.act(A.PICK,s.a.target))
  eva.react(s.act(A.SCAN))
  assert.deepEqual(read,[lines.wrong,''])
  host.time+=5;eva.say('wrong')
  assert.equal(heard.length,1)
  host.time+=40;eva.say('wrong')
  assert.equal(heard.length,2)
  host.time+=4;eva.frame()
  assert.equal(eva.text,'')
})

test('old voice preferences carry over while the new channels are independent and bounded',t=>{
  const saved={voices:false,volume:0}
  const old=Object.getOwnPropertyDescriptor(globalThis,'localStorage')
  Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem:()=>JSON.stringify(saved)}})
  t.after(()=>{if(old)Object.defineProperty(globalThis,'localStorage',old);else delete globalThis.localStorage})
  assert.equal(prefs().clerk,0)
  assert.equal(prefs().volume,0)
  assert.equal(prefs().music,.4)
  Object.assign(saved,{clerk:.8,effects:-1,music:2})
  const {clerk,effects,music,voices}=prefs()
  assert.deepEqual({clerk,effects,music,voices},{clerk:.8,effects:0,music:1,voices:false})
})

test('coast follows both deck speeds and the brake waits for zero, even on the VCR',()=>{
  const m=new Mixer(),heard=[]
  m.enabled=m.room=true
  m.play=(id,volume,wait,holder,at)=>heard.push([id,holder?.offset,at])
  const a={power:1,motor:1,hand:H.REWINDER,upgrades:0}
  m.frame(a,88,false)
  assert.ok(!m.loops.has('coast'))
  m.frame(a,80,false)
  assert.equal(m.loops.get('coast').offset,0)
  a.power=0;m.frame(a,72,false)
  assert.ok(!m.loops.has('coast')&&!m.loops.has('rewind'))
  assert.ok(!heard.some(([id])=>id==='brake'))
  a.power=1;a.upgrades=1<<U.DECK;a.hand=H.PLAYER
  m.frame(a,72,false);m.frame(a,56,false)
  assert.equal(m.loops.get('coast').offset,.5)
  m.brake(a.hand)
  assert.deepEqual(heard.slice(-3).map(([id])=>id),['rewind','coast','brake'])
  assert.deepEqual(heard.at(-1)[2],heard.at(-2)[2])
  assert.notDeepEqual(heard.at(-1)[2],heard.find(([id])=>id==='coast')[2])
})

test('only damaged effects prime their originals, once, without playing them',async t=>{
  const m=new Mixer(),requests=[]
  m.enabled=m.room=true
  m.ctx={decodeAudioData:async id=>{
    if(['reader','unlatch','brake'].includes(id))throw Error('damaged')
    return {id}
  }}
  t.mock.method(globalThis,'fetch',async url=>{
    const id=url.split('/').pop().split('.')[0]
    requests.push(id)
    return {ok:true,arrayBuffer:async()=>id}
  })
  await Promise.all(['reader','unlatch','latch','brake'].map(id=>m.get(id)))
  for(const id of ['scan','open','clunk'])assert.equal((await m.loaded.get(id)).id,id)
  assert.ok(!m.loaded.has('close'),'a working latch needs no spare')
  assert.equal(m.shots.size,0)
  assert.equal(m.get('reader'),null)
  assert.equal((await m.get('scan')).id,'scan')
  assert.deepEqual(requests.sort(),['brake','clunk','latch','open','reader','scan','unlatch'])
})

test('a slow decode belongs to its original visit and a failed loop backs off',async t=>{
  const m=new Mixer(),requests=[]
  m.room=m.enabled=true
  m.ctx={state:'running',currentTime:0}
  const delayed=Promise.withResolvers()
  t.mock.method(globalThis,'fetch',async url=>{
    requests.push(url)
    return url.includes('rain')?{ok:false}:{ok:true,arrayBuffer:()=>delayed.promise}
  })
  m.ctx.decodeAudioData=async data=>data
  const word=m.say('eva-pick'),fx=m.play('latch')
  m.radio.update(true)
  const song=m.get('due-back-monday')
  m.reset(true)
  delayed.resolve({duration:1})
  await Promise.all([word,fx,song])
  assert.ok(!m.line&&!m.radio.track&&!m.shots.size)
  m.loop('rain',true)
  await m.get('rain')
  for(let i=0;i<120;i++)m.loop('rain',true)
  assert.ok(!m.loops.has('rain'))
  assert.deepEqual(requests,['sounds/eva-pick.mp3','sounds/latch.mp3','sounds/due-back-monday.mp3','sounds/rain.mp3'])
})
