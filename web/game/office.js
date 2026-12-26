import { giftAt, Action as A, Note as N, Phase as P, Status as S, Mode as M, Hand as H, Media as F, Upgrade as U, Incident as E, forSale, wholesale, upgradePrices, upgradeYears } from '../../content/contract.js'
import { era } from '../../content/campaigns.js'
import { products, quantity, people } from '../../content/people.js'
import { stories } from '../../content/stories.js'
import { cash,code,meta,handling,format,condition,incidents,daily } from './dialogue.js'
import { button,nav,action,main,page,mediaItems } from './commands.js'
const upgrades=[
  ['Loyalty club','Every fifth rental is free. More members bring in business.'],
  ['New neon','Extra foot traffic and three new décor themes.'],
  ['Turbo rewinder','Double motor speed and a safety catch for rare tapes.'],
  ['Hire a clerk','Staff the back counter for extra rentals. Wages cost $9.75 per shift.'],
  ['More floor space','Remove the 48-title limit. Open a members’ corner for $5.50 per night.'],
  ['East branch','Open a second storefront for $13.50 in additional nightly rent. Requires more floor space.'],
  ['DVD player','Order discs or trade VHS editions in for DVDs.'],
  ['Mail service','Rent by post for $3.50 per night. Especially useful after 2002.'],
  ['Retro boutique','Sell shirts and figures. Early films and rare copies draw more business.'],
  ['Console rentals','Boost cartridge demand and host tournaments.'],
  ['Search kiosk','Add self-service lookups for the Friday crowd.'],
  ['Theft insurance','Recover stolen rentals for a $2.25 deductible.']
]
const dealers=[
  ['Side B Distribution','“We need floor space by five. Can you take it today?”','Collect today'],
  ['Sunspot Video','“Our accountant hates waiting thirty days.”','Pay up front'],
  ['Plum Pictures','“Nobody knows our label. We need some window space.”','Offer a poster spot']
]
const events=[
  ['Movie premiere','Requires a promotional display.'],
  ['Gaming tournament','Requires console rentals. Play a game for extra attendees.'],
  ['Collector fair','Requires the boutique. Bring the whole neighborhood out.']
]
const names=['Original blue','Midnight plum','Holiday red','Sea foam','Autumn']
const count=(n,word)=>n+' '+word+(n===1?'':'s')
const record=m=>count(m.visits,'visit')+' · '+count(m.points,'stamp')+' · '+cash(m.debt)+' due'
const copy=(g,id)=>button(g.s.catalog[id].title,()=>g.show('title',id),
  format[g.s.stock[id].format]+' · '+condition[g.s.stock[id].status]+(g.s.catalog[id].rare?' · Rare':'')+' · '+g.s.catalog[id].year,'',id)

