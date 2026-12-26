// Command objects power both DOM controls and the in-world quad.
// Keep actions as small closures over stable identifiers, never serialized code.
import { Action as A, Note as N, Phase as P, Status as S, Mode as M, Hand as H, Media as F, Incident as E } from '../../content/contract.js'
import { products, people, questions, quantity } from '../../content/people.js'
import { cursed } from '../../content/nightmare.js'
import { cash,code,meta,dialogue,repair,options,handling,format,short,alertFor,answers } from './dialogue.js'

export const button=(label,run,detail='',kind='',cover=-1)=>({label,run,detail,kind,cover})
export const page=(title,body,items,kicker='BE KIND, REWIND')=>({title,body,items:items.filter(Boolean),kicker})
export const nav=(g,title,id,detail='',arg,kind='')=>button(title,()=>g.show(id,arg),detail,kind)
export const action=(g,label,op,x=0,y=0,detail='',kind='',after='')=>button(label,()=>{
  if(g.act(op,x,y) && after)g.goto(after)
},detail,kind)
export const main=(g,label,op,x=0,y=0,detail='')=>action(g,label,op,x,y,detail,'main')
export const pick=(g,m)=>button(m.title,()=>g.choose(m.id),meta(m),'jacket',m.id)
export const caseName=t=>['tape','game','disc'][t.format]
export const file=(g,id)=>button('File on shelf',()=>g.show('file',id),g.s.catalog[id].genre+' · A–Z','main')
export function problem(g) {
  const {a}=g.s
  if(!a.power)return main(g,'Reset breaker',A.POWER)
  if(a.incident===E.CRASH && !a.resolved && a.phase===P.APPROVED)return main(g,'Reconnect modem',A.CONNECT)
  if(a.incident===E.COINS && !a.resolved && a.due>0)return nav(g,'Count coins','incident',cash(a.due),null,'main')
}

export function mediaItems(g) {
  const {s}=g,{a,stock}=s,id=a.selected,t=stock[id]
  if(!t)return []
  const item=s.catalog[id],name=caseName(t),items=[]
  const inspect=button(g.zoomed?'Lower case':'Look closer',()=>g.zoom(),'Rotate the box and read its jacket')
  const night=a.mode===M.NIGHTMARE&&a.special===id
  const deck=t.format===F.GAME?H.CONSOLE:H.PLAYER
  const place=['VCR','console','DVD player'][t.format]
  const drop=action(g,'Put down',A.PUT_DOWN)
  const packed=a.checked && !t.damage && (t.format!==F.VHS || !t.position)
  const onShelf=t.status===S.SHELF
  if(a.hand===H.CLOSED){
    if(a.scanned)return []
    if((!onShelf && (packed||t.status===S.MISPLACED)))items.push(file(g,id))
    if(onShelf && a.phase===P.REQUEST && a.target>=0 && !night && a.guest>=0)items.push(main(g,'Scan case',A.SCAN,0,0,code(id)))
    items.push(main(g,'Open case',A.OPEN_CASE),inspect)
    if(a.phase!==P.RETURN)items.push(drop)
    items.push(nav(g,'Title details','title',item.title,id))
    if(onShelf && !night)items.push(nav(g,'Make a display','display',item.genre,id))
  } else if(a.hand===H.OPEN) {
    const take=main(g,'Take out '+name,A.REMOVE)
    const close=main(g,'Close case',A.CLOSE_CASE)
    items.push(...(packed?[close,take]:[take,close]),inspect)
  } else if(a.hand===H.OUTSIDE) {
    if(a.wrong_case && a.return_id===id)items.push(nav(g,'Match barcode','incident',code(id),null,'main'))
    else if(!a.checked&&!night)items.push(main(g,'Inspect '+name,A.INSPECT))
    if(a.checked && t.damage)items.push(main(g,repair(t),A.REPAIR,t.damage,0,t.damage>1?'Mechanical repair':'Final cleaning pass'))
    const put=main(g,'Pack '+name,A.PACK)
    const insert=main(g,'Load '+place,A.LOAD,deck)
    if(night)items.push(insert)
    else if(a.checked && !t.damage && (t.position===0 || t.format!==F.VHS))items.push(put)
    if(!t.damage && (a.checked || onShelf)){
      if(t.format===F.VHS && !night)items.push(main(g,'Load rewinder',A.LOAD,H.REWINDER))
      if(!night)items.push(insert)
    }
    if(!items.includes(put))items.push(put)
    items.push(inspect)
  } else {
    if(night && a.watched===2)items.push(main(g,'Enter the tape',A.WORLD))
    const play=main(g,a.hand===H.CONSOLE?'Start game':'Play preview',A.PLAY)
    const wind=main(g,'Rewind',A.REWIND)
    const eject=main(g,'Eject '+name,A.EJECT)
    if(t.damage)items.push(eject)
    else {
      if(a.motor||a.playing){
        if(a.playing && night && a.watched===1)items.push(wind)
        items.push(main(g,a.motor?'Stop motor':'Pause',A.PAUSE))
      } else {
        if(a.hand===H.REWINDER)items.push(t.position?wind:eject)
        else if((t.position===240&&t.format===F.VHS) || (night&&a.watched===1))items.push(wind)
        else items.push(play)
      }
      if(a.hand===H.PLAYER){
        items.push(button('Watch CRT',()=>g.watch('video'),'Full screen preview'))
        if(t.format===F.VHS && !items.includes(wind) && !a.motor && t.position)items.push(wind)
        items.push(action(g,'Back 5s',A.SCRUB,-50),action(g,'Skip 5s',A.SCRUB,50))
      }
      if(!items.includes(eject))items.push(eject)
    }
  }
  if(g.zoomed)items.splice(1,0,button('Turn over',()=>g.flip(),'Inspect the other side'))
  return items
}

