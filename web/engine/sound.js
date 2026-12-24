// Playback only. Every source comes from the project's original Sound recordings.
import files from '../../public/sounds/manifest.json' with {type:'json'}
import { Note as N, Action as A } from '../../content/contract.js'

const sounds = {
  [N.PICKED]:'pickup', [N.OPENED]:'open', [N.REMOVED]:'click', [N.CHECKED]:'button',
  [N.FIXED]:'repair', [N.LOADED]:'insert', [N.WINDING]:'button', [N.EJECTED]:'eject',
  [N.PLAYING]:'crt', [N.PAUSED]:'button', [N.PACKED]:'putdown', [N.SEALED]:'close',
  [N.FILED]:'shelve', [N.ASKED]:'key', [N.VERIFIED]:'card', [N.WAIVED]:'key',
  [N.MEMBER]:'card', [N.SCANNED]:'scan', [N.SOLD]:'candy', [N.PAID]:'drawer',
  [N.ARRIVED]:'door', [N.REFUSED]:'doorClose', [N.SORTED]:'shelve', [N.FEATURED]:'click',
  [N.QUOTED]:'key', [N.DEAL]:'coin', [N.BOUGHT]:'coins', [N.PRICED]:'key',
  [N.CHANGED]:'key', [N.UPGRADED]:'power', [N.STOCKED]:'putdown', [N.EVENT]:'coinSlot',
  [N.TRACKED]:'phone', [N.CLOSED]:'doorClose', [N.BEGUN]:'door', [N.RESOLVED]:'key',
  [N.POPPED]:'popcorn', [N.GUMBALL]:'gum', [N.CALLED]:'answer', [N.ONLINE]:'modem',
  [N.POWER]:'power', [N.CAMERA]:'tracking', [N.FOUND]:'tracking', [N.WATCHED]:'tracking',
  [N.WORLD]:'thunder', [N.HIGH_SCORE]:'arcade', [N.DECORATED]:'power', [N.DOWN]:'putdown', [N.PARKED]:'putdown',
  [N.DECLINED]:'doorClose', [N.CORRECT]:'scan', [N.GAME]:'coin', [N.SET]:'button',
  [N.REWOUND]:'clunk', [N.STOPPED]:'clunk', [N.WON]:'doorClose'
}
const pans = {rewind:-.44,clunk:-.44,eject:-.45,drawer:.62,drawerClose:.62,receipt:.68,scan:.28,
  popcorn:.55,phone:.6,answer:.55,hangup:.55,modem:.45,door:-.06,crt:-.41}
export class Mixer {
  constructor() {
    this.volume=.78
    this.ambience=.46
    this.loaded=new Map()
    this.loops=new Map()
    this.cues=new Map()
    this.room=false
    this.timer=24
    this.enabled=false
    this.silent=false
  }
  unlock() {
    if (!window.AudioContext || this.silent) return
    try {
      if (!this.ctx) {
        this.ctx=new AudioContext({latencyHint:'interactive'})
        this.bus=this.ctx.createGain()
        this.bus.gain.value=this.volume
        this.bus.connect(this.ctx.destination)
        this.enabled=true
      }
      if (this.ctx.state==='suspended'||this.ctx.state==='interrupted') this.ctx.resume().catch(()=>{})
      this.loop('rain',this.room)
    } catch { this.silent=true }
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
  async play(id, volume=1, wait=0, holder=null) {
    if (!files[id] || !this.enabled || (!holder && !this.volume)) return
    const c=this.ctx
    const at=c.currentTime+wait
    if(!holder && (this.cues.get(id)??-5)>at-.052) return
    this.cues.set(id,at)
    const data=await this.get(id)
    if(!data || holder?.done || (!holder&&c.currentTime-at>.7)) return
    const when=Math.max(at,c.currentTime),source=c.createBufferSource(),gain=c.createGain()
    source.buffer=data
    source.connect(gain)
    if (pans[id] && c.createStereoPanner) {
      const pan=c.createStereoPanner()
      pan.pan.value=pans[id]
      gain.connect(pan).connect(this.bus)
    } else gain.connect(this.bus)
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
    this.room=on
    this.loop('rain',on)
    if(!on)this.loop('rewind',false)
  }
  frame(dt,a) {
    this.loop('rewind',Boolean(a.motor && a.power && this.room))
    if(!this.room || !this.enabled || !this.ambience)return
    this.timer-=dt
    if(this.timer<0){this.timer=47+Math.random()*68;this.play('thunder',this.ambience*.74)}
  }
  action(op,note,arg) {
    let id=sounds[note]??'error'
    if (note===N.SOLD) id=['candy','soda','pop','putdown','putdown'][arg]
    if (note===N.FIXED && arg===1) id='splice'
    if (op===A.POWER&&note===N.RESOLVED) id='power'
    if (note===N.ARRIVED) {
      this.play('tear',.71)
      this.play('drawerClose',.73,.14)
      this.play(id,.68,.46)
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
