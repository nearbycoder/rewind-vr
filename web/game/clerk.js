// Headset play. Blood watches the clerk's hands and reports what they did. Every report ends in the same
// rule the flat game uses. The other half of this file is what a clerk would know at a glance:
// the notepad by the till, what the customer is saying, and a few words above the working hand.
import { giftAt, Deed as D, Key as K, Item as I, Cue as C, Action as A, Note as N, Phase as P, Mode as M, Hand as H, Media as F, Status as S, Spot as Z, Incident as E } from '../../content/contract.js'
import { people,products,questions,pitch } from '../../content/people.js'
import { cursed } from '../../content/nightmare.js'
import { cash,clock,request,approval,outcome,dialogue,alertFor,gossip,clueNumber } from './dialogue.js'
import { stories } from '../../content/stories.js'
import { learned,SALE,RETURN,DOOR,WALK } from './lessons.js'
import { warnings } from './feedback.js'

const sounds={[C.PICKUP]:'pickup',[C.PUTDOWN]:'putdown',[C.CLICK]:'button',[C.TEAR]:'tear',[C.CARD]:'card',
  [C.COINS]:'drawer',[C.BELL]:'coin',[C.RUB]:'click',[C.SNAP]:'insert'}
const slots={[Z.DECK]:'deck',[Z.VCR]:'vcr',[Z.DVD]:'dvd',[Z.CONSOLE]:'console'}
const album=['rain','thunder','modem','popcorn']
const mediaName=t=>['tape','cartridge','disc'][t.format]
const ready=t=>!t.damage&&(t.format!==F.VHS||!t.position)
const full=a=>a.tonight>=a.quota&&![M.CHALLENGE,M.RUSH,M.SANDBOX,M.DAILY].includes(a.mode)
const rental=({a,stock})=>a.last_grade>0&&stock[a.last_title]?.status===S.RENTED&&stock[a.last_title].borrower===a.last_guest
const given=g=>g.gone===g.s.a.served+g.s.a.missed||Boolean(g.after)

// Some customers bring their guesses to the counter. Others send the clerk to look.
export function fetching(g){
  const {a}=g.s
  if(a.phase!==P.REQUEST||a.target<0||[M.RUSH,M.CHALLENGE,M.NIGHTMARE,M.ASMR,M.ARCADE].includes(a.mode))return false
  if(g.settings.fetch!==1)return g.settings.fetch===2
  return !(a.day===1&&a.tonight<2)&&(a.day*5+a.tonight*3+a.guest)%2===1
}

// Makes a case the one being worked on. Holding a second case never interrupts the first.
function take(g,id,quiet=true){
  const {s}=g,{a}=s
  if(a.selected===id)return true
  if(a.phase===P.RETURN||a.hand!==H.CLOSED||a.scanned){
    if(!quiet)g.toast(warnings[N.NEED_SERVICE],true)
    return false
  }
  if(a.selected>=0)s.act(A.PUT_DOWN)
  const ok=s.act(A.PICK,id)===N.PICKED
  g.book.dirty=true
  g.electronics.update(true)
  g.refresh()
  return ok
}

function twice(g,key,ask,run){
  if(g.confirm?.key===key&&g.host.time<g.confirm.until){g.confirm=null;g.hush();run();return}
  g.confirm={key,until:g.host.time+8}
  g.toast(ask,true)
}

export function nextCustomer(g){
  const {a}=g.s
  if(a.phase===P.RECEIPT)g.act(A.NEXT)
}

