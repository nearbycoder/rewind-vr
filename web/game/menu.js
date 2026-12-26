import { Action as A, Note as N, Phase as P, Mode as M, End, Hand as H, Upgrade as U } from '../../content/contract.js'
import { layout } from '../../content/layout.js'
import { campaigns,era } from '../../content/campaigns.js'
import { people } from '../../content/people.js'
import { cursed } from '../../content/nightmare.js'
import { games } from '../arcade/games.js'
import { score,slot } from '../engine/saves.js'
import { cash,daily,clock,format,handling,gossip,keepsakes,outcome } from './dialogue.js'
import { button,nav,action,main,page,desk,ask,advance,filing,available,mediaItems } from './commands.js'
import { office } from './office.js'

const endings=[
  ['Books balanced','Tomorrow starts with today’s choices.'],
  ['Final clearance','The landlord changed the locks. A handwritten thank-you stays in the window for years.'],
  ['Still open','The chain stores are gone. You made it through the last Friday of 2012.'],
  ['Neighborhood landmark','A line forms around the block for your anniversary screening. Kids who rented here now bring their kids.'],
  ['Time to rewind','Your final score is on the board.'],
  ['Mission complete','The doors are locked and the target is in the bag.'],
  ['Just short','A few things slipped through. Try a different strategy on the next shift.'],
  ['The signal clears','']
]
const deviceList=[
  ['Return bin','shelves','Receive and file cases'],
  ['Rewinder','deck','Quick rewind • VHS only'],
  ['Tape player','vcr','Play, rewind and eject'],
  ['DVD player','dvd','Preview digital editions'],
  ['Game console','console','Insert and play a cartridge'],
  ['CD sampler','cd','Four original effects tracks'],
  ['Coffee-stained PC','manager','Store management'],
  ['Cash register','bill','Review the bill and take payment'],
  ['Receipt printer','receipt','Read the last receipt'],
  ['Cleaning kit','case','Fix tape, disc and game damage'],
  ['Popcorn & candy','supply','Order and prepare concessions'],
  ['Arcade games','games','Four original cartridges']
]
const album=[['Rain at closing time','rain'],['Summer thunder','thunder'],['56K connection','modem'],['Snack bar','popcorn']]
const label=(val,options)=>options[val]
export const toggle=(g,key,name,detail='',choices)=>button(name,()=>{
  const value=g.settings[key]
  g.set(key,choices?(value+1)%choices.length:!value)
},detail+(detail?' · ':'')+(choices?choices[g.settings[key]]:g.settings[key]?'On':'Off'))

function report(g){
  const {s}=g,{a}=s, done=a.phase===P.FINISHED, closed=a.phase===P.CLOSED,short=[M.RUSH,M.CHALLENGE].includes(a.mode)
  const items=[]
  const [title,description]=endings[a.ending]
  let body=description
  if(done&&a.mode===M.NIGHTMARE){
    body=a.ending_choice===1?'You erase the master. At 12:01 the bell rings and Marlow steps out into the rain. The last frame is empty.':
      'You press record. The picture steadies on a figure behind the counter. Tomorrow someone will ask where you went.'
  } else if(short){
    body=a.score+' points • '+a.correct+' correct • '+a.missed+' missed • Best streak '+a.best+'. Personal best '+score(s.campaign.id,a.score)+'.'
  } else {
    const net=a.earnings-a.expenses
    body=(done?description+' ':'')+(net<0?'Loss ':'Net ')+cash(net)+' • '+cash(a.cash)+' in the till. '+a.rep+'/100 reputation.'
  }
  const word=closed&&gossip(s)
  if(word)body+='\nNext Friday: '+word.text+(keepsakes(s)?' Keepsakes on your shelf: '+keepsakes(s)+' of 12.':'')
  if(closed)items.push(a.mode===M.MIDNIGHT?main(g,'Start next shift',A.BEGIN,0,0,'Night '+(a.day+1)+' of '+a.night_limit):main(g,'Start next Friday',A.BEGIN,0,0,'Year '+Math.min(a.year+1,2012)+' • '+era(Math.min(2012,a.year+1))[0]))
  if(done)items.push(button('Play again',()=>g.show('restart',s.campaign),'Start a fresh save','main'),nav(g,'Choose mode','modes'))
  if(!done&&!closed)items.push(nav(g,'Resume shift','guide'),nav(g,'Close shift','closing'))
  if(!short && a.mode!==M.NIGHTMARE)items.push(nav(g,'Financial report','finance','Income '+cash(a.earnings)+' • Cost '+cash(a.expenses)))
  items.push(nav(g,'Shift stats','stats',a.served+' served • '+a.missed+' missed'))
  if(done)items.push(button('Return to website',()=>g.leave()))
  return page(done?title:closed?(a.mode===M.MIDNIGHT?'Night '+a.day+' done':'Friday close'):'Shift in progress',body,items,s.campaign.name.toUpperCase()+' • '+a.year)
}

