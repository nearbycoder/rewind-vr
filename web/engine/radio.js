// One song on the in-store radio. Let the last chord die away, then leave some time for the rain.
// A power cut, the CD sampler or a pause lifts the needle. Only a new game goes back to the start.
const song='due-back-monday'
export class Radio {
  constructor(mix){
    this.mix=mix
    this.position=0
    this.next=0
  }
  update(on){
    const m=this.mix
    if(!on||!m.audible||!m.music){this.stop();return}
    if(this.track||m.ctx.currentTime<this.next||m.unavailable(song))return
    const track=this.track={}
    Promise.resolve(m.get(song)).then(buffer=>{
      // A different shift may be playing by the time a cold download finishes.
      if(this.track!==track)return
      if(!buffer||!m.audible){this.track=null;return}
      const c=m.ctx,source=track.source=c.createBufferSource(),gain=track.gain=c.createGain()
      source.buffer=buffer
      source.connect(gain).connect(m.master)
      track.start=c.currentTime
      gain.gain.value=0
      this.level(.18)
      source.onended=()=>{
        if(this.track!==track)return
        this.track=null
        this.position=0
        this.next=c.currentTime+75
      }
      source.start(track.start,this.position)
    })
  }
  level(time=.12){
    const m=this.mix
    const duck=m.line?.source ? .28 : m.voice ? .55 : 1
    this.track?.gain?.gain.setTargetAtTime(m.music*duck,m.ctx.currentTime,time)
  }
  stop(reset=false){
    const t=this.track
    this.track=null
    if(t?.source){
      const now=this.mix.ctx.currentTime
      this.position+=now-t.start
      if(this.position>=t.source.buffer.duration){this.position=0;this.next=now+75}
      this.mix.fade(t.source,t.gain.gain,.08)
      if(this.mix.audible)this.next=Math.max(this.next,now+.08)
    }
    if(reset)this.next=this.position=0
  }
}