function press(g,key){
  const {s}=g,{a}=s
  g.mix.play(key===K.BELL?'coin':'button',key===K.BELL?.9:.5)
  if(key>=K.ROW){g.pad?.rows[key-K.ROW]?.run?.();g.refresh();return}
  if(key===K.BELL){
    if(a.phase===P.RECEIPT)nextCustomer(g)
    else if(a.phase>=P.CLOSED)g.toast('The door is locked. Flip the sign to open.')
    else if(a.guest>=0)g.talking=2.4
  }else if(key===K.SIGN){
    if(a.phase===P.CLOSED){g.act(A.BEGIN);learned(g,DOOR)}
    else if(a.phase===P.FINISHED)g.toast('Final night. The full report is on the office PC.')
    else if([M.ASMR,M.ARCADE,M.NIGHTMARE].includes(a.mode))g.toast('The sign has been stuck on OPEN for years.')
    else if(a.tonight<a.quota&&!s.free)twice(g,'sign',(a.quota-a.tonight)+' more customers tonight. Flip again to close early.',()=>g.act(A.END))
    else g.act(A.END)
  }else if(key===K.TOTAL){
    if(a.phase===P.RECEIPT)g.toast(outcome(s)+'. '+(rental(s)&&!given(g)?'Hand over the case.':full(a)?'Flip the sign to close.':'Ring the bell.'))
    else if(a.phase!==P.APPROVED)g.toast('Pass the right case over the scanner first.',true)
    else if(!a.card){g.toast(warnings[N.NEED_CARD],true);g.eva.react(N.NEED_CARD)}
    else{g.mix.play('drawer',.8);g.toast(cash(s.total)+'. Put their cash in the drawer.')}
  }else if(key===K.NO_SALE){
    if(a.phase===P.REQUEST||a.phase===P.APPROVED)twice(g,'nosale','Turn them away? Press NO SALE again.',()=>g.act(A.DECLINE))
    else g.mix.play('error',.3)
  }else if(key===K.VOID){
    if(a.due>0)g.act(A.WAIVE)
    else g.toast('No late fee on this account.')
  }
}

function device(g,kind,arg){
  const {s}=g,{a}=s
  if(a.realm){if(kind===Z.CLUE)g.act(A.WORLD,arg);return}
  if(a.mode===M.NIGHTMARE&&a.special<0&&a.selected<0&&a.spooky<3){
    if([[Z.RETURN],[Z.AISLE],[Z.ARCADE]][a.spooky].includes(kind)){found(g);return}
  }
  if(kind===Z.CANDY)g.toast(arg<0?'One is already on the bill.':products[arg]+' is sold out. Restock on the office PC.',true)
  else if(kind===Z.POPCORN)g.act(A.POP)
  else if(kind===Z.GUM)g.act(A.GUM)
  else if(kind===Z.MODEM)g.act(A.CONNECT)
  else if(kind===Z.POWER)g.act(A.POWER)
  else if(kind===Z.PHONE){g.act(A.PHONE);g.goto('phone');g.toast('Distributor on the line. Their list is on the office PC.')}
  else if(kind===Z.TV){
    if(a.mode===M.NIGHTMARE&&a.watched===2)g.act(A.WORLD)
    else g.powerTV()
  }else if(kind===Z.SECURITY){
    g.electronics.camera=1-g.electronics.camera
    g.mix.play('button')
    g.electronics.update(true)
  }else if(kind===Z.CD){
    const next=album[album.indexOf(g.cd)+1]??''
    g.track(next)
    g.toast(next?'After Hours, Vol. 1 • '+next:'CD stopped')
  }else if(kind===Z.ARCADE)g.startGame(g.lastGame&&g.lastGame.id%2===arg&&!g.lastGame.again?(g.lastGame.id+2)%4:arg)
  else if(kind===Z.STAIR)g.toast(s.has(4)?'The members’ corner is open.':'Buy more floor space on the office PC to open this.')
}
function found(g){
  if(g.act(A.FIND,g.s.a.spooky))g.toast('Something was behind it. Look on your counter.',true)
}