function machines(g,id) {
  const {s}=g,{a}=s
  const dev={deck:['Rewinder',H.REWINDER],vcr:['Tape player',H.PLAYER],dvd:['DVD player',H.PLAYER],console:['Game console',H.CONSOLE]}[id]
  if(dev){
    const t=s.stock[a.selected]
    const loaded=t && a.hand===dev[1] && (a.hand!==H.PLAYER || (id==='dvd')===(t.format===2))
    let items=[]
    if(t) {
      if(loaded)items=mediaItems(g)
      else if(a.hand===H.OUTSIDE)items.push(button('Insert '+format[t.format],()=>g.load(id),'','main'))
      else items.push(nav(g,'Open workbench','case',handling(s),a.selected,'main'))
    }
    if(id==='vcr'||id==='dvd')items.push(button('Watch CRT',()=>g.watch('video')),button(g.electronics.vcrOn?'Turn TV off':'Turn TV on',()=>g.powerTV()))
    if(id==='console')items.push(nav(g,'Game library','games'))
    items.push(nav(g,'Take a case','stock'),nav(g,'Return bin','shelves'))
    return page(dev[0],loaded?handling(s):'No media loaded. Open the case, take the insert out and drag it into the slot or choose Insert.',items,'EQUIPMENT • '+(loaded?'LOADED':'EMPTY'))
  }
  if(id==='cd'){
    return page('After Hours • Vol. 1','A field recording CD from the counter. Choose a track or eject the disc.',[
      ...album.map(([n,cue],i)=>button('0'+(i+1)+'  '+n,()=>g.track(cue),g.cd===cue?'Now playing':'Play sound effect')),
      button('Eject',()=>g.track(''))
    ],'COMPACT DISC • EFFECTS')
  }
  if(id==='phone')return page('Counter phone','Who are you calling?',[
    nav(g,'Distributor','orders','Buy movies and cartridges'),nav(g,'Members','members'),nav(g,'Trace overdue copy','loans'),nav(g,'Book an event','events'),button('Hang up',()=>g.close())
  ],'TELEPHONE • LINE 1')
  return page('Store equipment','Every station is also accessible here. Select a device to use it from your seat.',[
    ...deviceList.map(([name,key,detail])=>nav(g,name,key,detail)),
    button('Security camera',()=>g.watch('camera'),'Switch surveillance channels'),
    button('CRT television',()=>g.watch('video'),'Watch the current feed'),
    action(g,'Dial-up modem',A.CONNECT,0,0,a.online?'Connected':'Offline'),
    button('Phone',()=>{g.act(A.PHONE);g.show('phone')},'Call someone'),
    action(g,'Gumball machine',A.GUM,0,0,'25¢'),
    action(g,'Circuit breaker',A.POWER,0,0,a.power?'Power on':'Reset fuse')
  ],'EQUIPMENT')
}

