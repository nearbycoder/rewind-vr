// Playback only. Every source comes from the project's original Sound recordings.
import files from '../../public/sounds/manifest.json' with {type:'json'}
import { Note as N, Action as A, Hand as H, Upgrade as U } from '../../content/contract.js'
import { Air } from './air.js'
import { Radio } from './radio.js'

const sounds = {
  [N.PICKED]:'pickup', [N.OPENED]:'unlatch', [N.REMOVED]:'click', [N.CHECKED]:'button',
  [N.FIXED]:'repair', [N.LOADED]:'insert', [N.WINDING]:'button', [N.EJECTED]:'eject',
  [N.PLAYING]:'crt', [N.PAUSED]:'button', [N.PACKED]:'putdown', [N.SEALED]:'latch',
  [N.FILED]:'shelve', [N.ASKED]:'key', [N.VERIFIED]:'card', [N.WAIVED]:'key',
  [N.MEMBER]:'card', [N.SCANNED]:'reader', [N.SOLD]:'candy', [N.PAID]:'drawer',
  [N.ARRIVED]:'door', [N.REFUSED]:'doorClose', [N.SORTED]:'shelve', [N.FEATURED]:'click',
  [N.QUOTED]:'key', [N.DEAL]:'coin', [N.BOUGHT]:'coins', [N.PRICED]:'key',
  [N.CHANGED]:'key', [N.UPGRADED]:'power', [N.STOCKED]:'putdown', [N.EVENT]:'coinSlot',
  [N.TRACKED]:'phone', [N.CLOSED]:'doorClose', [N.BEGUN]:'power', [N.RESOLVED]:'key',
  [N.POPPED]:'popcorn', [N.GUMBALL]:'gum', [N.CALLED]:'answer', [N.ONLINE]:'modem',
  [N.POWER]:'power', [N.CAMERA]:'tracking', [N.FOUND]:'tracking', [N.WATCHED]:'tracking',
  [N.WORLD]:'thunder', [N.HIGH_SCORE]:'arcade', [N.DECORATED]:'power', [N.DOWN]:'putdown', [N.PARKED]:'putdown',
  [N.DECLINED]:'doorClose', [N.CORRECT]:'reader', [N.GAME]:'coin', [N.SET]:'button',
  [N.REWOUND]:'brake', [N.STOPPED]:'clunk', [N.WON]:'doorClose'
}
// Where each machine stands in the shop, in metres, and how far its sound carries. A cue without a place is
// heard at the clerk's working hand.
const deck=[-.57,1.05,-.36],vcr=[-.75,1.05,-.79],till=[.84,1.1,-.67],door=[0,1.7,-9.6]
const fallback={unlatch:'open',latch:'close',reader:'scan',brake:'clunk'}
const scanner=[.35,1.1,-.35]
const spots = {rewind:deck,coast:deck,brake:deck,clunk:deck,eject:deck,insert:deck,crt:vcr,tracking:vcr,drawer:till,drawerClose:till,coins:till,
  receipt:till,scan:scanner,reader:scanner,error:till,popcorn:[5.36,1.3,-2.06],pop:[5.36,1.3,-2.06],gum:[5.29,1,-1.12],phone:[1.37,1,-.37],
  answer:[1.37,1.1,-.37],hangup:[1.37,1,-.37],modem:[1.35,1,-.8],door,doorClose:door,rain:[0,2.2,-9.9],thunder:[3,6,-16],
  arcade:[5.1,1.4,.87],coinSlot:[5,.9,.87]}
const carry={door:4,doorClose:3.2,phone:2,popcorn:2.4,arcade:2.2,rain:5.5,thunder:14,modem:1.6}
// Machines always sound the same. Things moved by hand never quite do.
const steady=new Set(['rewind','rain','thunder','modem','phone','scan','reader','coast','brake','arcade','crt','error'])
// Pitch in hertz, size of the mouth and syllables a second, in customer order. The couple take turns.
const voices=[[176,1.1,6.4],[208,1.06,4.6],[121,.98,4.4],[138,.94,5.4],[187,1.12,6.8],[226,1.16,5.8],[116,.95,5.9],[205,1.08,6],[196,1.1,4.3],[101,.9,3.8],[86,.86,3.7],[214,1.12,4.2]]
const mouths=[[730,1090],[570,840],[300,870],[530,1840],[270,2290],[660,1720],[440,1020]]
const noise=()=>Math.random()*2-1