export function perform(g,sig){
  const deed=sig[18]|0,x=sig[19]|0,y=sig[22]|0,hand=sig[23]|0
  const {s}=g,{a}=s,t=s.stock[a.selected]
  const pulse=(power,ms)=>g.host.haptic(power,ms,hand)
  g.mix.unlock()
  switch(deed){
    case D.CUE:g.mix.play(sounds[x],x===C.PUTDOWN?.45:.72);pulse(x===C.PUTDOWN?.2:.35,18);break
    case D.TICK:g.mix.play('click',.16);pulse(.3,9);break
    case D.TAKE:
      g.mix.play('pickup',.8);pulse(.42,24)
      if(a.phase===P.RECEIPT&&a.last_title===x&&a.last_grade)break
      if(a.mode===M.NIGHTMARE&&a.special<0&&a.selected<0&&a.spooky===1){found(g);break}
      if(y)learned(g,WALK)
      if(take(g,x))g.eva.react(N.PICKED)
      break
    case D.LID:
      if(!take(g,x,false))break
      if(a.hand===H.CLOSED)g.act(A.OPEN_CASE)
      else if(a.hand===H.OPEN)g.act(A.CLOSE_CASE)
      else g.toast('Put the '+mediaName(s.stock[x])+' back in first.',true)
      break
    case D.OUT:g.act(A.REMOVE);break
    case D.CHECK:g.act(A.INSPECT);break
    case D.FIX: {
      if(!t)break
      if(!a.checked&&!g.act(A.INSPECT))break
      const need=t.damage>1?2:1
      if(!t.damage)g.toast('Nothing left to fix. It’s in good shape.')
      else if(x!==need)g.toast(need===2?(t.format===F.VHS?'The reel is jammed. Twist it free with the pencil.':'That’s bent. Ease it back with the pencil.'):'Just dirt now. Use the cotton swab.',true)
      else if(g.act(A.REPAIR,t.damage))pulse(.7,55)
      break
    }
    case D.LOAD:
      if(!t)break
      if(a.mode===M.NIGHTMARE&&!a.checked&&slots[x]!=='deck')g.load(slots[x])
      else if(t.damage&&!a.checked)g.toast('Something rattles. Hold it up and look first.',true)
      else g.load(slots[x])
      if(a.hand>H.OUTSIDE)pulse(.8,60)
      if(a.hand===H.CONSOLE)g.act(A.PLAY)
      break
    case D.KEY: {
      const at=a.hand===H.REWINDER?Z.DECK:a.hand===H.CONSOLE?Z.CONSOLE:a.hand===H.PLAYER?(t.format===F.DVD?Z.DVD:Z.VCR):0
      pulse(.4,20)
      if(at!==y){g.mix.play('button',.5);if(x!==Z.EJECT)g.toast('Nothing in there yet.');break}
      if(g.media==='game')g.closeMedia()
      if(x===Z.EJECT)g.act(A.EJECT)
      else if(x===Z.REWIND)g.act(a.motor?A.PAUSE:A.REWIND)
      else g.act(a.playing?A.PAUSE:A.PLAY)
      break
    }
    case D.PACK:g.act(A.PACK);break
    case D.SHELVE:
      if(!take(g,x,false))break
      if(y)g.file(x)
      else if(!t||ready(t))g.act(A.SHELVE,-1,-1)
      break
    case D.SCAN: {
      if(y){if(g.act(A.RESOLVE,x))g.toast('That’s the right tape after all. Someone swapped the labels.');break}
      const copy=s.stock[x]
      if(a.scanned&&a.selected===x)g.mix.play('scan',.5)
      else if(a.phase===P.RECEIPT)g.mix.play('error',.3)
      else if(copy.status!==S.SHELF)g.toast(copy.status===S.BIN?'It’s a return. Check it before anyone rents it.':'This one still belongs on its shelf.',true)
      else if(take(g,x,false))g.act(a.mode===M.CHALLENGE?A.CHOOSE:A.SCAN,x)
      break
    }
    case D.CARD:
      if(a.guest===0&&!a.verified)g.toast('Hold the card up and check the photo first.',true)
      else if(s.rated)g.toast('Nico is 15. Hand the card back.',true)
      else g.act(A.CARD)
      break
    case D.LOOK:if(g.act(A.VERIFY))g.toast(s.rated?'Born too late for an R. Hand the card back.':'It’s really Nico. Go ahead.');break
    case D.HAND_BACK:g.act(A.DENY);break
    case D.SNACK:if(Boolean(a.basket&(1<<x))!==Boolean(y))g.act(A.SELL,x);break
    case D.PAY:g.act(A.CHARGE);break
    case D.GIVE:
      g.mix.play('card',.6);pulse(.5,40)
      g.talking=2.2
      learned(g,SALE,2)
      if(full(a)){g.gone=a.served+a.missed;g.toast('That was the last one tonight. Flip the sign to close up.')}
      else g.after={at:g.host.time+1.1,run:()=>nextCustomer(g)}
      g.refresh()
      break
    case D.PARK:if(take(g,x,false)&&g.act(A.PARK))learned(g,RETURN);break
    case D.PUT_BACK:
      g.mix.play(y?'shelve':'putdown',.8)
      if(a.selected===x&&a.phase!==P.RETURN&&a.hand===H.CLOSED&&!a.scanned){s.act(A.PUT_DOWN);g.refresh()}
      break
    case D.DISPLAY:if(take(g,x,false))g.act(A.DISPLAY,x,y);break
    case D.DEVICE:pulse(.4,20);device(g,x,y);break
    case D.PRESS:pulse(.45,20);press(g,x);break
    case D.ENTER:pulse(.25,16);g.ui.tablet.tap(g,sig);break
    case D.MENU:g.board();break
  }
}

