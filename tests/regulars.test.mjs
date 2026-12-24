import { test } from 'node:test'
import assert from 'node:assert/strict'
import { game, visit } from './play.mjs'
import { people } from '../content/people.js'
import { stories } from '../content/stories.js'
import { greeting, farewell, gossip, keepsakes } from '../web/game/dialogue.js'
import { lesson, learned, SALE, RETURN } from '../web/game/lessons.js'
import { Action as A, Phase as P, Note as N, giftAt } from '../content/contract.js'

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
  for(const bare of [false,true])for(let code=1;code<=29;code++){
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
