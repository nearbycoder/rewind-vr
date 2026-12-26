import { test } from 'node:test'
import assert from 'node:assert/strict'
import { game, visit } from './play.mjs'
import { people, pitch, reactions } from '../content/people.js'
import { stories } from '../content/stories.js'
import { greeting, farewell, gossip, keepsakes, dialogue, options, outcome } from '../web/game/dialogue.js'
import { speech, perform, notepad } from '../web/game/clerk.js'
import { office } from '../web/game/office.js'
import { lesson, learned, SALE, RETURN } from '../web/game/lessons.js'
import { Action as A, Phase as P, Note as N, Hand as H, Status as S, Key as K, Deed as D, giftAt } from '../content/contract.js'

test('the counter and headset remember the clue, a miss, a recovery and a first-try match',()=>{
  assert.equal(reactions.length,people.length)
  assert.equal(new Set(reactions.flat()).size,people.length*2)
  const s=game('career',3),{a}=s,first=s.save()
  const say=()=>{
    const text=dialogue(s)[1]
    assert.equal(speech({s}).text,text)
    return text
  }
  const choices=options(s).map(m=>m.id),wrong=choices.filter(id=>id!==a.target)
  assert.equal(s.total,299,'the initial quote is available before a scan')
  assert.equal(s.balance,0,'no rental on the bill before a scan')
  assert.equal(s.act(A.ASK,1),N.ASKED)
  assert.equal(s.act(A.CHOOSE,wrong[0]),N.NO_MATCH)
  const miss=say()
  assert.ok(miss.includes(reactions[1][0])&&miss.includes('green'))
  assert.ok(s.restore(s.save()))
  assert.equal(say(),miss)
  assert.deepEqual(options(s).map(m=>m.id),choices)
  assert.equal(s.act(A.CHOOSE,wrong[1]),N.NO_MATCH)
  assert.match(say(),/One last try.*green/)
  assert.equal(s.act(A.CHOOSE,a.target),N.SCANNED)
  assert.match(say(),/kept looking/)
  assert.ok(say().includes(pitch[a.snacks]))
  assert.ok(s.restore(first))
  s.act(A.ASK,1)
  s.act(A.CHOOSE,a.target)
  assert.match(say(),/green box/)
  assert.ok(s.restore(first))
  s.act(A.CHOOSE,a.target)
  assert.ok(say().startsWith(reactions[1][1]))
})

test('challenge feedback stays on the answered clue and a miss names the right title',()=>{
  const s=game('challenge',24),{a}=s
  for(let i=1;i<=10;i++){
    const sub='Clue '+i+' of 10'
    assert.equal(notepad({s}).sub,sub)
    const right=i%2===1,answer=s.catalog[a.target].title
    assert.equal(s.act(A.CHOOSE,right?a.target:options(s).find(m=>m.id!==a.target).id),right?N.CORRECT:N.WRONG_ANSWER)
    assert.ok(s.restore(s.save()))
    assert.equal(notepad({s}).sub,sub)
    assert.equal(dialogue(s)[0],(right?'Correct':'Missed')+' • '+a.score+' pts')
    assert.ok(speech({s}).text.includes(answer))
    assert.equal(s.act(A.NEXT),i===10?N.CLOSED:N.ARRIVED)
  }
  assert.deepEqual([a.correct,a.missed,a.phase],[5,5,P.FINISHED])
})

test('an unpaid return follows Denny into next Friday, where it can be paid or waived once',()=>{
  const s=game('career',1),{a}=s,denny=s.members[3],t=s.stock[0]
  visit(s,false)
  s.act(A.NEXT)
  assert.equal(a.due,150)
  assert.equal(s.act(A.PUT_DOWN),N.NEED_SERVICE)
  assert.ok(s.restore(s.save()))
  for(const op of [A.OPEN_CASE,A.REMOVE,A.INSPECT])s.act(op)
  assert.equal(s.act(A.REPAIR,t.damage),N.FIXED)
  s.act(A.LOAD,H.REWINDER)
  s.act(A.REWIND)
  for(let i=0;i<7;i++)s.step(.5)
  for(const op of [A.EJECT,A.PACK,A.CLOSE_CASE])s.act(op)
  assert.equal(s.act(A.PARK),N.PARKED)
  assert.equal(t.status,S.MISPLACED)
  assert.equal(t.fee,0)
  assert.equal(s.act(A.DECLINE),N.DECLINED)
  assert.equal(outcome(s),'No sale')
  let total
  perform({s,mix:{unlock(){},play(){}},host:{haptic(){}},toast(text){total=text}},{18:D.PRESS,19:K.TOTAL})
  assert.equal(total,'No sale. Ring the bell.')
  assert.equal(denny.debt,150)
  assert.match(office({s},'members').items[3].detail,/\$1\.50 due/)
  s.act(A.NEXT)
  visit(s,false)
  assert.equal(s.act(A.END),N.CLOSED)
  assert.ok(s.restore(s.save()))
  assert.equal(s.act(A.BEGIN),N.BEGUN)
  assert.deepEqual([a.year,a.guest,a.phase,a.due],[1999,3,P.REQUEST,150])
  const friday=s.save()
  for(const waive of [false,true]){
    assert.ok(s.restore(friday))
    if(waive)assert.equal(s.act(A.WAIVE),N.WAIVED)
    const cash=a.cash
    visit(s,false)
    assert.equal(a.last_fee,waive?0:150)
    assert.equal(s.total,a.cash-cash)
    assert.ok(s.restore(s.save()))
    assert.equal(s.act(A.CHARGE),N.CANT_NOW)
    assert.deepEqual([a.due,denny.debt,denny.visits],[0,0,1])
    assert.equal(office({s},'member',3).items.length,1,'no waiver or card after checkout')
  }
})

