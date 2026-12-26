import { giftAt, Action as A, Note as N, Phase as P, Mode as M, Hand as H, Media as F, Status as S, Spot as Z } from '../../content/contract.js'
import { byId } from '../../content/campaigns.js'
import { layout } from '../../content/layout.js'
import { products,people } from '../../content/people.js'
import { stories } from '../../content/stories.js'
import { Book,download,prefs,score,slot,write } from '../engine/saves.js'
import { Mixer } from '../engine/sound.js'
import { games,createGame } from '../arcade/games.js'
import { cash,options } from './dialogue.js'
import { physical,tag } from './physical.js'
import { cursed } from '../../content/nightmare.js'
import { warnings,feedback } from './feedback.js'
import { Electronics } from './electronics.js'
import { menu } from './menu.js'
import { available } from './commands.js'
import { fetching } from './clerk.js'
import { Notes } from './notes.js'
import { Eva } from './eva.js'

const modesThatPause=new Set(['menu','settings','sound','fit','help','lesson','switch','restart','modes'])
const framesThatOpen=new Set([N.WON,N.CLOSED])
const checkpoints=new Set([N.FILED,N.PARKED,N.TRACKED,N.WAIVED,N.MEMBER,N.FIXED,N.WINDING,N.RESOLVED,N.NO_MATCH])
const steps=new Set([N.OPENED,N.REMOVED,N.CHECKED,N.FIXED,N.LOADED,N.EJECTED,N.PACKED,N.SEALED,N.REWOUND])
const stationTour=[7,1,2,3,4,5,8,9,0]
const tourText=[
  'Step behind the till. The card, scanner, rewinder and dot-matrix printer all work.',
  'Browse the latest jackets. Take home a rental copy or get a price on a distributor sample.',
  'Find cartridges, clean their contacts, or sit down at the store console.',
  'Slide a quarter into a cabinet. Four original games are on free play.',
  'Turn the gumball crank or make a fresh batch of popcorn.',
  'Returns go here. Check the label, inspect the tape, fix damage and rewind.',
  'Look for the genre signs. File each return where its title belongs.',
  'It’s Friday night. The door sticks when it rains. Head down the center aisle.',
  'Put your favorite on the staff stand or discount a weekend pick.',
  'Expand the shop to open this members’ screening corner.'
]