// ── What the clerk can see ───────────────────────────────────────────────────────────────────────

const row=(text,done=false,run)=>({text,done:Boolean(done),run})
function service(g){
  const {s}=g,{a}=s,t=s.stock[a.selected],m=s.catalog[a.selected],name=mediaName(t)
  if(!a.hand&&!a.checked&&t.status===S.MISPLACED)return [row('Shelve it under '+m.genre+', '+m.title[0])]
  const list=[]
  if(a.hand>=H.REWINDER&&t.damage)return [row('Deck jam. Take the tape out'),row('Look it over, then use the pencil')]
  if(a.wrong_case&&a.return_id===a.selected)return [row('Open the case, take the tape out',a.hand===H.OUTSIDE),row('Labels don’t match. Scan the tape')]
  list.push(row('Open it, take the '+name+' out',a.hand>H.OPEN||a.checked))
  list.push(row('Hold the '+name+' up and look it over',a.checked))
  if(a.checked&&(t.damage||a.repair))list.push(row(t.damage>1?'Work it loose with the pencil':'Clean it with a cotton swab',!t.damage))
  if(t.format===F.VHS)list.push(row(a.motor?'Rewinding. '+clock(t.position)+' left':'Rewind it',!t.position))
  list.push(row('Back in the case, lid shut',a.checked&&ready(t)&&!a.hand))
  list.push(row('Returns bin, or shelve in '+m.genre))
  return list
}
function find(g){return g.choices.slice(0,3).map(m=>row('Try “'+m.title+'” in '+m.genre,g.s.a.selected===m.id))}

