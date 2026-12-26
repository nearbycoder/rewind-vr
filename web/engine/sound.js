// Playback only. Every source comes from the project's original Sound recordings.
import files from '../../public/sounds/manifest.json' with {type:'json'}
import { Note as N, Action as A } from '../../content/contract.js'
import { Air } from './air.js'

const sounds = {
  [N.PICKED]:'pickup', [N.OPENED]:'open', [N.REMOVED]:'click', [N.CHECKED]:'button',
  [N.FIXED]:'repair', [N.LOADED]:'insert', [N.WINDING]:'button', [N.EJECTED]:'eject',
  [N.PLAYING]:'crt', [N.PAUSED]:'button', [N.PACKED]:'putdown', [N.SEALED]:'close',
  [N.FILED]:'shelve', [N.ASKED]:'key', [N.VERIFIED]:'card', [N.WAIVED]:'key',
  [N.MEMBER]:'card', [N.SCANNED]:'scan', [N.SOLD]:'candy', [N.PAID]:'drawer',
  [N.ARRIVED]:'door', [N.REFUSED]:'doorClose', [N.SORTED]:'shelve', [N.FEATURED]:'click',
  [N.QUOTED]:'key', [N.DEAL]:'coin', [N.BOUGHT]:'coins', [N.PRICED]:'key',
  [N.CHANGED]:'key', [N.UPGRADED]:'power', [N.STOCKED]:'putdown', [N.EVENT]:'coinSlot',
  [N.TRACKED]:'phone', [N.CLOSED]:'doorClose', [N.BEGUN]:'power', [N.RESOLVED]:'key',
  [N.POPPED]:'popcorn', [N.GUMBALL]:'gum', [N.CALLED]:'answer', [N.ONLINE]:'modem',
  [N.POWER]:'power', [N.CAMERA]:'tracking', [N.FOUND]:'tracking', [N.WATCHED]:'tracking',
  [N.WORLD]:'thunder', [N.HIGH_SCORE]:'arcade', [N.DECORATED]:'power', [N.DOWN]:'putdown', [N.PARKED]:'putdown',
  [N.DECLINED]:'doorClose', [N.CORRECT]:'scan', [N.GAME]:'coin', [N.SET]:'button',
  [N.REWOUND]:'clunk', [N.STOPPED]:'clunk', [N.WON]:'doorClose'
}
// Where each machine stands in the shop, in metres, and how far its sound carries. A cue without a place is
// heard at the clerk's working hand.
const deck=[-.57,1.05,-.36],vcr=[-.75,1.05,-.79],till=[.84,1.1,-.67],door=[0,1.7,-9.6]
const spots = {rewind:deck,clunk:deck,eject:deck,insert:deck,crt:vcr,tracking:vcr,drawer:till,drawerClose:till,coins:till,
  receipt:till,scan:[.35,1.1,-.35],error:till,popcorn:[5.36,1.3,-2.06],pop:[5.36,1.3,-2.06],gum:[5.29,1,-1.12],phone:[1.37,1,-.37],
  answer:[1.37,1.1,-.37],hangup:[1.37,1,-.37],modem:[1.35,1,-.8],door,doorClose:door,rain:[0,2.2,-9.9],thunder:[3,6,-16],
  arcade:[5.1,1.4,.87],coinSlot:[5,.9,.87]}
const carry={door:4,doorClose:3.2,phone:2,popcorn:2.4,arcade:2.2,rain:5.5,thunder:14,modem:1.6}
// Machines always sound the same. Things moved by hand never quite do.
const steady=new Set(['rewind','rain','thunder','modem','phone','scan','arcade','crt','error'])
// Pitch in hertz, size of the mouth and syllables a second, in customer order. The couple take turns.
const voices=[[176,1.1,6.4],[208,1.06,4.6],[121,.98,4.4],[138,.94,5.4],[187,1.12,6.8],[226,1.16,5.8],[116,.95,5.9],[205,1.08,6],[196,1.1,4.3],[101,.9,3.8],[86,.86,3.7],[214,1.12,4.2]]
const mouths=[[730,1090],[570,840],[300,870],[530,1840],[270,2290],[660,1720],[440,1020]]
const noise=()=>Math.random()*2-1

