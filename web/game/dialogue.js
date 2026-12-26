import { giftAt, Phase as P, Mode as M, Hand as H, Status as S, Media as F, Incident as E } from '../../content/contract.js'
import { people, pitch, reactions } from '../../content/people.js'
import { cursed } from '../../content/nightmare.js'
import { stories } from '../../content/stories.js'

export const cash = cents => (cents<0?'−':'')+'$'+(Math.abs(cents)/100).toFixed(2)
export const format = ['VHS','Game','DVD']
export const condition = ['In stock','On shelf','Out on loan','Return bin','Misplaced','Missing','Stolen']
export const clock = ticks => Math.floor(Math.max(0,ticks)/600)+':'+String(Math.floor(Math.max(0,ticks)/10)%60).padStart(2,'0')
export const clueNumber = a => Math.min(10,a.tonight+(a.phase===P.REQUEST?1:0))
export const code = id => 'BK '+String(id+1).padStart(4,'0')
export const short = item => item.title.replace(': Maximum Security','').replace(': The Final Countdown','')
export const meta = m => [m.genre,m.year,m.rating,m.color+' box'].join(' · ')
export const matchGenre = key => [null,0,2,1,3,4,5,null,10][key]

export function answers(m) {
  if(!m)return []
  return [m.hint,'I’m positive the box was '+m.color.toLowerCase()+'.',
    'It had '+m.cast[0]+' and '+m.cast[1]+'.',
    'Look under '+m.genre+'. It came out in '+m.year+'.']
}

// What a regular says on the way in and on the way out. Each visit is the next page of their own story.
export function greeting(s,who=s.a.guest) {
  const {visits,liked}=s.members[who],p=people[who]
  if(!visits)return p.hello
  const page=stories[who].chapters[visits-1]
  if(page)return page[0]
  const last=s.catalog[liked]
  return visits%2&&last?'About “'+last.title+'”. '+['You were right.','I’ve told people.','I watched it twice.'][visits%3]:p.again
}
// By now the visit has been counted.
export function farewell(s,who=s.a.guest) {
  return stories[who].chapters[s.members[who].visits-2]?.[1]??people[who].bye
}
// Something to look forward to, from whoever has the most left to tell.
export function gossip(s) {
  const heard=s.members.flatMap((m,i)=>m.visits>0&&stories[i].word[m.visits-1]?[{i,text:stories[i].word[m.visits-1]}]:[])
  if(!heard.length)return null
  const last=heard.find(h=>h.i===s.a.last_guest)
  return last??heard[s.a.day%heard.length]
}
export const keepsakes=s=>s.members.filter(m=>m.visits>=giftAt).length

export function daily(a) {
  return ['Serve '+a.goal+' customers','Earn '+cash(a.goal*475)+' at the counter','Get a streak of '+a.goal,
    'Buy two releases and serve '+(a.goal-1)+' customers'][a.daily]+' in seven visits.'
}

export function clue(s) {
  const {a,catalog}=s,m=catalog[a.target]
  if(!m)return 'I’m open to suggestions. What do you still have on the shelves?'
  if(a.hints) return answers(m).filter((_,i)=>a.hints&(1<<i)).join(' ')
  if(a.guest===5 && a.mode!==M.CHALLENGE)return 'All I can remember is a '+m.color.toLowerCase()+' cover. Can you work with that?'
  if(a.guest===4 && a.target===6)return 'It’s the mall game where shopping counts as a felony.'
  const style=a.customer_style
  if(style===0)return m.hint
  if(style===1)return m.hint
  if(style===2) return [
    'I think '+m.cast[0]+' was in it. Unless that was the trailer.',
    'The '+m.color.toLowerCase()+' one. I remember it was rated '+m.rating+'.',
    'It was in '+m.genre+'. Released in '+m.year+'. Or that’s what the sticker said.'
  ][(a.day+a.tonight)%3]
  return [
    'It has the same first letter as “'+({A:'Albuquerque',B:'baloney',C:'collateral',T:'taxidermy'}[m.title[0]]??m.title[0]+'… I’ve lost it')+'”.',
    'I rented it the year my aunt got that haircut. '+m.year+'.',
    'I’d know that '+m.color.toLowerCase()+' from the other side of a foggy parking lot.',
    'Someone named '+m.cast[0].split(' ')[0]+'. They had a face, I think.'
  ][(a.day+a.tonight)%4]
}