export function menu(g) {
  const {s}=g,{a}=s,{id,arg}=g.panel??{id:'guide'}
  const xr=Boolean(g.host.xr)
  switch(id) {
    case 'guide':return desk(g)
    case 'ask':return ask(g)
    case 'file':return filing(g,arg)
    case 'receipt':
      if(a.mode===M.CHALLENGE&&a.last_guest>=0)return page(outcome(s)+' • '+a.score+' pts',s.catalog[a.last_title].title+' · '+s.catalog[a.last_title].staff,
        [a.phase===P.RECEIPT&&advance(g),nav(g,'Review score','report')],'RECOMMENDATION CHALLENGE')
      return page(a.last_guest<0?'No receipt yet':people[a.last_guest].name+' • '+cash(a.last_total),
        a.last_guest<0?'Your next transaction will print here.':(s.catalog[a.last_title]?.title||'No rental')+' · '+cash(a.last_total-a.last_fee-a.last_extra)+'\nExtras '+cash(a.last_extra)+' • Late fee '+cash(a.last_fee)+' • '+outcome(s),
        [a.phase===P.RECEIPT&&advance(g),nav(g,'Review shift','report'),nav(g,'Back to desk','guide')],'DOT MATRIX • LAST SALE')
    case 'report':return report(g)
    case 'stats':return page('Your record','Across '+a.day+' Fridays you served '+a.served+' customers, filed '+a.sorted+' cases, rewound '+a.reel_count+' tapes and placed '+a.orders+' orders. Best streak '+a.best+'. '+a.trophy+' rare editions. '+a.loyalty+' new members.',[
      nav(g,'Shift report','report'),nav(g,'Arcade records','scores')
    ],s.campaign.name.toUpperCase()+' • '+a.score+' PTS')
    case 'finance':return page('Income statement','Opening '+cash(a.opening)+' • Customer sales '+cash(a.earnings-a.bonus)+' • Other sales '+cash(a.bonus)+' • Costs '+cash(a.expenses)+'\n'+a.visitors+' additional visitors, '+a.tickets+' event tickets. Total career income '+cash(a.lifetime)+'.',
      [nav(g,'Back to report','report'),nav(g,'Business history','history')],'CLOSING DRAWER • '+cash(a.cash))
    case 'history':{
      const [name,description]=era(a.year)
      return page(name,description+' One Friday represents one year. Each overnight loan is due on the next shift.',[nav(g,'Goal','goal'),nav(g,'Shift report','report')],'INDUSTRY NEWS • '+a.year)
    }
    case 'goal':return page(s.campaign.name,a.mode===M.DAILY?daily(a):s.campaign.goal,
      [nav(g,'How to play','help'),nav(g,'Shift report','report'),nav(g,'Back to counter','guide')],'FRIDAY '+a.day+' • '+a.year)
    case 'closing':
      return page('Close for the night?',a.tonight<a.quota&&!s.free?'Closing early costs three reputation per missed guest. Remaining visits today • '+(a.quota-a.tonight)+'.':
        'Finish tonight’s paperwork and collect takings from other store traffic and ticket sales.',
        [main(g,'Close shift',A.END),button('Keep working',()=>g.close())],'DRAWER • '+cash(a.cash))
    case 'decline':return page('Turn them away?','This costs reputation and counts as a missed sale.',[
      action(g,'Decline sale',A.DECLINE,0,0,'','warn'),button('Go back',()=>g.back())
    ],'CUSTOMER SERVICE')
    case 'journal':
      return page('Unnumbered returns',cursed[a.spooky]?.request??'Everything leads back to the master tape. Stay or go?',
        [...cursed.map((c,i)=>button(i<a.spooky?c.title:i===a.spooky?'Search '+c.source:'Unknown reel',()=>g.goto('guide'),i<a.spooky?c.solved:i===a.spooky?'Current lead':'Locked')),nav(g,'Counter','guide')],'ANALOG NIGHTMARE • '+a.spooky+'/3')
    case 'games':
      return page('Insert a quarter','Credits are on the house. Each round lasts up to sixty seconds.',
        [...games.map((game,i)=>nav(g,game.title,'cartridge',game.instructions,i)),nav(g,'High scores','scores')],'REWIND ARCADE')
    case 'scores':
      return page('High scores','Records are saved on this device.',games.map((game,i)=>nav(g,game.title,'cartridge',score(game.id)+' PTS',i)),'REWIND ARCADE')
    case 'cartridge':
      return page(games[arg].title,games[arg].instructions+' '+(xr?'Grab the cabinet stick to steer. Tap a button or pull the trigger for action. Step away to quit.':'Use arrow keys and Space or the on-screen buttons.'),
        [button('Play',()=>g.startGame(arg),'Best score '+score(games[arg].id),'main'),nav(g,'Other games','games')],'CARTRIDGE '+(arg+1))
    case 'gameover': {
      const game=g.lastGame
      return page(game.won?'You did it!':'Game over',games[game.id].title+' • '+game.score+' PTS • Best '+score(games[game.id].id)+' PTS',[
        button('Play again',()=>g.startGame(game.id),'','main'),nav(g,'Other games','games'),button('Leave cabinet',()=>g.close())
      ],'REWIND ARCADE')
    }
    case 'machines':case 'phone':case 'cd':case 'deck':case 'vcr':case 'dvd':case 'console':return machines(g,id)
    case 'travel':
      return page('Jump to an aisle',a.realm?'Return through the tape first.':'Go directly to any station, even while seated.',[
        ...layout.stations.map(({name},i)=>button(name,()=>g.travel(i),i===9&&!s.has(U.EXPAND)?'Visit the expansion desk':'Station '+(i+1))),
        button('Turn left',()=>g.turn(1),'Snap 30°'),button('Turn right',()=>g.turn(-1),'Snap 30°')
      ],'STORE DIRECTORY')
    case 'settings': {
      return page('Comfort & sound','Changes are saved on this device.',[
        nav(g,'Height and reach','fit','Fit the shop to your body'),
        nav(g,'Sound mix','sound','Music, voices, effects and rain'),
        toggle(g,'fetch','Fetch from the aisles','VR',['Never','Some visits','Always']),toggle(g,'smooth','Smooth walk','VR'),
        toggle(g,'turn','Turning','VR',['Snap 30°','Snap 45°','Smooth']),
        button('Recenter',()=>{g.host.calibrated=false;g.travel(g.host.station)},'Back to your station, facing it'),
        toggle(g,'hints','Object labels'),toggle(g,'large','Large text'),toggle(g,'quality','Flat resolution','',['Economy','Auto','High'])
      ],'PREFERENCES')
    }
    case 'sound': {
      const level=(key,title)=>{
        const n=Math.round(g.settings[key]*100)
        return button(title,()=>g.set(key,n===100?0:Math.min(100,20*(1+Math.floor(n/20)))/100),n+'% · cycle')
      }
      return page('Sound mix','The shop radio plays “Due Back Monday”. Eva’s captions stay on even with the sound off.',[
        level('volume','Sound level'),level('music','Store radio'),level('clerk','Clerk voice'),
        toggle(g,'voices','Customer voices'),level('effects','Sound effects'),level('rain','Rain & thunder')
      ],'PREFERENCES')
    }
    case 'fit': {
      const p=g.settings,cm=n=>(n>0?'+':'')+n+' cm'
      const step=(key,by,min,max)=>()=>g.set(key,Math.max(min,Math.min(max,p[key]+by)))
      return page('Height and reach','You '+cm(p.tall)+' • Counter '+cm(p.height)+' • Arms '+p.arm+'%. '+(xr?'Sit or stand the way you’ll play, then press Fit to me.':'These apply in a headset. The counter height applies here too.'),[
        button('Fit to me',()=>{
          if(!g.host.xr){g.toast('Put the headset on first, then press this.',true);return}
          g.host.fitting=true;g.host.calibrated=false
        },'Measure and match the counter','main'),
        button('Reset fit',()=>{for(const [k,v] of [['tall',0],['height',0],['arm',100],['reach',2]])g.settings[k]=v;g.set('reach',2)},'Back to normal'),
        button('Make me taller',step('tall',5,-40,60),'+5 cm • now '+cm(p.tall)),button('Make me shorter',step('tall',-5,-40,60),'−5 cm • now '+cm(p.tall)),
        button('Longer arms',step('arm',10,100,150),'+10% • now '+p.arm+'%'),button('Shorter arms',step('arm',-10,100,150),'−10% • now '+p.arm+'%'),
        button('Raise counter',step('height',5,-21,19),'+5 cm • now '+cm(p.height)),button('Lower counter',step('height',-5,-21,19),'−5 cm • now '+cm(p.height)),
        toggle(g,'reach','Grab from afar','',['Off','1.6 m','3.3 m','5 m']),toggle(g,'seated','Seated height assist','VR')
      ],'PREFERENCES')
    }
    case 'help':
      return page('First shift',xr?'Reach out and squeeze to pick things up. Open your hand where they belong. The notepad by the till says what’s next. Left stick walks, right stick turns. B, Y or a palm facing you holds up this clipboard.':'Click a case to lift it. Drag over the scanner or use the prompts. Right-drag or swipe with two fingers to look. WASD moves. Press Q for the counter.',
        [nav(g,'Checkout','lesson','Rent a title',0),nav(g,'Returns','lesson','Rewind and repair',1),nav(g,'Moving','lesson','Seated play and XR',2),nav(g,'Management','lesson','The changing market',3),
          nav(g,'Goal','goal'),nav(g,'Settings','settings')],'CLERK TRAINING')
    case 'lesson':return page(['Checkout','Returns','Moving','Management'][arg],(xr?[
      'Listen, then tap a question on the notepad if you need a hint. Pass the right case over the scanner, then their card. Check Nico’s photo first. Set a snack on the mat to sell it. Press TOTAL, put the cash in the drawer and hand the case across.',
      'Hold the case in one hand and pull the lid with the other. Take the tape out and hold it up to look it over. Rub dirt off with a swab and free a jam with the pencil. Push it in the rewinder and press REWIND. Pack it, shut the lid and drop it in the returns bin or its gap on the shelf.',
      'Left stick walks. Tilt the right stick to turn, or push it forward and let go to teleport. With bare hands, step around or use Go to on this clipboard. Too far to reach? Point and squeeze. Height and reach, in Settings, fits the shop to you.',
      'The office PC behind the counter has orders, prices, upgrades and the closing report. Touch its screen. Flip the sign by the phone to open and close. One Friday stands for each year.'
    ]:[
      'Read the clue and ask a question. Pick a matching case. Scan its barcode and the member card. Check Nico’s ID first. Offer a snack, then charge the bill. Take the receipt to call the next person.',
      'Open the returned case, remove the media and inspect it. Clean or repair damage. Put an unrewound tape in the deck, press rewind and wait for the brake. Eject, pack, close and file by genre and title.',
      'Use Aisles to jump, even seated. In VR, push the right stick forward and release to teleport. Tilt it sideways to turn. Smooth walk uses the left stick. Raise an open palm to see the panel. On a phone, use the turn arrows.',
      'Buy stock and displays to draw business. A closing report includes unsimulated visits and wages. One Friday stands for each year. Try DVD after 1997, mail service after 1999 and the boutique after 2004.'
    ])[arg],[nav(g,'Training index','help'),nav(g,'Start work','guide')],'CLERK TRAINING • '+(arg+1)+'/4')
    case 'modes':
      return page('Choose a shift','Each mode has its own save. Switching modes saves the one you’re playing.',campaigns.map(c=>{
        const save=slot(c)
        return nav(g,c.name,'switch',save?'Saved • '+save.summary?.year+' · Day '+save.summary?.day:c.line,c,c.mode===M.NIGHTMARE?'warn':'')
      }),'BE KIND, REWIND')
    case 'switch': {
      const save=slot(arg)
      return page(arg.name,arg.goal,[
        save&&button('Continue',()=>g.switch(arg,true),'Resume saved shift','main'),
        button('Start '+arg.year,()=>save?g.show('restart',arg):g.switch(arg,false),save?'Replace this mode’s save':'New game','main'),
        arg.mode===M.CAREER&&button('Start in 1988',()=>save?g.show('restart',{...arg,year:1988}):g.switch({...arg,year:1988},false),'The full 25-year campaign')
      ],'GAME MODE')
    }
    case 'restart':
      return page('Start over?','Replace the local '+arg.name+' save with a new game set in '+arg.year+'? Other modes keep their progress.',[
        button('New game',()=>g.switch(arg,false),'Replaces the saved shift','warn'),button('Cancel',()=>g.back())
      ],'NEW SHIFT')
    case 'menu':return page('Break room',g.book.ok?'The clock is paused. Your shift is saved on this device.':'Browser storage is unavailable. Export a copy before leaving.',[
      button('Resume',()=>g.close(),'Return to the store','main'),nav(g,'Current goal','goal',s.campaign.name),
      nav(g,'Settings','settings','Comfort, controls and audio'),nav(g,'How to play','help','Clerk training'),
      nav(g,'Game modes','modes','Choose a different shift'),button('Save now',()=>g.save(true)),
      !xr&&button('Export save',()=>g.export()),!xr&&button('Import save',()=>g.import()),
      g.host.vr&&button(xr?'Exit VR':'Enter VR',()=>g.vr()),nav(g,'Restart','restart','Replace this shift',s.campaign),
      button('Return to website',()=>g.leave())
    ],'PAUSED • '+s.campaign.name.toUpperCase())
    default:return office(g,id,arg)??desk(g)
  }
}