export class Mixer {
  constructor() {
    this.volume=.78
    this.talk=true
    this.ambience=.46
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
  unlock() {
    if (!window.AudioContext || this.silent || document.hidden) return
    try {
      if (!this.ctx) {
        this.ctx=new AudioContext({latencyHint:'interactive'})
        this.bus=this.ctx.createGain()
        this.bus.gain.value=this.volume
        // Nothing is ever loud enough to clip, however many tapes are dropped at once.
        const limit=this.ctx.createDynamicsCompressor()
        limit.threshold.value=-9;limit.ratio.value=8;limit.attack.value=.002;limit.release.value=.12
        this.bus.connect(limit).connect(this.ctx.destination)
        this.echo()
        this.enabled=true
      }
      if (this.ctx.state==='suspended'||this.ctx.state==='interrupted') this.ctx.resume().catch(()=>{})
      this.loop('rain',this.room)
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
  place(node,at,reach=1.1,wet=.5){
    if(!at){node.connect(this.bus);return null}
    const c=this.ctx,p=c.createPanner()
    p.panningModel=this.headset?'HRTF':'equalpower'
    p.distanceModel='inverse'
    p.refDistance=reach
    p.rolloffFactor=.9
    this.move(p,at)
    node.connect(p).connect(this.bus)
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
  // Short soft knocks made on the spot: shoes on carpet, a glove on the counter.
  tap(kind,at,volume){
    if(!this.enabled||!this.volume||volume<.004)return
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
    rub.start(now,Math.random()*.08,.15);body.start(now);body.stop(now+.15)
  }
  // A small struck bar, like the display cabinet of a toy shop. `step` climbs a scale that has no wrong notes,
  // so a job done in the right order plays a tune.
  chime(step,volume=.3,at=null,wait=0){
    if(!this.enabled||!this.volume)return
    const c=this.ctx,now=c.currentTime+wait,out=c.createGain(),n=Math.max(0,Math.round(step))
    const f=392*2**(([0,2,4,7,9][n%5]+12*Math.floor(n/5))/12)
    for(const [times,level,length] of [[1,1,.75],[2,.24,.4],[2.76,.17,.16],[5.4,.06,.07]]){
      const o=c.createOscillator(),env=c.createGain()
      o.frequency.value=f*times
      env.gain.setValueAtTime(0,now)
      env.gain.linearRampToValueAtTime(level,now+.004)
      env.gain.exponentialRampToValueAtTime(.0008,now+length)
      o.connect(env).connect(out)
      o.start(now);o.stop(now+length+.02)
    }
    out.gain.value=volume*.5
    this.place(out,at??this.hand,1.3,.8)
  }
  // The little tunes for something worth celebrating, and one for something that was not it.
  flourish(kind,lift=0){
    const tunes={match:[[0,0],[2,.085],[4,.17],[7,.27]],perfect:[[4,0],[5,.07],[7,.14],[9,.21],[12,.33]],gift:[[2,0],[5,.16],[4,.32],[7,.48],[9,.7]],open:[[0,0],[3,.12],[5,.24]]}
    for(const [note,wait] of tunes[kind]??[])this.chime(note+Math.min(5,lift),.34,null,wait)
  }
  // Nobody in the shop speaks a real language. Everyone has their own pitch, pace and mouth, and questions rise.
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
    if(!this.enabled||!this.volume||!this.talk)return total
    const c=this.ctx,out=c.createGain(),buzz=c.createOscillator(),one=c.createBiquadFilter(),two=c.createBiquadFilter(),a=c.createGain(),b=c.createGain(),env=c.createGain()
    buzz.type='sawtooth'
    one.type=two.type='bandpass'
    one.Q.value=5;two.Q.value=8
    a.gain.value=1;b.gain.value=.55
    env.gain.value=0
    buzz.connect(one).connect(a).connect(env);buzz.connect(two).connect(b).connect(env)
    env.connect(out)
    out.gain.value=.4
    const p=this.place(out,at,1.25,.4)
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
    buzz.onended=()=>{if(this.voice?.buzz===buzz)this.voice=null}
    return t-start
  }
  hush(){
    if(!this.voice)return
    const now=this.ctx.currentTime
    this.voice.out.gain.setTargetAtTime(0,now,.02)
    this.voice.buzz.stop(now+.12)
    this.voice=null
  }
  // A media element, such as the CD player, heard from where it stands.
  route(element,at){
    if(!this.enabled||element.routed)return
    try{this.place(this.ctx.createMediaElementSource(element),at,1.8,.5);element.routed=true}catch{}
  }
  set(volume,ambience=this.ambience) {
    this.volume=Math.max(0,Math.min(1,volume))
    this.ambience=Math.max(0,Math.min(1,ambience))
    if (this.bus) this.bus.gain.setTargetAtTime(this.volume,this.ctx.currentTime,.036)
    if(this.loops.get('rain')?.gain) this.loops.get('rain').gain.gain.setTargetAtTime(this.ambience,this.ctx.currentTime,.09)
  }
  get(id) {
    if(!this.loaded.has(id)) {
      const task=fetch('sounds/'+files[id]).then(res=>{
        if(!res.ok)throw Error(id)
        return res.arrayBuffer()
      }).then(data=>this.ctx.decodeAudioData(data)).catch(()=>{this.loaded.delete(id);return null})
      this.loaded.set(id,task)
    }
    return this.loaded.get(id)
  }
  async play(id, volume=1, wait=0, holder=null, at=null) {
    if (!files[id] || !this.enabled || (!holder && !this.volume)) return
    const c=this.ctx
    const start=c.currentTime+wait
    if(!holder && (this.cues.get(id)??-5)>start-.052) return
    this.cues.set(id,start)
    // Taken now, because the hand will have moved on by the time a first sample has loaded.
    const from=at??spots[id]??this.hand
    const data=await this.get(id)
    if(!data || holder?.done || (!holder&&c.currentTime-start>.7)) return
    const when=Math.max(start,c.currentTime),source=c.createBufferSource(),gain=c.createGain()
    source.buffer=data
    if(!steady.has(id))source.playbackRate.value=.955+Math.random()*.09
    if(id==='rain'){
      const glass=this.wet_glass=c.createBiquadFilter()
      glass.type='lowpass';glass.frequency.value=900;glass.Q.value=.3
      source.connect(glass).connect(gain)
    }else source.connect(gain)
    this.place(gain,from,carry[id]??1.1,id==='rain'?0:.5)
    if(holder){
      source.loop=true
      holder.source=source
      holder.gain=gain
      gain.gain.setValueAtTime(0,when)
      gain.gain.linearRampToValueAtTime(id==='rain'?this.ambience:.75,when+(id==='rain'?.95:.064))
    } else gain.gain.value=volume
    source.start(when)
  }
  loop(id,on) {
    const active=this.loops.get(id)
    if(!this.enabled || Boolean(active)===on)return
    if(on){
      const holder={done:false}
      this.loops.set(id,holder)
      this.play(id,1,0,holder)
    } else {
      this.loops.delete(id)
      active.done=true
      if(active.gain){
        const now=this.ctx.currentTime
        active.gain.gain.cancelScheduledValues(now)
        active.gain.gain.setTargetAtTime(0,now,.021)
        active.source.stop(now+.095)
      }
    }
  }
  inside(on) {
    if(this.room===on)return
    this.room=on
    this.loop('rain',on)
    if(!on){
      this.hush()
      this.loop('rewind',false)
      this.ctx?.suspend().catch(()=>{})
    }else this.ctx?.resume().catch(()=>{})
  }
  // `left` is how much of the tape is still to come back, from 1 to 0.
  frame(dt,a,left=0) {
    this.loop('rewind',Boolean(a.motor && a.power && this.room))
    // The motor climbs as the reel empties, then the brake catches it.
    const motor=this.loops.get('rewind')?.source
    if(motor)motor.playbackRate.setTargetAtTime(left<.06?.8:.84+.78*(1-left),this.ctx.currentTime,.05)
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
    this.play(id,id==='error'?.43:.8)
    if(note===N.PAID)this.play('receipt',.81,.38)
    if(note===N.CALLED)this.play('hangup',.64,2.87)
  }
  game(cue){
    if(cue) this.play(({coin:'coin',hit:'error',win:'coins',lose:'clunk',bonus:'arcade',move:'click',action:'button'})[cue],cue==='move'?.13:.48)
  }
}