function search(g,forSaleOnly,filter) {
  const {s}=g,{a,stock,catalog}=s
  const title=forSaleOnly?'Distributor list':'Your collection'
  const selling=id=>[S.ABSENT,S.STOLEN].includes(stock[id].status)
  const all=catalog.filter(m=>m.year<=a.year && selling(m.id)===forSaleOnly)
  if(!filter){
    const labels=['All titles','New releases','Rare editions','Cartridges','Movies','DVD upgrades']
    const buttons=labels.map((l,i)=>nav(g,l,forSaleOnly?'orders':'stock','',{section:i}))
    buttons.splice(2,0,nav(g,'By genre','departments','Choose an aisle',forSaleOnly))
    if(!forSaleOnly)buttons.push(nav(g,'Return bin','shelves'),nav(g,'Loan records','loans'))
    if(forSaleOnly && a.qid>=0)buttons.unshift(nav(g,'Current quote','deal',s.catalog[a.qid].title,a.qid))
    return page(title,all.length+' titles • '+a.year+' catalog • '+(s.free?'Unlimited budget':cash(a.cash))+
      (forSaleOnly?' · Select a jacket, then ask for a price.':' · Select a jacket to inspect, display or upgrade it.'),buttons,'BK/R • INVENTORY')
  }
  const {section,genre}=filter
  const list=all.filter(m=>{
    if(genre)return m.genre===genre
    if(section===1)return m.year>=a.year-2
    if(section===2)return m.rare
    if(section===3)return m.kind==='game'
    if(section===4)return m.kind==='movie'
    if(section===5)return m.kind==='movie' && (forSaleOnly||stock[m.id].format===F.VHS) && s.has(U.DVD)
    return true
  })
  list.sort((a,b)=>(section===1?b.year-a.year:0)||s.titles[a.id].rank-s.titles[b.id].rank)
  const cards=list.map(m=>forSaleOnly?button(m.title,()=>g.show('title',m.id),
    m.genre+' · '+m.year+' · '+m.rating+(m.rare?' · Rare':''),'',m.id):copy(g,m.id))
  if(section===5 && !s.has(U.DVD))cards.push(nav(g,'DVD equipment','upgrade','Open the DVD department',U.DVD))
  if(!cards.length)cards.push(button('Other sections',()=>g.back(),'Try another era or category.'))
  return {...page(genre||title,list.length+' titles • '+a.year+' • '+(s.free?'Unlimited funds':cash(a.cash)),cards,forSaleOnly?'DISTRIBUTOR • ORDERS':'INVENTORY • ON FILE'),searchable:true}
}
function titleCard(g,id){
  const {s}=g,{a}=s,t=s.stock[id],m=s.catalog[id]
  if(!m)return office(g,'manager')
  const selling=[S.ABSENT,S.STOLEN].includes(t.status)
  const quote=f=>button('Quote for '+format[f],()=>{if(g.act(A.QUOTE,id,f))g.show('deal',id)},
    (f===F.DVD&&t.status===S.SHELF?'Trade this copy in':'Ask the distributor'),'main')
  const list=[]
  if(selling)list.push(quote(s.titles[id].kind))
  else if(t.status===S.SHELF||t.status===S.BIN||t.status===S.MISPLACED){
    if(a.selected===id)list.push(nav(g,'On the counter','case',handling(s),id,'main'))
    else list.push(button('Take case',()=>g.choose(id,true),code(id)+' · '+condition[t.status],'main'))
    if(t.status===S.SHELF)list.push(nav(g,'Create a display','display',m.genre,id))
  }
  if([S.RENTED,S.MISSING,S.STOLEN].includes(t.status))list.push(button('Track copy',()=>g.recover(id),condition[t.status]))
  if(a.phase!==P.CLOSED && s.has(U.DVD) && m.kind==='movie' && (selling || t.status===S.SHELF && t.format===F.VHS && a.selected!==id))list.push(quote(F.DVD))
  list.push(button('Watch trailer',()=>g.watch('demo',id),'24 seconds · Store reel'))
  if(m.kind==='game')list.push(nav(g,'Arcade cabinet','games','Try a mini game'))
  return {...page(m.title,m.description+' '+m.cast.join(' • ')+'.',list,meta(m)+(m.rare?' • RARE':'')+' • '+m.popularity+'%'),jacket:id}
}
function negotiate(g) {
  const {s}=g,{a}=s,id=a.qid,partner=dealers[a.deal],m=s.catalog[id]
  if(!m)return search(g,true)
  const buttons=[button('Buy for '+cash(a.qprice),()=>{
    if(g.act(A.BUY,id,a.qformat))g.goto('title',id)
  },'Balance '+(s.free?'unlimited':cash(a.cash)),'main')]
  if(!a.haggled)dealers.forEach((info,i)=>buttons.push(action(g,info[2],A.HAGGLE,i,0,'Negotiate • one try')))
  buttons.push(nav(g,'Other releases','orders'))
  return page(partner[0],m.title+' · '+format[a.qformat]+' · '+cash(a.qprice)+'\n'+(a.haggled?'“Final offer. Take it or leave it.”':partner[1]+' A good offer saves 27%. A bad one adds 10%.'),buttons,'WHOLESALE • '+a.year)
}
function incident(g){
  const {s}=g,{a}=s
  const [title,desc]=incidents[a.incident]
  const list=[]
  const resolve=(label,x=1,detail='')=>list.push(action(g,label,A.RESOLVE,x,0,detail,'main','guide'))
  if(a.resolved||a.incident===E.QUIET)return page(title,a.resolved?'All sorted for tonight.':desc,[nav(g,'Back to counter','guide')])
  switch(a.incident) {
    case E.PREMIERE:
      if(a.promo>=0)resolve('Open second line',1,'$15 · '+s.catalog[a.promo].title)
      else list.push(nav(g,'Choose a promotion','stock'))
      resolve('Turn away overflow',0,'No additional cost')
      break
    case E.SWITCH: {
      if(!a.wrong_case){list.push(nav(g,'Wait for the return','guide'));break}
      const id=a.return_id
      const scramble=[id,(id+4)%s.catalog.length,(id+11)%s.catalog.length]
      scramble.push(...scramble.splice(0,(a.day+1)%3))
      for(const x of scramble)resolve(code(x),x,s.catalog[x].title)
      return page(title,'The ledger says '+s.catalog[id].title+'. Match the barcode to get the right tape back.',list,'BARCODE MISMATCH')
    }
    case E.TORN:
      list.push(nav(g,'Find stray cases','shelves'))
      resolve('Check display')
      break
    case E.JAM:
      if(s.has(U.DECK))resolve('Fit safety catch')
      else list.push(nav(g,'Upgrade deck','upgrade','',U.DECK),nav(g,'Risk a repair','shelves'))
      break
    case E.CRASH:list.push(action(g,'Redial and reboot',A.CONNECT,0,0,'','main','guide'));break
    case E.COINS:
      if(!a.due)list.push(nav(g,'Wait for Walter','guide'))
      else {
        const n=Math.floor(a.due/25)
        const pennies=a.due%25
        const choices=[a.due+25,a.due,Math.max(1,a.due-15)]
        choices.push(...choices.splice(0,a.day%3))
        for(const x of choices)resolve(cash(x),x)
        list.push(action(g,'Waive fee',A.WAIVE,0,0,'+2 reputation','','guide'))
        return page(title,'Walter tips out '+n+' quarters and '+pennies+' pennies. How much did he pay?',list,'COUNT THE CHANGE')
      }
      break
    case E.BOYCOTT:resolve('Keep the display',1,'Earn $8.50 · −2 reputation');resolve('Take it down',0,'+3 reputation');break
    case E.FIND:
      if(a.special>=0)list.push(copy(g,a.special))
      resolve('Log the find')
      break
    case E.BLACKOUT:list.push(action(g,'Reset breaker',A.POWER,0,0,'','main','guide'));break
    case E.PANIC:list.push(nav(g,'Pick a promotion','stock'));if(a.promo>=0)resolve('Open the doors',1,s.catalog[a.promo].title);break
  }
  return page(title,desc,list,'STORE BULLETIN')
}

