import { Spot as Z, Status as S, Phase as P, Mode as M, Media as F, Hand as H, Action as A, Upgrade as U } from '../../content/contract.js'
import { products } from '../../content/people.js'
import { cursed } from '../../content/nightmare.js'
import { cash,format,short,meta } from './dialogue.js'
import { keepsake } from './clerk.js'

const labels={
  [Z.CUSTOMER]:'Talk to customer',[Z.RETURN]:'Return bin',[Z.SCANNER]:'Scan barcode',
  [Z.REGISTER]:'Cash register',[Z.CARD]:'Membership card',[Z.DECK]:'VHS rewinder',
  [Z.VCR]:'VCR',[Z.TV]:'Watch CRT',[Z.PC]:'Manager’s PC',[Z.PHONE]:'Telephone',
  [Z.MODEM]:'Dial-up modem',[Z.SECURITY]:'Security camera',[Z.KIT]:'Repair kit',
  [Z.CANDY]:products[0],[Z.SODA]:products[1],[Z.POPCORN]:'Make popcorn',
  [Z.GUM]:'Gumball • 25¢',[Z.ARCADE]:'Arcade cabinet',[Z.CONSOLE]:'Game console',
  [Z.DVD]:'DVD player',[Z.CD]:'Sample CD player',[Z.MERCH]:'Merchandise',
  [Z.DISPLAY]:'Change display',[Z.EJECT]:'Eject',[Z.PLAY]:'Play / pause',
  [Z.REWIND]:'Rewind',[Z.DRAWER]:'Cash drawer',[Z.RECEIPT]:'Tear receipt',
  [Z.POWER]:'Circuit breaker',[Z.AISLE]:'Browse this section',[Z.STAIR]:'Screening room',
  [Z.EXIT]:'Close for the night',[Z.TAPE]:'Inspect media',[Z.BOX]:'Open case'
}
// The words at the cursor and the click must agree, even as the second scan comes due.
function counter(s,spot){
  const {a}=s
  const till=spot===Z.REGISTER||spot===Z.DRAWER
  if(a.phase===P.RECEIPT)return till?['Next customer',A.NEXT]:['View receipt','receipt']
  if(a.phase===P.RETURN||a.selected>=0&&(a.hand!==H.CLOSED||s.stock[a.selected].status!==S.SHELF)){
    if(spot===Z.SCANNER&&a.wrong_case&&a.hand===H.OUTSIDE)return ['Match barcode','incident']
    return ['Finish servicing case','guide']
  }
  if(a.guest<0||a.mode===M.NIGHTMARE)return ['At the counter','guide']
  if(a.mode===M.CHALLENGE)return spot===Z.SCANNER&&a.selected>=0?['Scan '+s.catalog[a.selected].title,A.SCAN]:['Choose a title','guide']
  if(a.verified&&s.rated)return ['Check age restriction','guide']
  if(till){
    if(a.scanned&&a.card)return ['Collect '+cash(s.total),A.CHARGE]
    return [a.scanned?'Review bill · Card required':'Review bill','bill']
  }
  if(spot===Z.SCANNER&&a.selected>=0&&!a.scanned)return ['Scan '+s.catalog[a.selected].title,A.SCAN]
  if(a.guest===0&&!a.verified)return ['Check photo ID',A.VERIFY]
  if(a.card)return [a.scanned?'Review bill':'Card scanned · Pick a case',a.scanned?'bill':'guide']
  return [s.members[a.guest].active?'Scan member card':'Join & scan card',A.CARD]
}
const atTill=spot=>spot===Z.SCANNER||spot===Z.REGISTER||spot===Z.DRAWER||spot===Z.CARD
export const tag=(g,spot,arg)=>{
  const {s}=g,{a}=s,m=s.catalog[arg]
  if(a.realm)return spot===Z.CLUE?cursed[a.spooky].choices[arg]:''
  if(spot===Z.CASE||spot===Z.SHELF||spot===Z.SHELF_SLOT){
    if(!m)return ''
    return m.title+' · '+(spot===Z.SHELF_SLOT?'Shelf slot':s.stock[arg].status===S.ABSENT?'Order':m.genre+' · '+m.rating)
  }
  if(spot===Z.TAPE && a.hand===H.OPEN)return 'Lift out '+format[s.stock[a.selected].format]
  if(spot===Z.BOX && a.scanned)return 'Review bill'
  if(spot===Z.BOX && a.hand!==H.CLOSED)return a.hand===H.OPEN?'Close case':'Return to case'
  if(spot===Z.CUSTOMER && a.phase===P.RECEIPT)return 'Next customer'
  if(atTill(spot)&&!g.tour)return a.phase>=P.CLOSED?'Shift report':counter(s,spot)[0]
  if(arg===Z.CONSOLE&&(spot===Z.PLAY||spot===Z.EJECT))return spot===Z.PLAY?'Start game':'Eject cartridge'
  if(spot===Z.KEEPSAKE){const {text,sub}=keepsake(s,arg);return text+' · '+sub}
  if(spot===Z.DISPLAY)return arg?'Staff picks':'Promo stand'
  return labels[spot]??''
}