// Keep the response and the clue together on the counter and in the speech bubble.
export function request(s) {
  const {a}=s,hint=clue(s)
  if(a.mode===M.CHALLENGE||a.target<0)return hint
  if(a.attempts)return (a.attempts===1?reactions[a.guest][0]:'No luck. One last try?')+' '+hint
  return a.hints?hint:greeting(s)+' '+hint
}
export function approval(s) {
  const {a}=s
  const match=a.attempts?'There it is! Glad we kept looking.':
    a.hints===2?'That’s the '+s.catalog[a.target].color.toLowerCase()+' box!':
    a.hints?'You got it!':reactions[a.guest][1]
  return match+' '+pitch[a.snacks]+(a.due?' What’s this '+cash(a.due)+' fee?':'')
}

export function outcome(s) {
  const {a}=s
  if(a.mode===M.CHALLENGE)return a.last_grade?'Correct':'Missed'
  if(!a.last_grade)return 'No sale'
  if(a.last_guest===0&&s.titles[a.last_title]?.rating===3)return 'ID refused'
  return a.last_total?'Paid':'Free rental'
}

// Distractors are real, available copies. Keep a conversation's layout stable across hints and saves.
export function options(s) {
  const {a,stock,catalog}=s,goal=catalog[a.target]
  if(!goal||a.mode===M.NIGHTMARE||a.phase!==P.REQUEST)return []
  const seed=(a.day*157+a.tonight*317+a.guest*59+a.target*17)>>>0
  const rnd=id=>((Math.imul(id+seed,2654435761)>>>0)%997)/997
  const priority=m=>{
    const same=m.genre===goal.genre
    const ambiguous=(a.guest===5 && m.color===goal.color) || (a.guest===1 && a.day===1 && m.rating==='G')
    return rnd(m.id)+(a.customer_style>1 && same?.6:0)+(a.day===1 && m.id<8?.75:0)-(ambiguous?1.8:0)
  }
  const decoys=catalog.filter(m=>{
    const t=stock[m.id]
    return t.status===S.SHELF && m.id!==goal.id && !t.damage && (t.format!==F.VHS || !t.position)
  }).sort((x,y)=>priority(y)-priority(x)).slice(0,2)
  const pos=a.mode===M.CAREER && a.day===1 && a.tonight===0?1:seed%3
  decoys.splice(pos,0,goal)
  return decoys
}

export function repair(t){
  if(t.format===F.GAME)return t.damage>1?'Replace bent pins':'Clean contacts'
  if(t.format===F.DVD)return t.damage>1?'Resurface disc':'Polish disc'
  return t.damage>1?'Free jammed reel':'Splice tape'
}
export function handling(s) {
  const {a,stock,catalog}=s,t=stock[a.selected],m=catalog[a.selected]
  if(!t)return 'Pick a case from the counter, the shelf or the return bin.'
  const name=format[t.format]
  if(a.motor)return 'Rewinding • '+clock(t.position)+' left. Wait for the brake or press stop.'
  if(a.playing)return 'Playing '+m.title+' • '+clock(t.position)
  if(a.hand>=H.REWINDER&&t.damage)return 'The deck ate the tape. Eject it and check the spools.'
  if(a.hand===H.REWINDER)return t.position?'Press the yellow rewind key.':'All the way back. Press eject.'
  if(a.hand===H.PLAYER)return t.position>=240?'End of preview. Rewind or eject.':'Press play on the deck. The CRT is above it.'
  if(a.hand===H.CONSOLE)return 'Start the console or eject the cartridge.'
  if(a.hand===H.OUTSIDE){
    if(a.wrong_case && a.selected===a.return_id)return 'The label doesn’t match this return. Look up the correct barcode.'
    if(!a.checked)return 'Check the '+name+' for damage before you put it away.'
    if(t.damage)return repair(t)+' at the workbench.'
    if(t.format===F.VHS && t.position)return 'The tape is still at '+clock(t.position)+'. Put it in the rewinder.'
    return 'Ready to rent. Put it back in its case or try it on the player.'
  }
  if(a.hand===H.OPEN)return a.checked&&!t.damage&&(!t.position||t.format!==F.VHS)?'The insert is secure. Snap the lid shut.':'Lift the '+name+' out of its case.'
  if(t.status===S.BIN && !a.checked)return 'Open the case and check the returned '+name+'.'
  if(t.damage||t.format===F.VHS&&t.position)return 'Open the case. This copy needs service.'
  if(t.status===S.MISPLACED || t.status===S.BIN)return 'File under '+m.genre+' in alphabetical order.'
  return 'Hold and drag the case to the scanner, or use the Scan button.'
}