test('a keepsake follows three real visits across saves without counting a paid receipt twice',()=>{
  const s=game('career',3),{a}=s
  for(let i=0;i<50;i++){
    if(a.phase===P.CLOSED)s.act(A.BEGIN)
    const who=a.guest,before=keepsakes(s)
    visit(s,false)
    assert.ok(s.restore(s.save()))
    assert.equal(s.act(A.CHARGE),N.CANT_NOW)
    if(s.members[who].visits===giftAt){
      assert.equal(keepsakes(s),before+1)
      assert.ok(office({s},'member',who).body.includes(stories[who].gift))
      return
    }
    s.act(a.tonight>=a.quota?A.END:A.NEXT)
  }
  assert.fail('nobody returned three times')
})

test('every regular has a whole story, and it fits in a speech bubble',()=>{
  assert.equal(stories.length,people.length)
  assert.equal(new Set(stories.map(s=>s.gift)).size,stories.length,'no two keepsakes are the same')
  const said=[]
  stories.forEach(({gift,about,chapters,word},i)=>{
    assert.ok(gift&&gift.length<=24&&about.length<=40,people[i].name+' leaves something with a short name')
    assert.equal(chapters.length,5)
    assert.equal(word.length,chapters.length+1,'gossip follows the first visit and every chapter')
    assert.ok(giftAt-2<chapters.length,'the keepsake arrives during the story')
    for(const [hello,bye] of chapters){
      assert.ok(hello.length<=92,hello)
      assert.ok(bye.length<=110,bye)
      said.push(hello,bye)
    }
    for(const w of word){assert.ok(w.length<=100,w);said.push(w)}
  })
  assert.equal(new Set(said).size,said.length,'nobody repeats themselves or anybody else')
})

test('a regular moves on one page a visit, then settles into being a regular',()=>{
  const s=game(),who=4,m=s.members[who]
  const visits=n=>{const save=s.save();save.data[2+Object.keys(s.a).length+who*5+1]=n;assert.ok(s.restore(save));assert.equal(m.visits,n)}
  assert.equal(greeting(s,who),people[who].hello)
  assert.equal(gossip(s),null,'nothing to pass on before anyone has been in')
  const heard=new Set
  for(let n=1;n<=stories[who].chapters.length;n++){
    visits(n)
    assert.equal(greeting(s,who),stories[who].chapters[n-1][0])
    assert.equal(farewell(s,who),stories[who].chapters[n-2]?.[1]??people[who].bye)
    heard.add(gossip(s).text)
    assert.equal(keepsakes(s),n>=giftAt?1:0)
  }
  assert.equal(heard.size,stories[who].chapters.length,'there is news every time')
  for(const n of [6,7,30]){visits(n);assert.ok(greeting(s,who));assert.ok(farewell(s,who))}
})

test('being sent home without an R tape still counts as a visit',()=>{
  for(let seed=1;seed<80;seed++){
    const s=game('career',seed)
    for(let i=0;i<30;i++){
      if(s.a.phase===P.CLOSED)s.act(A.BEGIN)
      if(s.a.phase===P.REQUEST&&s.a.guest===0&&s.rated&&!s.a.incident&&s.a.power){
        const before=s.members[0].visits
        s.act(A.VERIFY)
        assert.equal(s.act(A.DENY),N.REFUSED)
        assert.equal(outcome(s),'ID refused')
        assert.equal(s.members[0].visits,before+1)
        return
      }
      visit(s,false)
      s.act(s.a.tonight>=s.a.quota?A.END:A.NEXT)
    }
  }
  assert.fail('nobody was too young')
})

test('the new clerk’s guide has words for each step and remembers what has been learned',()=>{
  const s=game()
  for(const bare of [false,true])for(let code=1;code<=30;code++){
    const g={s,bare,settings:{learned:0,reach:2},host:{sense:Object.assign(new Float32Array(48),{40:code})}},words=lesson(g)
    if(code===24){assert.equal(words,null);continue}
    assert.ok(words[0].length>5&&words[0].length<=34,code+' '+words[0])
    assert.ok((words[1]??'').length<=48,code+' '+words[1])
    if(bare)assert.doesNotMatch(words.join(' '),/trigger|grip|stick|squeeze/i,'bare hands have no buttons')
  }
  let kept=0
  const g={settings:{learned:0},keep(){kept++}}
  learned(g,SALE,2)
  assert.equal(g.settings.learned,0)
  learned(g,SALE,2)
  assert.equal(g.settings.learned,SALE)
  learned(g,SALE,2)
  learned(g,RETURN)
  assert.equal(g.settings.learned,SALE|RETURN)
  assert.equal(kept,2,'saved once for each part')
})