const decks={[Z.DECK]:'deck',[Z.VCR]:'vcr',[Z.DVD]:'dvd',[Z.CONSOLE]:'console'}
const loaded=s=>s.a.hand===H.REWINDER?Z.DECK:s.a.hand===H.CONSOLE?Z.CONSOLE:
  s.a.hand===H.PLAYER?(s.stock[s.a.selected].format===F.DVD?Z.DVD:Z.VCR):null
const aisle=['','Action','Horror','Comedy','Family','Sci-Fi','Drama','','']
export function physical(g,spot,arg,edge) {
  const {s}=g,{a}=s,t=s.stock[a.selected]
  const act=(op,x,y)=>g.act(op,x,y)
  const view=id=>g.goto(id)
  if(g.tour){if(spot===Z.SHELF||spot===Z.CASE)g.watch('demo',arg);return}
  if(a.phase>=P.CLOSED){view('report');return}
  if(a.realm){if(spot===Z.CLUE)act(A.WORLD,arg);return}
  if(a.mode===M.NIGHTMARE && a.special<0 && a.selected<0 && a.spooky<3) {
    const sources=[[Z.RETURN],[Z.SHELF,Z.AISLE,Z.DISPLAY],[Z.ARCADE]]
    if(sources[a.spooky].includes(spot)){act(A.FIND,a.spooky);return}
  }
  if(edge===5) {
    if(spot===Z.CASE || spot===Z.SHELF){
      if(a.mode===M.CHALLENGE)g.choose(arg)
      else if(a.hand===H.CLOSED)act(A.PICK,arg)
    } else if(spot===Z.TAPE && a.hand===H.OPEN)act(A.REMOVE)
    else g.mix.play('pickup')
    return
  }
  if(edge===2 || edge===3){
    if(edge===2&&spot===Z.SCANNER)act(A.SCAN)
    else if(edge===2&&spot===Z.DISPLAY)act(A.DISPLAY,a.selected,arg)
    else if(edge===2&&spot===Z.SHELF_SLOT&&arg===a.selected)g.file(arg)
    else if(edge===2&&spot===Z.SHELF_SLOT&&t)act(A.SHELVE,s.titles[arg].genre,s.titles[arg].rank)
    else if(edge===3 && (spot===Z.BOX||spot===Z.CASE))act(A.PACK)
    else if(edge===3 && spot===Z.KIT)act(a.checked?A.REPAIR:A.INSPECT,t?.damage??0)
    else if(edge===3 && (decks[spot]||[Z.REWIND,Z.PLAY,Z.EJECT].includes(spot)))g.load(decks[spot]??decks[arg]??'deck')
    else g.mix.play('putdown',.65)
    return
  }
  if(edge!==1)return
  if(atTill(spot)){
    const [,op]=counter(s,spot)
    if(op==='guide')g.show(op)
    else if(typeof op==='string')view(op)
    else act(op)
    return
  }
  switch(spot) {
    case Z.CUSTOMER:
      if(a.mode===M.NIGHTMARE)view('journal')
      else if(a.phase===P.RECEIPT)act(A.NEXT)
      else if(a.phase===P.REQUEST && a.target>=0)view('ask')
      else view('guide')
      break
    case Z.CASE:g.choose(arg);break
    case Z.SHELF:
      if(s.stock[arg].status===S.SHELF)g.choose(arg,true)
      else g.goto('title',arg)
      break
    case Z.SHELF_SLOT:
      if(a.selected===arg)g.file(arg)
      else g.goto('title',arg)
      break
    case Z.AISLE:g.goto('stock',arg===7?{section:1}:arg===8?{section:3}:{genre:aisle[arg]});break
    case Z.BOX:
      if(a.scanned)view('bill')
      else act(a.hand===H.OPEN?A.CLOSE_CASE:a.hand===H.OUTSIDE?A.PACK:A.OPEN_CASE)
      break
    case Z.TAPE:act(a.hand===H.OPEN?A.REMOVE:A.INSPECT);break
    case Z.RECEIPT:if(a.phase===P.RECEIPT)act(A.NEXT);else view('receipt');break
    case Z.RETURN:view('shelves');break
    case Z.KIT:if(t&&a.hand===H.OUTSIDE)act(a.checked?A.REPAIR:A.INSPECT,t.damage);else view('case');break
    case Z.TV:g.watch('video');break
    case Z.PC:view('manager');break
    case Z.KEEPSAKE:g.goto('member',arg);break
    case Z.PHONE:if(act(A.PHONE))view('phone');break
    case Z.MODEM:act(A.CONNECT);break
    case Z.SECURITY:g.watch('camera');break
    case Z.CD:view('cd');break
    case Z.CANDY:case Z.SODA:act(A.SELL,spot===Z.CANDY?0:1);break
    case Z.POPCORN:act(A.POP);break
    case Z.GUM:act(A.GUM);break
    case Z.MERCH:view('supply');break
    case Z.ARCADE:g.goto('cartridge',arg);break
    case Z.POWER:act(A.POWER);break
    case Z.EXIT:view([M.ASMR,M.ARCADE,M.NIGHTMARE].includes(a.mode)?'menu':'closing');break
    case Z.STAIR:if(s.has(U.EXPAND))view('games');else g.goto('upgrade',U.EXPAND);break
    case Z.DISPLAY:
      if(a.selected>=0)act(A.DISPLAY,a.selected,arg)
      else {const id=arg?a.staffpick:a.promo;if(id>=0)g.goto('title',id);else view('stock')}
      break
    case Z.DECK:case Z.DVD:case Z.VCR:case Z.CONSOLE:
      if(a.hand===H.OUTSIDE)g.load(decks[spot])
      else if(a.hand===H.REWINDER&&spot===Z.DECK)act(a.motor?A.PAUSE:t.position?A.REWIND:A.EJECT)
      else if(loaded(s)===spot)act(a.playing?A.PAUSE:A.PLAY)
      else view(decks[spot])
      break
    case Z.REWIND:case Z.PLAY:case Z.EJECT:{
      const deck=decks[arg]??'deck'
      if(a.hand===H.OUTSIDE)g.load(deck)
      else if(loaded(s)!==(arg||Z.DECK))view(deck)
      else if(spot===Z.REWIND)act(a.motor?A.PAUSE:A.REWIND)
      else if(spot===Z.PLAY)act(a.playing?A.PAUSE:A.PLAY)
      else act(A.EJECT)
      break
    }
  }
}