export class Mixer {
  constructor() {
    this.volume=.78
    this.talk=true
    this.ambience=.46
    this.music=.4
    this.clerk=1
    this.effects=1
    this.radio=new Radio(this)
    this.shots=new Set()
    this.epoch=0
    this.missing=new Map()
    this.loaded=new Map()
    this.loops=new Map()
    this.cues=new Map()
    this.room=false
    this.air=new Air(this)
    this.enabled=false
    this.silent=false
    // Where the listener is, and where a cue with no place of its own comes from.
    this.ear=[0,1.57,.5]
    this.hand=null
    this.headset=false
  }
  get audible(){return Boolean(this.enabled&&this.room&&this.volume)}
  unlock() {
    this.started=true
    if (!window.AudioContext || this.silent || document.hidden) return
    try {
      if (!this.ctx) {
        this.ctx=new AudioContext({latencyHint:'interactive'})
        this.master=this.ctx.createGain()
        this.master.gain.value=this.volume
        this.bus=this.ctx.createGain()
        this.bus.gain.value=this.effects
        this.bus.connect(this.master)
        // Nothing is ever loud enough to clip, however many tapes are dropped at once.
        const limit=this.ctx.createDynamicsCompressor()
        limit.threshold.value=-9;limit.ratio.value=8;limit.attack.value=.002;limit.release.value=.12
        this.master.connect(limit).connect(this.ctx.destination)
        this.echo()
        this.enabled=true
        if(!this.room)this.ctx.suspend().catch(()=>{})
      }
      if(this.room){
        if(this.ctx.state==='suspended'||this.ctx.state==='interrupted')this.ctx.resume().catch(()=>{})
        this.loop('rain',this.ambience>0)
      }
    } catch { this.silent=true }
  }
  // The sound of the room itself: a low ceiling, carpet, and shelves full of plastic.
  echo(){
    const c=this.ctx,rate=c.sampleRate,data=c.createBuffer(2,Math.round(rate*.55),rate)
    for(let ch=0;ch<2;ch++){
      const out=data.getChannelData(ch)
      let soft=0
      for(let i=0;i<out.length;i++){
        const t=i/rate
        soft+=(noise()-soft)*(.62-.42*Math.min(1,t/.4))
        out[i]=t<.007?0:soft*Math.exp(-t*11.5)
      }
      for(const [ms,level] of [[9,.6],[14.5,.42],[21,.38],[33,.24]])out[Math.round((ms+ch*1.7)*rate/1000)]+=level
    }
    const room=c.createConvolver(),level=c.createGain()
    room.buffer=data
    level.gain.value=.24
    this.wet=c.createGain()
    this.wet.connect(room).connect(level).connect(this.bus)
  }
  // Connects something to the room at a place. Without one it plays straight into the ears.
  place(node,at,reach=1.1,wet=.5,bus=this.bus){
    if(!at){node.connect(bus);return null}
    const c=this.ctx,p=c.createPanner()
    p.panningModel=this.headset?'HRTF':'equalpower'
    p.distanceModel='inverse'
    p.refDistance=reach
    p.rolloffFactor=.9
    this.move(p,at)
    node.connect(p).connect(bus)
    if(wet){
      const send=c.createGain()
      // Far things are heard mostly by way of the walls.
      send.gain.value=wet*Math.min(1.6,.5+Math.hypot(...at.map((v,i)=>v-this.ear[i]))*.16)
      p.connect(send).connect(this.wet)
    }
    return p
  }
  move(p,[x,y,z]){
    if(p.positionX){p.positionX.value=x;p.positionY.value=y;p.positionZ.value=z}
    else p.setPosition(x,y,z)
  }
  // The head, once a frame. `q` is its rotation.
  listen(at,q){
    if(!this.enabled||!at.every(Number.isFinite))return
    this.ear=at
    const l=this.ctx.listener,[x,y,z,w]=q
    const ahead=[-2*(x*z+w*y),-2*(y*z-w*x),-(1-2*(x*x+y*y))],up=[2*(x*y-w*z),1-2*(x*x+z*z),2*(y*z+w*x)]
    if(l.positionX){
      ;['X','Y','Z'].forEach((k,i)=>{l['position'+k].value=at[i];l['forward'+k].value=ahead[i];l['up'+k].value=up[i]})
    }else{l.setPosition(...at);l.setOrientation(...ahead,...up)}
  }
  // Keep scheduled one-shots too. An old phone hang-up or chime must not sound in the next game.
  track(source){
    this.shots.add(source)
    source.onended=()=>this.shots.delete(source)
    return source
  }
  // A suspended context freezes its clock. Cancel even the tail of a fade before pausing,
  // so it can't play alongside a new copy when the clock starts again.
  fade(source,gain,seconds){
    const now=this.ctx.currentTime
    if(gain.cancelAndHoldAtTime)gain.cancelAndHoldAtTime(now)
    else gain.cancelScheduledValues(now)
    gain.setTargetAtTime(0,now,seconds/5)
    this.track(source).stop(now+seconds)
  }
  // Short soft knocks made on the spot: shoes on carpet, a glove on the counter.
  tap(kind,at,volume){
    if(!this.audible||!this.effects||volume<.004)return
    const c=this.ctx,now=c.currentTime,step=kind==='step'
    this.grain??=(()=>{const b=c.createBuffer(1,c.sampleRate*.2,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=noise();return b})()
    const rub=c.createBufferSource(),tone=c.createBiquadFilter(),env=c.createGain(),out=c.createGain()
    rub.buffer=this.grain
    rub.playbackRate.value=.8+Math.random()*.4
    tone.type='lowpass'
    tone.frequency.value=(step?430:880)*(.85+Math.random()*.3)
    env.gain.setValueAtTime(0,now)
    env.gain.linearRampToValueAtTime(step?1.5:1.1,now+.006)
    env.gain.exponentialRampToValueAtTime(.001,now+(step?.11:.07))
    const body=c.createOscillator(),low=c.createGain()
    body.frequency.setValueAtTime(step?92:168,now)
    body.frequency.exponentialRampToValueAtTime(step?52:96,now+.07)
    low.gain.setValueAtTime(step?.75:.9,now)
    low.gain.exponentialRampToValueAtTime(.001,now+(step?.09:.075))
    rub.connect(tone).connect(env).connect(out)
    body.connect(low).connect(out)
    out.gain.value=volume
    this.place(out,at,1.2,.45)
    this.track(rub).start(now,Math.random()*.08,.15);this.track(body).start(now);body.stop(now+.15)
  }
  // A small struck bar, like the display cabinet of a toy shop. `step` climbs a scale that has no wrong notes,
  // so a job done in the right order plays a tune.
  chime(step,volume=.3,at=null,wait=0){
    if(!this.audible||!this.effects)return
    const c=this.ctx,now=c.currentTime+wait,out=c.createGain(),n=Math.max(0,Math.round(step))
    const f=392*2**(([0,2,4,7,9][n%5]+12*Math.floor(n/5))/12)
    for(const [times,level,length] of [[1,1,.75],[2,.24,.4],[2.76,.17,.16],[5.4,.06,.07]]){
      const o=c.createOscillator(),env=c.createGain()
      o.frequency.value=f*times
      env.gain.setValueAtTime(0,now)
      env.gain.linearRampToValueAtTime(level,now+.004)
      env.gain.exponentialRampToValueAtTime(.0008,now+length)
      o.connect(env).connect(out)
      this.track(o).start(now);o.stop(now+length+.02)
    }
    out.gain.value=volume*.5
    this.place(out,at??this.hand,1.3,.8)
  }
  // The little tunes for something worth celebrating, and one for something that was not it.
  flourish(kind,lift=0){
    const tunes={match:[[0,0],[2,.085],[4,.17],[7,.27]],perfect:[[4,0],[5,.07],[7,.14],[9,.21],[12,.33]],gift:[[2,0],[5,.16],[4,.32],[7,.48],[9,.7]],open:[[0,0],[3,.12],[5,.24]]}
    for(const [note,wait] of tunes[kind]??[])this.chime(note+Math.min(5,lift),.34,null,wait)
  }
  // Each regular keeps their own wordless voice. Their written dialogue stays up when Eva speaks.
  // Returns how many seconds they go on for.
  speak(who,text,at){
    const v=voices[who]
    this.hush()
    if(!v||!text)return 0
    const words=String(text).split(/\s+/).slice(0,17),syllables=[]
    words.forEach((word,i)=>{
      const n=Math.min(3,word.match(/[aeiouy]+/gi)?.length||1)
      for(let k=0;k<n;k++)syllables.push({code:word.charCodeAt(k%word.length)+k*7,gap:k===n-1?(/[.!?…,]/.test(word)?.2:.035):0,ask:i>words.length-3&&text.includes('?')})
    })
    const [pitch,size,pace]=v
    let total=0
    for(const s of syllables)total+=1/pace*.72+s.gap
    if(!this.audible||!this.talk||this.line)return total
    const c=this.ctx,out=c.createGain(),buzz=c.createOscillator(),one=c.createBiquadFilter(),two=c.createBiquadFilter(),a=c.createGain(),b=c.createGain(),env=c.createGain()
    buzz.type='sawtooth'
    one.type=two.type='bandpass'
    one.Q.value=5;two.Q.value=8
    a.gain.value=1;b.gain.value=.55
    env.gain.value=0
    buzz.connect(one).connect(a).connect(env);buzz.connect(two).connect(b).connect(env)
    env.connect(out)
    out.gain.value=.4
    const p=this.place(out,at,1.25,.4,this.master)
    let t=c.currentTime+.05
    const start=t
    syllables.forEach((s,i)=>{
      const long=1/pace*.72,f=mouths[s.code%mouths.length],partner=who===7&&Math.floor(i/6)%2,base=partner?131:pitch
      const tune=base*(1+.13*Math.sin(i*1.9+s.code)+(s.ask?.22:0)-.1*i/syllables.length)
      buzz.frequency.setTargetAtTime(tune,t,.018)
      one.frequency.setTargetAtTime(f[0]*(partner?.95:size),t,.016)
      two.frequency.setTargetAtTime(f[1]*(partner?.95:size),t,.02)
      env.gain.setTargetAtTime(.75+.25*Math.sin(s.code),t,.012)
      env.gain.setTargetAtTime(s.gap>.1?0:.08,t+long*.68,.02)
      t+=long+s.gap
    })
    env.gain.setTargetAtTime(0,t,.02)
    buzz.start(start);buzz.stop(t+.2)
    this.voice={buzz,out,p}
    this.radio.level(.04)
    buzz.onended=()=>{if(this.voice?.buzz===buzz){this.voice=null;this.radio.level()}}
    return t-start
  }
  hush(){
    if(!this.voice)return
    this.fade(this.voice.buzz,this.voice.out.gain,.04)
    this.voice=null
    this.radio.level()
  }
  // A close, dry aside from the other clerk. Never queue a missed line behind a slow download.
  async say(id){
    if(!this.audible||!this.clerk||this.line)return
    const c=this.ctx,line=this.line={},at=performance.now()
    let data=this.get(id)
    if(data instanceof Promise)data=await data
    if(this.line!==line)return
    if(!data||performance.now()-at>420||c.state!=='running'){this.line=null;return}
    this.hush()
    const source=line.source=c.createBufferSource(),gain=line.gain=c.createGain()
    source.buffer=data
    gain.gain.value=this.clerk
    source.connect(gain).connect(this.master)
    this.radio.level(.035)
    source.onended=()=>{if(this.line===line){this.line=null;this.radio.level(.22)}}
    source.start(c.currentTime+.055)
  }
  quiet(){
    const line=this.line
    this.line=null
    if(line?.source){
      this.fade(line.source,line.gain.gain,.045)
      this.radio.level()
    }
  }
  // A media element, such as the CD player, heard from where it stands.
  route(element,at){
    if(!this.enabled||element.routed)return
    try{this.place(this.ctx.createMediaElementSource(element),at,1.8,.5);element.routed=true}catch{}
  }
  set(volume,ambience=this.ambience,settings={}) {
    const level=n=>Math.max(0,Math.min(1,n))
    this.volume=level(volume)
    this.ambience=level(ambience)
    this.effects=level(settings.effects??this.effects)
    this.music=level(settings.music??this.music)
    this.clerk=level(settings.clerk??this.clerk)
    this.talk=settings.voices??this.talk
    if(!this.enabled)return
    const now=this.ctx.currentTime
    this.master.gain.setTargetAtTime(this.volume,now,.01)
    this.bus.gain.setTargetAtTime(this.effects,now,.01)
    if(!this.volume){this.reset();return}
    if(!this.talk)this.hush()
    if(!this.clerk)this.quiet()
    else this.line?.gain?.gain.setTargetAtTime(this.clerk,now,.015)
    if(!this.music)this.radio.stop()
    else this.radio.level()
    if(!this.effects)this.stopEffects()
    if(!this.ambience)this.air.reset()
    this.loop('rain',this.ambience>0)
    const rain=this.loops.get('rain')?.gain
    if(rain)rain.gain.setTargetAtTime(this.ambience,now,.09)
  }
  // Failed downloads get a breather too. Never ask for a missing loop every headset frame.
  unavailable(id){return this.missing.has(id)&&this.missing.get(id)>performance.now()}
  get(id) {
    if(!files[id]||this.unavailable(id))return null
    if(!this.loaded.has(id)) {
      const task=fetch('sounds/'+files[id]).then(res=>{
        if(!res.ok)throw Error(id)
        return res.arrayBuffer()
      }).then(data=>this.ctx.decodeAudioData(data)).then(buffer=>{
        // Once decoded, start on the input frame even if drawing both eyes blocks the next task.
        this.loaded.set(id,buffer)
        return buffer
      }).catch(()=>{
        this.loaded.delete(id)
        this.missing.set(id,performance.now()+30000)
        // If a primed effect fails, decode its original while the clerk is still reading
        // the case. Waiting for the scan itself can leave the beep too late to play.
        if(fallback[id]&&this.audible&&this.effects)this.get(fallback[id])
        return null
      })
      this.loaded.set(id,task)
    }
    return this.loaded.get(id)
  }
  async play(id, volume=1, wait=0, holder=null, at=null) {
    const weather=id==='rain'||id==='thunder'
    if(!files[id]||!this.audible||!(weather?this.ambience:this.effects))return
    const c=this.ctx,start=c.currentTime+wait,epoch=this.epoch
    if(!holder && (this.cues.get(id)??-5)>start-.052)return
    this.cues.set(id,start)
    // Taken now, because the hand will have moved on by the time a first sample has loaded.
    const from=at??spots[id]??this.hand
    let data=this.get(id)
    if(data instanceof Promise)data=await data
    if(!data&&fallback[id]&&epoch===this.epoch){
      data=this.get(fallback[id])
      if(data instanceof Promise)data=await data
    }
    if(holder?.done||(!holder&&epoch!==this.epoch)||!this.audible)return
    if(!data){if(holder)this.loops.delete(id);return}
    if(!holder&&c.currentTime-start>.3)return
    const when=Math.max(start,c.currentTime),source=c.createBufferSource(),gain=c.createGain()
    source.buffer=data
    if(!steady.has(id))source.playbackRate.value=.955+Math.random()*.09
    if(id==='rain'){
      const glass=this.wet_glass=c.createBiquadFilter()
      glass.type='lowpass';glass.frequency.value=900;glass.Q.value=.3
      source.connect(glass).connect(gain)
    }else source.connect(gain)
    this.place(gain,from,carry[id]??1.1,id==='rain'?0:.5,weather?this.master:this.bus)
    if(holder){
      source.loop=id!=='coast'
      holder.source=source
      holder.gain=gain
      gain.gain.setValueAtTime(0,when)
      gain.gain.linearRampToValueAtTime(id==='rain'?this.ambience:id==='coast'?.92:.75,when+(id==='rain'?.95:.045))
    }else{
      gain.gain.value=volume
      this.track(source)
    }
    source.start(when,id==='coast'?Math.min(data.duration,(holder?.offset??0)+when-start):0)
  }
  loop(id,on,at=null,offset=0) {
    const active=this.loops.get(id)
    on=Boolean(on&&this.audible&&(id==='rain'?this.ambience:this.effects))
    if(Boolean(active)===on)return
    if(on){
      if(this.unavailable(id))return
      const holder={done:false,offset}
      this.loops.set(id,holder)
      this.play(id,1,0,holder,at)
    } else {
      this.loops.delete(id)
      active.done=true
      if(active.gain)this.fade(active.source,active.gain.gain,.075)
    }
  }
  stopEffects(){
    this.epoch++
    this.cues.clear()
    this.loop('rewind',false)
    this.loop('coast',false)
    for(const source of this.shots){source.stop();source.disconnect()}
    this.shots.clear()
  }
  reset(newGame=false){
    this.hush()
    this.quiet()
    this.radio.stop(newGame)
    if(!newGame)this.loop('rain',false)
    this.air.reset()
    this.stopEffects()
  }
  inside(on) {
    if(this.room===on)return
    this.room=on
    if(!on){
      this.reset()
      this.ctx?.suspend().catch(()=>{})
    }else{
      this.ctx?.resume().catch(()=>{})
      this.loop('rain',true)
    }
  }
  // The deck advances 8 (or 16 with the upgrade) per tenth in Store.deck_step. Enter the
  // recorded run-down at the right point even for a short tape, then catch at the actual zero.
  frame(a,position,radio) {
    if(!this.audible)return
    // Give the scanner and latches a head start while the player reads the request.
    if(this.effects&&!this.casesReady&&(a.target>=0||a.selected>=0)){
      this.casesReady=true
      for(const id of ['reader','unlatch','latch'])this.get(id)
    }
    this.radio.update(radio)
    this.loop('rain',true)
    const winding=a.motor&&a.power,at=a.hand===H.PLAYER?vcr:deck
    const left=Math.ceil(position/(a.upgrades&(1<<U.DECK)?16:8))/10
    this.loop('rewind',winding,at)
    this.loop('coast',winding&&left<=1,at,1-left)
    const motor=this.loops.get('rewind')
    if(motor?.source&&position!==motor.position){
      motor.position=position
      const now=this.ctx.currentTime
      const rate=left<=1?.65+.65*left:.84+.78*(1-position/240)
      motor.source.playbackRate.setTargetAtTime(rate,now,.05)
      if(left<=1)motor.gain.gain.setTargetAtTime(.17+.16*left,now,.06)
    }
  }
  brake(hand){
    this.loop('rewind',false)
    this.loop('coast',false)
    this.play('brake',.9,0,null,hand===H.PLAYER?vcr:deck)
  }
  action(op,note,arg) {
    let id=sounds[note]??'error'
    if (note===N.SOLD) id=['candy','soda','pop','putdown','putdown'][arg]
    if (note===N.FIXED && arg===1) id='splice'
    if (op===A.POWER&&note===N.RESOLVED) id='power'
    if (note===N.ARRIVED) {
      // The bells ring when the door really opens.
      this.play('drawerClose',.5)
      return
    }
    if((note===N.WINDING||note===N.LOADED&&arg===H.REWINDER)&&this.audible&&this.effects){
      for(const part of ['rewind','coast','brake'])this.get(part)
    }
    this.play(id,id==='error'?.43:.8)
    if(note===N.PAID)this.play('receipt',.81,.38)
    if(note===N.CALLED)this.play('hangup',.64,2.87)
  }
  game(cue){
    if(cue) this.play(({coin:'coin',hit:'error',win:'coins',lose:'clunk',bonus:'arcade',move:'click',action:'button'})[cue],cue==='move'?.13:.48)
  }
}