export function office(g,id,arg) {
  const {s}=g,{a,stock,catalog}=s
  const owned=stock.filter(t=>t.status>0&&t.status<S.MISSING).length
  const total=s.free?'Unlimited funds':cash(a.cash)
  const debt=a.due?' • Late fee '+cash(a.due):''
  switch(id){
    case 'stock':case 'orders':return search(g,id==='orders',arg)
    case 'departments':return page('Browse by genre','Titles are filed alphabetically within each genre.',s.genres.map(genre=>nav(g,genre,arg?'orders':'stock','',{genre})),'CATALOG')
    case 'title':return titleCard(g,arg)
    case 'deal':return negotiate(g)
    case 'incident':return incident(g)
    case 'case':return a.selected<0?page('Empty counter','Take a case from stock or the return bin.',[nav(g,'Collection','stock'),nav(g,'Return bin','shelves')]):
      page(catalog[a.selected].title,handling(s),mediaItems(g),'WORKBENCH • '+code(a.selected))
    case 'manager': {
      const [title,desc]=era(a.year)
      const list=[
        nav(g,'Collection','stock',owned+' copies · '+a.trophy+' rare'),
        nav(g,'Order stock','orders','New releases and games'),
        nav(g,'Upgrades','upgrades','Equipment, hiring and expansion'),
        nav(g,'Pricing & fees','prices',cash(a.price)+' per rental • '+cash(a.late)+' late'),
        nav(g,'Returns & sorting','shelves','Check the bin and stray cases'),
        nav(g,'Review shift','report',cash(a.earnings)+' gross · '+a.rep+' reputation'),
        nav(g,'Loan ledger','loans','Overdue, missing or stolen'),
        nav(g,'Memberships','members','Cardholder records'),
        nav(g,'Stockroom','supply','Snacks and merchandise'),
        nav(g,'Book an event','events',events[a.event-1]?.[0]??'Premieres, tournaments and fairs'),
        nav(g,'Décor','decor',names[a.theme]),
        nav(g,'Equipment','machines','Phone, security and other devices'),
        nav(g,'Close shift','closing',a.tonight+' of '+a.quota+' served or declined')
      ]
      if(a.incident&&!a.resolved && a.mode!==M.NIGHTMARE)list.unshift(nav(g,incidents[a.incident][0],'incident','Needs attention',null,'warn'))
      if(s.has(U.BRANCH))list.push(action(g,a.location?'Visit original store':'Visit east branch',A.STORE_VISIT,0,0,'Shared inventory and finances'))
      return page(title,desc,list,'MANAGER • '+total+' • '+a.year)
    }
    case 'upgrades':
      return page('Upgrades','Tap a project for details. Costs are paid from the till.',upgrades.map(([name],i)=>
        nav(g,name,'upgrade',s.has(i)?'Installed':cash(upgradePrices[i])+' · '+(a.year<upgradeYears[i]?'Opens '+upgradeYears[i]:'Available'),i,s.has(i)?'sub':'')),'STORE FUND • '+total)
    case 'upgrade':
      return page(upgrades[arg][0],upgrades[arg][1],s.has(arg)?[nav(g,'Installed','upgrades')]:a.year<upgradeYears[arg]?[nav(g,'Available in '+upgradeYears[arg],'upgrades')]:
        [main(g,'Buy for '+cash(upgradePrices[arg]),A.INVEST,arg),arg===U.BRANCH&&!s.has(U.EXPAND)&&nav(g,'Expand first','upgrade','',U.EXPAND)],'IMPROVEMENTS • '+total)
    case 'prices':return page('Rates','Base '+cash(a.price)+' • Late '+cash(a.late)+' per day. Games add $1.25, discs $0.75 and rare titles $1. Customers walk away if the price is too high.',[
      action(g,'Rent −25¢',A.PRICE,Math.max(75,a.price-25)),action(g,'Rent +25¢',A.PRICE,Math.min(995,a.price+25)),
      action(g,'Late −25¢',A.LATE,Math.max(0,a.late-25)),action(g,'Late +25¢',A.LATE,Math.min(500,a.late+25)),
      action(g,'Reset rental',A.PRICE,299),action(g,'No late fees',A.LATE,0)
    ],'PRICING • '+total)
    case 'loans': {
      const entries=stock.flatMap((t,i)=>{
        if(![S.RENTED,S.MISSING,S.STOLEN].includes(t.status))return []
        return [button(catalog[i].title,()=>g.recover(i),condition[t.status]+' · '+(people[t.borrower]?.name||'Unknown')+' · Due shift '+t.due,'',i)]
      })
      return page('Loan ledger',entries.length?'Select an overdue or missing copy to trace it. Theft claims require insurance and a $2.25 deductible.':'All copies accounted for.',entries.length?entries:[nav(g,'Your collection','stock')],'MEMBERS • '+a.tracker+' RECOVERED')
    }
    case 'members':
      return page('Membership file','Scan a card at checkout to enroll someone. With the loyalty club, four stamps earn a free rental.',people.map((p,i)=>{
        const m=s.members[i]
        return nav(g,p.name,'member',m.active||m.debt||m.visits?record(m):'Waiting to enroll',i)
      }),'REGULARS')
    case 'member': {
      const m=s.members[arg],active=arg===a.guest&&a.phase<P.RECEIPT&&a.mode!==M.CHALLENGE
      const gift=m.visits>=giftAt?'On your shelf: '+stories[arg].gift:count(giftAt-m.visits,'more visit')+' until a keepsake'
      return page(people[arg].name,'Age '+people[arg].age+' · '+record(m)+'. '+(catalog[m.liked]?'Last rental: '+catalog[m.liked].title+'.':'No rentals yet.')+
        (m.visits?'\nLast heard: '+stories[arg].word[Math.min(m.visits,6)-1]:'')+'\n'+gift+'.',
        [active&&a.phase!==P.RETURN&&!a.card&&main(g,'Scan member card',A.CARD),active&&a.due>0&&action(g,'Waive fee',A.WAIVE),nav(g,'Member list','members')],'NO. '+(10934+arg))
    }
    case 'shelves': {
      const entries=stock.flatMap((t,i)=>[S.BIN,S.MISPLACED].includes(t.status)?[button(catalog[i].title,
        ()=>g.choose(i,true),condition[t.status]+' • '+catalog[i].genre,'',i)]:[])
      return page('Returns & sorting',entries.length?entries.length+' waiting. Inspect the returns, rewind VHS and file each case by genre and title.':'All caught up. Every case is in its place.',entries.length?entries:[nav(g,'Browse shelves','stock')],'SHELVED TODAY • '+a.sorted)
    }
    case 'display':
      return page(catalog[arg].title,catalog[arg].staff,[
        action(g,'Promo stand',A.DISPLAY,arg,0,'75¢ off per rental','main'),
        action(g,'Staff picks',A.DISPLAY,arg,1,'Personal recommendation'),
        nav(g,'Host a premiere','events'),nav(g,'Change décor','decor')
      ],'DISPLAY • '+(catalog[a.promo]?.title??'NO PROMOTION'))
    case 'decor':return page('Change décor','Your current palette is '+names[a.theme]+'. New neon unlocks seasonal decorations.',
      [...names.map((name,i)=>action(g,name,A.DECORATE,i,0,i>1&&!s.has(U.NEON)?'Requires neon':i===a.theme?'Current colors':'')),nav(g,'New neon','upgrade','',U.NEON)],'STORE DESIGN')
    case 'events':return page('Tonight’s event',a.event?'Booked • '+events[a.event-1][0]:'Choose one event. Cover charges are counted at closing. Rentals cost an extra 50¢ tonight.',[
      ...events.map(([name,detail],i)=>action(g,name+' · '+cash(1050+i*150),A.HOST,i+1,0,detail)),
      nav(g,'Select a film','stock'),nav(g,'Play a round','games'),nav(g,'Upgrades','upgrades')
    ],'COMMUNITY • '+total)
    case 'snacks':case 'supply': {
      const supply=id==='supply'
      const items=products.map((p,i)=>button((a.basket&(1<<i)&&!supply?'✓ ':'')+p,
        ()=>g.act(supply?A.RESUPPLY:A.SELL,i,supply?5:0),
        a[quantity[i]]+' left · '+(supply?'Buy 5 for '+cash(wholesale[i]*5):cash(forSale[i]))+(i>2&&!s.has(U.BOUTIQUE)?' · Boutique':'')))
      items.push(action(g,'Make popcorn',A.POP,0,0,'5 tubs for $1.25'))
      if(!supply)items.push(nav(g,'Order more','supply'),nav(g,'See bill','bill'))
      else if(!s.has(U.BOUTIQUE))items.push(nav(g,'Unlock boutique','upgrade','',U.BOUTIQUE))
      return page(supply?'Stockroom':'Concessions',supply?'Restock in packs of five. Maximum 50 units per item.':(people[a.guest]?.name??'Guest')+' asked for '+products[a.snacks]+'. Select an item again to remove it.',items,supply?total:'EXTRAS • '+cash(s.extras))
    }
    case 'bill':return page('Amount due • '+cash(s.balance), (catalog[a.selected]?.title??'No case selected')+' · '+cash(a.scanned?s.rental:0)+' • Extras '+cash(s.extras)+debt,[
      !a.scanned&&main(g,'Scan rental',A.SCAN),!a.card&&main(g,'Scan card',A.CARD),a.card&&a.scanned&&main(g,'Charge '+cash(s.total),A.CHARGE),
      a.due>0&&action(g,'Waive late fee',A.WAIVE),nav(g,'Add snacks','snacks'),nav(g,'Back to counter','guide')
    ],'REGISTER • '+(a.card?'MEMBER VERIFIED':'CARD REQUIRED'))
    default:return null
  }
}