export class Shift {
  constructor(ui,options={}) {
    this.ui=ui
    this.settings=prefs()
    this.mix=new Mixer()
    this.eva=new Eva(this)
    this.stack=[]
    this.message=''
    this.warning=false
    this.messageUntil=0
    this.answer=-1
    this.spin=0
    this.zoomed=false
    this.keys=new Set()
    this.pads=new Set()
    this.choices=[]
    this.tour=options.tour
    this.position=0
    this.intro=options
    this.input=null
    this.showStats=options.stats===true
    this.talking=0
    // Headset only. The clipboard is the pause menu. Everything else lives on the office PC.
    this.clipboard=false
    this.cabinet=-1
    this.gone=-1
    this.after=null
  }
  get panel(){return this.stack.at(-1)}
  get paused(){return this.tour||(!this.host?.xr||this.clipboard)&&this.stack.some(p=>modesThatPause.has(p.id))}
  init(host){
    this.host=host
    this.s=host.store
    this.book=new Book(this.s)
    const campaign=this.s.campaign
    if(!this.tour){
      const saved=slot(campaign)
      this.eva.welcome=!saved
      if(saved && !this.book.accept(saved)){
        this.book.blocked=true
        this.message='Saved game could not be read. Use Restart to replace it.'
        this.messageUntil=10
      }
    }
    this.electronics=new Electronics(host)
    this.ui.attach(this)
    this.applySettings()
    this.notes=new Notes(this)
    this.notes.labels()
    this.setScene()
    if(this.intro.year===1988 && !this.tour && this.s.a.start_year!==1988 && campaign.id==='career')this.show('restart',{...campaign,year:1988})
    const hide=()=>{
      this.save()
      this.releaseInputs()
      this.away=true
      this.soundRoom()
    }
    const show=()=>{if(!document.hidden){this.away=false;this.refresh()}}
    document.addEventListener('visibilitychange',()=>document.hidden?hide():show())
    window.addEventListener('pagehide',hide)
    window.addEventListener('pageshow',show)
    window.addEventListener('blur',()=>{this.blurred=true;this.releaseInputs();this.soundRoom()})
    window.addEventListener('focus',()=>{this.blurred=false;this.soundRoom()})
    window.addEventListener('online',()=>this.mix.missing.clear())
  }
  soundRoom(){
    // A headset may own focus while its mirror window is blurred.
    const visible=this.host.xr?this.host.xr.visible:!this.blurred
    const on=Boolean(visible&&!this.away&&!document.hidden&&(this.tour||!this.paused))
    if(!on){
      if(this.cd)this.track('',false)
      this.eva.clear()
    }
    this.mix.inside(on)
  }
  releaseInputs(){
    this.keys.clear()
    this.pads.clear()
    this.ui.xrButton=null
    this.game?.release()
    this.gate=true
  }
  setScene(){
    this.resetMedia()
    this.mix.reset(true)
    this.senses=null
    this.previousMotor=this.s.a.motor
    this.previousPlay=0
    this.chain=null
    this.chooser=''
    this.zoomed=false;this.spin=0;this.answer=-1
    this.present=null
    this.stack=[]
    this.clipboard=false;this.gone=-1;this.after=null
    this.host.controls[18]=this.tour?1:0
    this.lastRealm=-1
    const {a}=this.s
    if(this.tour){this.station(0);return}
    // The save holds the cartridge and best scores. A live cabinet run exists only in this tab.
    if(a.hand===H.CONSOLE&&a.playing)this.s.act(A.PAUSE)
    this.host.go(a.mode===M.ARCADE?3:0)
    if(a.phase>=P.CLOSED)this.goto('report')
    else if(a.mode===M.ARCADE&&!this.host.xr)this.goto('games')
    else this.refresh()
    this.electronics.update(true)
    if(!this.tour)this.save()
  }
  switch(campaign,resume){
    const same=this.s.campaign.id===campaign.id
    if(!same)this.save()
    const next=byId(campaign.id)
    this.s.start(next,{year:campaign.year})
    this.book=new Book(this.s)
    this.message=''
    if(resume&&!this.book.accept(slot(next))) {
      this.book.blocked=true
      this.toast('That save could not be read. Choose a new game to replace it.',true)
    }
    this.tour=false
    this.setScene()
    this.mix.play('door')
    const query=new URLSearchParams({mode:next.id})
    history.replaceState(null,'','play.html?'+query)
  }
  save(tell=false) {
    if(this.tour || !this.book)return
    const ok=this.book.save()
    if(tell)this.toast(ok?'Saved on this device':'Cannot save here. Use Export save.',!ok)
  }
  export(){
    const data=this.book.snapshot()
    download(new Blob([JSON.stringify(data)],{type:'application/json'}),'rewind-'+data.id+'-'+data.summary.year+'.json')
    this.toast('Exported '+data.id+' save')
  }
  import(){
    const picker=document.createElement('input')
    picker.type='file';picker.accept='application/json,.json'
    picker.onchange=async()=>{
      const file=picker.files[0]
      if(!file)return
      try{
        if(file.size>400000)throw Error()
        const data=JSON.parse(await file.text())
        if(data.id!==this.s.campaign.id){this.toast('Switch to the matching mode before importing.',true);return}
        if(!window.confirm('Replace your current '+this.s.campaign.name+' shift with this file?'))return
        if(!this.book.accept(data))throw Error()
        this.book.blocked=false
        this.setScene()
        this.toast('Shift restored')
      }catch{this.toast('This file is not a valid save for the current shift.',true)}
    }
    picker.click()
  }
  async leave(){
    this.save()
    this.track('',false)
    this.mix.inside(false)
    if(this.host.xr)await this.host.exit()
    location.href='./'
  }
  applySettings(){
    const p=this.settings,h=this.host
    if(h.seated!==p.seated||h.tall!==p.tall/100){h.seated=p.seated;h.tall=p.tall/100;h.calibrated=false}
    h.arm=p.arm/100
    h.controls[0]=p.height/100
    h.controls[1]=[0,1.6,3.3,5][p.reach]
    h.controls[5]=+p.smooth
    h.controls[6]=p.turn
    h.maxScale=[.86,1.4,2][p.quality]??1.4
    h.resize()
    document.body.classList.toggle('large',p.large)
    this.mix.set(p.volume,p.rain,p)
    this.samplerLevel()
  }
  // The host has measured the player. Runs inside a frame, before the shop is placed around them.
  fitted(metres){
    const tall=Math.max(-40,Math.min(60,Math.round(metres*100)))
    this.host.tall=tall/100
    this.set('tall',tall)
    this.toast('Fitted. Your eyes are at the right height for the counter.')
  }
  set(key,val){
    this.settings[key]=val
    write('settings',this.settings)
    this.applySettings()
    this.refresh()
  }
  // Settings the game changes by itself.
  keep(){write('settings',this.settings)}
  hush(){this.messageUntil=0;this.message='';this.ui.notify(this)}
  // Hand tracking, with no controllers to squeeze.
  get bare(){return Boolean(this.host.xr&&[...this.host.xr.session.inputSources??[]].some(s=>s.hand))}
  // Looking after a tape plays a rising tune, one note a step, and ends with a flourish if nothing was skipped.
  handled(n,id){
    if(this.chain?.id!==id)this.chain={id,n:0}
    if(steps.has(n))this.mix.chime(this.chain.n++,.24)
    else if((n===N.FILED||n===N.PARKED)&&this.chain.n>2){
      this.mix.flourish('perfect')
      for(const hand of [0,1])this.host.haptic(.5,60,hand)
      this.chain=null
    }else if(n===N.FILED)this.mix.chime(4,.26)
  }
  // The right film, a stamped card, a paid bill, and now and then a present.
  rung(n){
    const {a,members}=this.s
    if(n===N.SCANNED||n===N.CORRECT){
      this.mix.flourish('match',Math.max(0,a.streak-(n===N.CORRECT?1:0)))
      for(const hand of [0,1])this.host.haptic(.55,45,hand)
    }else if(n===N.MEMBER)this.mix.chime(3,.2)
    else if((n===N.PAID||n===N.REFUSED)&&members[a.guest]?.visits===giftAt){
      this.mix.flourish('gift')
      return people[a.guest].name+' left you something: '+stories[a.guest].gift.toLowerCase()+'. It’s going on the shelf behind you.'
    }
  }
  toast(str,bad=false){
    if(!str)return
    this.message=str
    this.warning=bad
    this.messageUntil=this.host.time+(bad?4:2.7)
    this.ui.notify(this)
  }
  refresh(){
    const {a}=this.s
    const key=[a.target,a.guest,a.day,a.tonight,a.phase,a.orders,a.sorted,a.mode].join('/')
    if(key!==this.chooser){
      this.chooser=key
      this.choices=options(this.s)
      for(let i=0;i<3;i++){
        const id=this.choices[i]?.id??-1
        this.host.controls[i+7]=this.tour?-1:id
        if(id>=0)this.electronics.cover(id)
      }
    }
    this.quick=available(this).filter(Boolean)
    if(!this.panel)this.clipboard=false
    this.soundRoom()
    this.sheet=this.panel?menu(this):null
    this.ui.render(this)
  }
  show(id,arg) {
    if(id==='ask')this.answer=-1
    if(id==='menu'){
      this.save()
      if(this.message&&!this.warning)this.hush()
    }
    const old=this.panel
    if(!old||old.id!==id||old.arg!==arg)this.stack.push({id,arg,page:0,query:''})
    this.refresh()
  }
  goto(id,arg){
    this.stack=[]
    if(id==='guide'){this.refresh();return}
    this.show(id,arg)
  }
  back(){
    if(this.media){this.closeMedia();return}
    this.stack.pop()
    this.refresh()
  }
  close(){
    if(this.media){this.closeMedia();return}
    this.stack=[]
    this.refresh()
  }
  // B, Y or a palm turned to the face. Whatever the office PC was showing is still there afterwards.
  board(){
    if(this.clipboard){this.close();return}
    if(this.media)this.closeMedia()
    this.stack=[]
    this.clipboard=true
    this.host.controls[12]=1
    this.show('menu')
  }
  get fetch(){return fetching(this)}
  toggle(){
    if(this.host.xr){this.board();return}
    if(this.media||this.panel)this.close()
    else this.show('guide')
  }
  use(choice){
    if(!choice||typeof choice.run!=='function')return
    this.mix.unlock()
    this.mix.play('button',.36)
    this.host.haptic(.17,17)
    choice.run()
  }
  act(op,x=0,y=0){
    if(this.tour)return false
    const {s}=this,{a}=s
    const was=a.phase,oldGuest=a.guest,prev=a.selected
    const item=a.selected,status=s.stock[item]?.status
    const n=s.act(op,x,y)
    // The final fraction of a short reel can run out before the first frame after REW.
    if(n===N.WINDING)this.previousMotor=1
    const bad=!!warnings[n]
    if(!bad)this.handled(n,item>=0?item:x)
    this.mix.action(op,n,x)
    this.host.haptic(bad?.15:n===N.PAID?.76:.48,bad?100:n===N.PAID?70:37)
    let info=bad?warnings[n]:feedback[n]
    if(n===N.NO_MATCH)info=s.catalog[op===A.CHOOSE?x:prev].title+' · '+(a.attempts===1?'Two tries left':'Last try')+(a.hints===15?'. Check the clues.':'. Ask for a clue.')
    if(n===N.PAID)info=cash(a.last_total)+' paid · Receipt ready'
    if(n===N.PICKED)info=s.catalog[a.selected].title+' · '+s.catalog[a.selected].rating
    if(n===N.CHECKED)info=s.stock[a.selected].damage?'Damage found. Use the repair kit.':'No damage found'
    if(n===N.SOLD)info=products[x]+' added'
    if(n===N.GUMBALL)info=['Blue raspberry','Cherry','Lemon','Sour apple','Mystery grape'][a.butter]+' • 25¢'
    if(n===N.FIXED&&s.stock[a.selected]?.damage)info='Mechanism fixed. Clean the media next.'
    if(n===N.GAME)info='Score recorded'
    if(n===N.CORRECT&&a.mode===M.NIGHTMARE)info=cursed[a.spooky-1]?.solved
    if(n===N.ARRIVED||n===N.ASKED||oldGuest!==a.guest||a.phase!==was||bad)this.talking=2.9
    if(op===A.ASK||op===A.NEXT)this.answer=-1
    if(prev!==a.selected || a.hand>H.OUTSIDE || n===N.SEALED){this.zoomed=false;this.spin=0}
    if(op===A.SCAN||op===A.CHOOSE){this.zoomed=false;this.spin=0}
    const special=bad?'':this.rung(n)
    if(special)this.present={at:this.host.time+(n===N.PAID?1.2:.2),text:special}
    // Whatever the last message was about is over once the shop moves on.
    if(info)this.toast(info,bad)
    else if(a.phase!==was)this.hush()
    if(a.phase!==was||checkpoints.has(n)||op===A.SELL&&!bad||op===A.REWIND&&n===N.BROKEN)this.save()
    else this.book.dirty=true
    this.electronics.update(true)
    if(n===N.PLAYING && a.hand===H.CONSOLE){
      this.startGame(Math.max(0,games.findIndex(m=>m.title===s.catalog[a.selected].title)))
    }else if(framesThatOpen.has(n)||a.phase>=P.CLOSED){
      this.resetMedia()
      this.goto('report')
    }else if(a.phase!==was || n===N.ARRIVED || n===N.BEGUN || n===N.FILED || n===N.CORRECT || n===N.DOWN || n===N.WORLD || n===N.FOUND){
      this.goto('guide')
    }else this.refresh()
    this.eva.react(n,op===A.CHOOSE?x:prev,status)
    return !bad
  }
  choose(id,force=false) {
    const {s}=this,{a}=s
    if(a.mode===M.CHALLENGE && !force){this.act(A.CHOOSE,id);return}
    if(this.act(A.PICK,id)){
      if(force && !a.realm && !this.host.xr)this.host.go(0)
      this.goto('guide')
    }
  }
  file(id) {
    const m=this.s.titles[id]
    if(m)this.act(A.SHELVE,m.genre,m.rank)
  }
  recover(id){
    if(this.s.stock[id].status===S.STOLEN && !this.s.has(11)){this.show('upgrade',11);return}
    this.act(A.TRACK,id)
  }
  load(id){
    const {a,stock}=this.s,t=stock[a.selected]
    if(!t)return
    const valid={vcr:F.VHS,dvd:F.DVD,console:F.GAME,deck:F.VHS}
    if(t.format!==valid[id]){this.toast(warnings[N.BAD_FORMAT],true);return}
    if(this.act(A.LOAD,id==='deck'?H.REWINDER:id==='console'?H.CONSOLE:H.PLAYER))this.goto('guide')
  }
  zoom(){this.zoomed=!this.zoomed;this.spin=0;this.close()}
  flip(){this.spin=this.spin===0?Math.PI:0;this.refresh()}
  travel(i){
    if(this.s.a.realm)return this.toast('Follow the clue on the tape first.',true)
    this.host.go(i)
    this.zoomed=false
    this.mix.play('doorClose',.21)
    this.close()
  }
  turn(dir){this.host.turn(dir);this.close()}
  station(i){
    this.position=(i+stationTour.length)%stationTour.length
    const id=stationTour[this.position]
    this.tourPoint={name:layout.stations[id].name,text:tourText[id],n:this.position+1,total:stationTour.length}
    this.host.go(id)
    this.refresh()
  }
  changedXR(active){
    this.releaseInputs()
    this.eva.clear()
    this.mix.hush()
    this.mix.stopEffects()
    if(this.media)this.closeMedia()
    this.host.controls[12]=1
    this.clipboard=false
    this.gone=-1
    this.after=null
    this.ui.immersive(active)
    this.stack=[]
    if(this.s.a.phase>=P.CLOSED)this.show('report')
    else this.refresh()
  }
  async vr() {
    try{
      this.mix.unlock()
      if(this.host.xr)await this.host.exit()
      else await this.host.enter()
    }catch(error){this.toast(error.message,true)}
  }
  error(error){this.ui.error(error)}
}