export function dialogue(s) {
  const {a,catalog,stock}=s,p=people[a.guest],m=catalog[a.target],held=catalog[a.selected]
  if(a.phase===P.FINISHED)return ['Final report','The doors are closed. The story is yours.']
  if(a.phase===P.CLOSED)return ['Friday’s takings',cash(a.prev_income-a.prev_cost)+' net. Check your report before the next shift.']
  if(a.mode===M.NIGHTMARE) {
    const tape=cursed[a.spooky]
    if(!tape)return ['Last recording','Two tracks. One keeps the shop open forever. One lets the people on the tape go home.']
    if(a.realm)return [tape.title,tape.puzzle]
    if(a.special<0)return ['Marlow',tape.request]
    if(a.watched===2)return ['00:00 • No signal','The screen is deep enough to reach through.']
    if(a.watched===1)return ['Tracking fault','The message repeats. Rewind the tape to the very beginning.']
    return [tape.source,a.playing?tape.tracking:tape.discovery+' Play five seconds of footage.']
  }
  if(a.mode===M.ASMR)return [held?.title??'A rainy evening',held?handling(s):'Pick another return to service, or simply browse the shelves.']
  if(a.mode===M.ARCADE)return ['Free play','Four games. Sixty seconds per credit. Set a local record.']
  if(!a.power)return ['Power cut','The thunder knocked out the lights. Reset the breaker by the front windows.']
  if(a.phase===P.RECEIPT){
    if(a.mode===M.CHALLENGE)return [outcome(s)+' • '+a.score+' pts',m.title+'. '+m.staff]
    if(!a.last_grade)return [p.name,m?'I remembered! It was '+m.title+'. Maybe next week.':'I’ll try the shop down the street.']
    if(s.rated)return [p.name,s.members[a.guest].visits>1?farewell(s):'Fine. My real dad is picking me up in ten minutes anyway.']
    return [p.name,farewell(s)]
  }
  if(a.phase===P.RETURN)return [p.name,(!a.checked&&a.hand===H.CLOSED?p.returning+' ':'')+handling(s)]
  if(a.phase===P.APPROVED)return [p.name,approval(s)]
  if(held && (a.hand!==H.CLOSED || stock[a.selected].status!==S.SHELF))return [held.title,handling(s)]
  if(a.mode===M.CHALLENGE)return ['Clue '+clueNumber(a)+' of 10',clue(s)]
  if(a.verified&&s.rated)return ['Nico • Age 15','So my library card doesn’t make me seventeen?']
  return [p.name,request(s)]
}

export const incidents=[
  ['Quiet night','The phones are quiet. Use the time to adjust prices and book an event.'],
  ['Midnight premiere','Two hundred people in line. Put a title on the promo stand and spend $15 on a second queue.'],
  ['Wrong case','One of tonight’s returns has the wrong tape. Cross-check its barcode.'],
  ['Display down','A tiny customer just pulled the endcap apart. Find the three misplaced cases.'],
  ['Hungry deck','The gear is slipping. Upgrade the rewinder or be ready to repair a rare tape.'],
  ['Blue screen','The terminal froze. Reconnect the modem to reboot the till.'],
  ['Loose change','Walter is paying in coins. Count the fee or waive it before ringing him up.'],
  ['Picket line','A local club wants the promotion pulled. Stand by the film or clear the endcap.'],
  ['Lucky find','A rare edition turned up in the bin. Inspect it before lending it out.'],
  ['Thunderstorm','The breaker tripped. Reset it to run the decks and checkout.'],
  ['Y2K rush','The town is convinced the clocks will stop. Promote a sci-fi movie before midnight.'],
  ['After hours','The security camera is playing tomorrow’s tape.']
]
export function alertFor(s) { return s.a.incident!==E.QUIET && !s.a.resolved && s.a.mode!==M.NIGHTMARE?incidents[s.a.incident]:null }