export function notepad(g){
  const {s}=g,{a}=s,m=s.catalog[a.selected],who=people[a.guest]?.name
  const rows=[]
  let head='',sub=''
  const alert=alertFor(s)
  const working=a.selected>=0&&!a.scanned&&(a.hand!==H.CLOSED||s.stock[a.selected].status!==S.SHELF)
  if(a.phase===P.FINISHED){head='That’s a wrap';sub='Final books are on the office PC';rows.push(row('Read the report behind you'))}
  else if(a.phase===P.CLOSED){
    head='Closed • '+a.year
    sub=cash(a.prev_income-a.prev_cost)+' tonight. '+cash(a.cash)+' in the till'
    const word=gossip(s)
    if(word)rows.push(row('Next Friday: '+word.text))
    rows.push(row('Order stock on the office PC'),row('Flip the sign to OPEN'))
  }else if(!a.power){
    head='Power’s out!';sub='Everything on the counter is dead'
    rows.push(row('Walk to the front windows'),row('Fuse box, wall on the left'),row('Throw the breaker'))
  }else if(a.hand===H.CONSOLE){
    head='Game console';sub=m.title
    rows.push(row('Red button starts a new game'),row(g.bare?'Pinch and pull left to steer':'Steer with the left stick'),
      row(g.bare?'Pinch the right hand for action':'Pull the trigger for action'),row('Purple button ejects the game'))
  }else if(a.mode===M.NIGHTMARE){
    const tape=cursed[a.spooky]
    head=tape?.title??'The master tape'
    if(!tape){
      sub='Two tracks. Choose one'
      rows.push(row('Erase it. Let them go home',false,()=>g.act(A.RECORD,1)),row('Record over it. Stay open',false,()=>g.act(A.RECORD,2)))
    }else{
      sub=a.special<0?'Lead: '+tape.source:tape.tracking
      rows.push(row(['Reach into the returns bin','Pull a case in Horror','Look behind an arcade cabinet'][a.spooky],a.special>=0),row('Put the tape in the VCR',a.hand===H.PLAYER||a.watched),
        row('Watch five seconds',a.watched),row('Rewind to the beginning',a.watched===2),row('Touch the screen'))
    }
  }else if(a.mode===M.ARCADE){head='Free play';sub='Four games, two cabinets';rows.push(row('Grab a stick to start'),row('Press the buttons to act'),row('Step away to quit'))}
  else if(a.mode===M.CHALLENGE&&a.phase===P.RECEIPT){
    head=outcome(s)+' • '+a.score+' pts'
    sub='Clue '+clueNumber(a)+' of 10'
    rows.push(row(s.catalog[a.last_title].title),row(a.tonight>=10?'Ring the bell for results':'Ring the bell for the next clue'))
  }
  else if(a.phase===P.RECEIPT){
    head=outcome(s)+(a.last_total?' • '+cash(a.last_total):'')
    sub=Math.max(0,a.quota-a.tonight)+' more tonight'
    if(a.last_grade&&a.last_total)rows.push(row('Tear off the receipt'))
    if(rental(s))rows.push(row('Hand '+who+' the case',given(g)))
    if(full(a))rows.push(row('Flip the sign to CLOSED'),row('Or ring the bell to stay open'))
    else rows.push(row('Ring the bell for the next one'))
  }else if(a.incident===E.COINS&&!a.resolved&&a.due>0&&a.phase===P.APPROVED){
    head='Walter’s coins'
    sub=Math.floor(a.due/25)+' quarters, '+a.due%25+' pennies. That’s…'
    const sums=[a.due+25,a.due,Math.max(1,a.due-15)]
    sums.push(...sums.splice(0,a.day%3))
    for(const n of sums)rows.push(row(cash(n),false,()=>g.act(A.RESOLVE,n)))
    rows.push(row('Never mind. Waive it',false,()=>g.act(A.WAIVE)))
  }else if(a.phase===P.RETURN||working){
    head=a.phase===P.RETURN?'Return':'Servicing'
    sub=m?.title??''
    rows.push(...service(g))
  }else if(a.phase===P.APPROVED){
    head='Ring up '+who
    sub='“'+pitch[a.snacks]+'”'
    rows.push(row('Case scanned',true),row('Member card over the scanner',a.card),
      row(products[a.snacks]+' on the mat (optional)',a.basket&(1<<a.snacks)))
    if(a.due)rows.push(row('Late fee '+cash(a.due)+'. VOID FEE waives it'))
    rows.push(row(cash(s.total)+' cash into the drawer'),row('Hand over the case'))
  }else if(a.mode===M.ASMR){
    head='A quiet evening';sub='No customers. No clock'
    rows.push(row('Take a case from the returns bin'))
  }else if(a.target<0){head=who??'Quiet';sub='Nothing left to rent';rows.push(row('Shelve what’s in the bin'),row('Press NO SALE'))}
  else{
    head=who+'’s request'
    sub=fetching(g)?'Fetch it from the aisles':a.mode===M.CHALLENGE?'Clue '+clueNumber(a)+' of 10':'One of these three?'
    if(a.mode!==M.CHALLENGE&&a.guest===0)rows.push(row('Check the photo on the card',a.verified))
    if(a.mode!==M.CHALLENGE&&s.rated&&a.verified)rows.push(row('Too young. Hand the card back'))
    else{
      if(fetching(g))rows.push(...find(g))
      questions.forEach((q,i)=>rows.push(row('Ask: '+q,a.hints&(1<<i),()=>g.act(A.ASK,i))))
      if(!fetching(g))rows.push(row('Scan the right case'))
    }
  }
  if(alert&&a.power&&a.phase<P.CLOSED&&!(a.incident===E.COINS||a.incident===E.SWITCH)){
    rows.splice(5)
    rows.unshift(row('! '+(a.incident===E.CRASH?'Till froze. Tap the modem':a.incident===E.TORN?'Stray cases are in the bin':alert[0]+'. See office PC')))
  }
  return {head,sub,rows:rows.slice(0,6)}
}