export function advance(g) {
  const {a}=g.s
  const atEnd=a.mode===M.CHALLENGE && a.tonight>=10 || a.mode===M.DAILY && a.tonight>=a.quota
  if(atEnd)return main(g,'See results',A.NEXT)
  if(a.tonight>=a.quota && ![M.CHALLENGE,M.RUSH,M.SANDBOX].includes(a.mode))return main(g,'Close shift',A.END)
  return main(g,'Next customer',A.NEXT)
}
export function available(g) {
  const {s}=g,{a}=s
  if(a.phase===P.CLOSED)return [main(g,a.mode===M.MIDNIGHT?'Start next shift':'Start next Friday',A.BEGIN),nav(g,'Report','report')]
  if(a.phase===P.FINISHED)return [nav(g,'See results','report','',null,'main'),nav(g,'Change mode','modes')]
  if(a.mode===M.NIGHTMARE)return mystery(g)
  if(a.mode===M.ARCADE)return [nav(g,'Pick a game','games','Free play',null,'main'),nav(g,'High scores','scores')]
  if(a.mode===M.ASMR)return [...mediaItems(g),nextReturn(g),nav(g,'Sort shelves','shelves'),nav(g,'Collection','stock')]
  const issue=problem(g)
  const current=s.catalog[a.selected]
  const ask=nav(g,'Ask a question','ask',a.mode===M.CHALLENGE?'−15 points per hint':'Find out what they remember')
  const card=main(g,s.members[a.guest]?.active?'Scan member card':'Join & scan card',A.CARD)
  const snacks=nav(g,'Snacks','snacks',cash(s.extras)+' in basket')
  const fee=action(g,'Waive fee',A.WAIVE,0,0,cash(a.due)+' · +2 reputation')
  const lose=nav(g,'Turn away','decline','Counts as a missed sale')
  const result=[]
  if(a.phase===P.RECEIPT){
    result.push(advance(g))
    if(a.mode!==M.CHALLENGE && a.mode!==M.DAILY && a.mode!==M.RUSH && a.tonight>=a.quota)result.push(action(g,'Stay open',A.NEXT))
    result.push(a.mode===M.CHALLENGE?nav(g,'Review answer','receipt',a.score+' pts'):nav(g,'Receipt','receipt',cash(a.last_total)))
    return result
  }
  if(issue)result.push(issue)
  if(a.phase===P.RETURN || current && !a.scanned && (a.hand!==H.CLOSED || s.stock[a.selected].status!==S.SHELF)){
    if(a.phase===P.RETURN && !current)result.push(main(g,'Take return',A.PICK,a.return_id))
    else result.push(...mediaItems(g))
    if(a.due>0)result.push(fee)
    return result
  }
  if(a.guest===0 && a.mode!==M.CHALLENGE){
    if(!a.verified)result.push(main(g,'Check photo ID',A.VERIFY))
    if(a.verified&&s.rated)return [...result,main(g,'Refuse rental',A.DENY,0,0,'Restricted to ages 17 and up')]
  }
  if(a.phase===P.APPROVED){
    if(!a.card)result.push(card)
    const sku=a.snacks
    if(!(a.basket&(1<<sku)) && a[quantity[sku]]>0)result.push(action(g,'Add '+products[sku],A.SELL,sku,0,'Requested extra','snack'))
    if(a.card)result.push(main(g,'Charge '+cash(s.total),A.CHARGE,0,0,'Open the cash drawer'))
    if(a.due>0)result.push(fee)
    result.push(snacks,nav(g,'Review bill','bill'),lose)
    return result
  }
  if(a.target<0)return [...result,nav(g,'Find stock','orders'),nav(g,'Sort shelves','shelves'),lose]
  if(current){
    const list=mediaItems(g)
    return [...result,list[0],list.find(b=>b.label==='Put down'),ask,...list.slice(1).filter(b=>b.label!=='Put down')].filter(Boolean)
  }
  result.push(...g.choices.map(m=>pick(g,m)),ask)
  if(a.mode!==M.CHALLENGE && !a.card)result.push(card)
  if(a.mode!==M.CHALLENGE)result.push(snacks,lose)
  return result
}
export function nextReturn(g){
  const {s}=g
  const id=s.stock.findIndex((t,i)=>t.status===S.BIN && i!==s.a.selected)
  if(id<0)return nav(g,'Browse shelves','stock')
  return action(g,'Take next return',A.PICK,id,0,s.catalog[id].title,'main','guide')
}
export function mystery(g){
  const {s}=g,{a}=s
  if(a.spooky===3)return [main(g,'Erase the tape',A.RECORD,1,0,'Let them go home'),action(g,'Record over it',A.RECORD,2,0,'Keep the store open forever')]
  const t=cursed[a.spooky]
  if(a.realm)return t.choices.map((label,i)=>action(g,label,A.WORLD,i))
  const list=[]
  if(a.special<0 && a.selected<0)list.push(main(g,'Search '+t.source.toLowerCase(),A.FIND,a.spooky))
  else if(a.special>=0 && a.selected<0)list.push(main(g,'Retrieve tape',A.PICK,a.special))
  else list.push(...mediaItems(g))
  list.push(nav(g,'Case file','journal','Tape '+(a.spooky+1)+' of 3'),button('Security feed',()=>g.watch('camera')))
  return list
}