export function speech(g){
  const {s}=g,{a}=s,p=people[a.guest]
  if(a.phase>=P.CLOSED||a.realm||g.gone===a.served+a.missed&&a.phase===P.RECEIPT)return null
  if(a.mode===M.NIGHTMARE){const [name,text]=dialogue(s);return {name,text}}
  if(!p||a.mode===M.ASMR||a.mode===M.ARCADE)return null
  if(a.phase===P.RETURN)return {name:p.name,text:p.returning}
  if(a.phase===P.APPROVED)return {name:p.name,text:approval(s)}
  if(a.phase===P.RECEIPT){const [name,text]=dialogue(s);return {name:a.mode===M.CHALLENGE?p.name:name,text}}
  if(a.mode!==M.CHALLENGE&&a.verified&&s.rated)return {name:'Nico',text:'So my library card doesn’t make me seventeen?'}
  return {name:p.name,text:request(s)}
}

// A name under every gap on the shelf, and something worth hearing about the ones that are filled.
export function keepsake(s,i){
  const have=s.members[i].visits>=giftAt
  return have?{text:stories[i].gift,sub:stories[i].about}:{text:people[i].name,sub:s.members[i].visits?'Seems to like it here':'Hasn’t been in yet'}
}

const spots={
  [Z.CANDY]:products[0],[Z.SODA]:products[1],[Z.POPCORN]:products[2],[Z.GUM]:'Gumball, 25¢',[Z.KIT]:'Pencil and swabs',[Z.PHONE]:'Call the distributor',
  [Z.MODEM]:'Modem',[Z.POWER]:'Breaker',[Z.TV]:'Counter TV',[Z.SECURITY]:'Switch camera',[Z.CD]:'Play a CD',[Z.STAIR]:'Members’ corner'
}
const holding={[I.CARD]:'Member card',[I.CASH]:'Cash. Into the drawer',[I.SLIP]:'Receipt',[I.PENCIL]:'Pencil. For jammed reels',[I.SWAB]:'Cotton swab. For dirt'}

// The line above the hand. News first, then what is in the hand, then what the hand is near.
export function label(g){
  if(g.message)return {text:g.message,bad:g.warning}
  if(!g.settings.hints)return null
  const {s}=g,{a}=s,sig=g.host.signal,t=s.stock[a.selected]
  const item=(sig[7]|0)-1
  if(item>=0){
    if(item<I.TAPE){
      const id=sig[16]|0,m=s.catalog[id]
      if(!m)return null
      const place=s.stock[id].status
      return {text:m.title,sub:place===S.MISPLACED||place===S.BIN&&id===a.selected&&a.checked&&ready(s.stock[id])&&!a.hand?'Goes in '+m.genre+', '+m.title[0]+'–':m.genre+' • '+m.rating+' • '+m.color+' box'}
    }
    if(item===I.TAPE){
      if(!t)return null
      if(a.wrong_case)return {text:'This label says something else',sub:'Scan the tape'}
      if(!a.checked)return {text:'Hold it up and look it over'}
      if(t.damage)return {text:t.damage>1?'Jammed. Needs a pencil':'Dirty. Needs a swab'}
      if(t.format===F.VHS&&t.position)return {text:'Needs rewinding',sub:clock(t.position)+' to go'}
      return {text:'Good as new',sub:'Back in its case'}
    }
    if(item>=I.SNACK)return {text:products[item-I.SNACK],sub:a.phase<=P.APPROVED?'Onto the mat to sell it':''}
    return {text:holding[item]??''}
  }
  const kind=sig[0]|0,arg=sig[1]|0
  if((kind===Z.SHELF||kind===Z.CASE)&&s.catalog[arg])return {text:s.catalog[arg].title,sub:s.catalog[arg].genre+' • '+s.catalog[arg].rating}
  if(kind===Z.CLUE&&a.realm)return {text:cursed[a.spooky].choices[arg]}
  if(kind===Z.BOX)return {text:a.hand===H.OPEN?'Close the lid':'Case'}
  if(kind===Z.TAPE&&t)return {text:'Take the '+mediaName(t)}
  if(arg===Z.CONSOLE&&(kind===Z.PLAY||kind===Z.EJECT))return {text:kind===Z.PLAY?'Start game':'Eject cartridge'}
  if(kind===Z.HAND)return {text:holding[arg]??''}
  if(kind===Z.KEEPSAKE)return keepsake(s,arg)
  if(kind===Z.ARCADE)return {text:'Grab to play'}
  if(kind===Z.MERCH)return {text:s.has(8)?'T-shirts and figures':'Merch. Needs the boutique upgrade'}
  return spots[kind]?{text:spots[kind]}:null
}