export function desk(g) {
  const {a,catalog}=g.s
  const [title,body]=dialogue(g.s)
  const list=available(g)
  if(alertFor(g.s))list.push(nav(g,'Incident','incident',alertFor(g.s)[0]))
  if(a.selected>=0 && !a.scanned && a.phase!==P.FINISHED)list.push(nav(g,'Workbench','case',catalog[a.selected].title))
  if(g.host.xr)list.push(nav(g,'Manager','manager'),nav(g,'Move around','travel'),nav(g,'Options','menu'))
  return page(title,body,list,a.mode===M.CHALLENGE?'RECOMMENDATION CHALLENGE':a.phase===P.RETURN?'RETURN • '+(catalog[a.return_id]?.title||''):'AT THE COUNTER')
}
export function ask(g) {
  const {a,catalog}=g.s,m=catalog[a.target]
  const hints=answers(m)
  const list=questions.map((label,i)=>{
    const done=a.hints & (1<<i)
    return button(label,()=>{
      if(!done)g.act(A.ASK,i)
      g.answer=i
      g.refresh()
    },done?'Asked • hear it again':a.mode===M.CHALLENGE?'−15 pts':'Ask for this clue',done?'sub':'')
  })
  list.push(button('Choose a title',()=>g.goto('guide'),'Back to the cases','main'))
  return page(people[a.guest]?.name??'Customer',g.answer>=0?hints[g.answer]:dialogue(g.s)[1],list,'A LITTLE MORE TO GO ON')
}
export function filing(g,id){
  const {s}=g,m=s.catalog[id],correct=s.titles[id]
  const left=s.catalog.filter(t=>t.genre===m.genre && t.year<=s.a.year && s.titles[t.id].rank<correct.rank).sort((x,y)=>s.titles[y.id].rank-s.titles[x.id].rank)[0]
  const right=s.catalog.filter(t=>t.genre===m.genre && t.year<=s.a.year && s.titles[t.id].rank>correct.rank).sort((x,y)=>s.titles[x.id].rank-s.titles[y.id].rank)[0]
  const results=[button(m.genre+' • '+m.title[0].toUpperCase(),()=>g.file(id),'After '+(left?.title||'the divider')+' · Before '+(right?.title||'the end'))]
  const others=[(correct.genre+1)%s.genres.length,correct.genre]
  for(let i=0;i<2;i++) {
    const index=others[i]
    const falseSlot=s.catalog.find(t=>s.titles[t.id].genre===index&&t.title[0]!==m.title[0]&&t.year<=s.a.year)
    if(falseSlot)results.push(button(s.genres[index]+' • '+falseSlot.title[0].toUpperCase(),
      ()=>g.act(A.SHELVE,index,s.titles[falseSlot.id].rank),'Near '+falseSlot.title))
  }
  results.push(...results.splice(0,(id+s.a.sorted+1)%results.length))
  return page(m.title,'Choose the right genre and alphabetical slot. This jacket belongs in '+m.genre+'.',results,'SHELVING • '+code(id))
}
