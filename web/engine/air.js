// The sound of the building when nobody is doing anything: tubes, ducts, a drinks cooler, somebody else's arcade game.
// On a horror shift the same building breathes, creaks and says things. Everything here is made on the spot.
const COOLER=[4.95,.9,-3.6],ARCADE=[5.1,1.4,.87],DOOR=[0,1.7,-9.6]
const between=(a,b)=>a+Math.random()*(b-a)

export class Air {
  constructor(mix){
    this.mix=mix
    this.on=false
    this.reset()
  }
  reset(){
    this.tick=0
    this.beep=9
    this.odd=12
    this.beat=0
    this.steps=0
    if(!this.on)return
    const now=this.mix.ctx.currentTime
    for(const node of [this.duct,this.tubes,this.cooler,this.drone]){
      node.gain.cancelScheduledValues(now)
      node.gain.setValueAtTime(0,now)
    }
  }
  // Loops start silent and are only ever turned up and down, so nothing clicks.
  start(){
    if(this.on)return
    this.on=true
    const c=this.mix.ctx,rate=c.sampleRate,b=c.createBuffer(1,rate*3,rate),d=b.getChannelData(0)
    // Low noise, and its last half second is blended into the first so that the loop has no seam.
    let low=0
    for(let i=0;i<d.length;i++){low=low*.985+(Math.random()*2-1)*.09;d[i]=low}
    const seam=rate>>1
    for(let i=0;i<seam;i++){const k=i/seam;d[i]=d[i]*k+d[d.length-seam+i]*(1-k)}
    const loop=(at,shape,level=0)=>{
      const out=c.createGain()
      out.gain.value=level
      shape(out)
      this.mix.place(out,at,at?1.3:1,at?.3:0,this.mix.master)
      return out
    }
    const rush=(out,type,f,q=.7,speed=1)=>{
      const s=c.createBufferSource(),t=c.createBiquadFilter()
      s.buffer=b;s.loop=true;s.loopEnd=(d.length-seam)/rate;s.playbackRate.value=speed
      t.type=type;t.frequency.value=f;t.Q.value=q
      s.connect(t).connect(out);s.start()
      return t
    }
    const tone=(out,f,level,type='sine',detune=0)=>{
      const o=c.createOscillator(),g=c.createGain()
      o.type=type;o.frequency.value=f;o.detune.value=detune;g.gain.value=level
      o.connect(g).connect(out);o.start()
      return o
    }
    this.duct=loop(null,o=>rush(o,'lowpass',260))
    this.tubes=loop(null,o=>{tone(o,120,.5);tone(o,240,.22);tone(o,360,.07)})
    this.cooler=loop(COOLER,o=>{tone(o,58,.5,'triangle');tone(o,116.6,.2);rush(o,'bandpass',420,1.2)})
    this.drone=loop(null,o=>{
      const soft=c.createBiquadFilter()
      soft.type='lowpass';soft.frequency.value=190;soft.connect(o)
      tone(soft,41.2,.55,'sawtooth');tone(soft,41.2,.5,'sawtooth',13);tone(soft,61.4,.24,'triangle',-9);tone(soft,87.1,.10,'sawtooth',22)
      // It swells about as often as somebody asleep breathes.
      const slow=c.createOscillator(),depth=c.createGain()
      slow.frequency.value=.13;depth.gain.value=70
      slow.connect(depth).connect(soft.frequency);slow.start()
      this.colour=soft.frequency
    })
  }
  level(node,value,time=.6){node.gain.setTargetAtTime(value,this.mix.ctx.currentTime,time)}
  // Someone short of breath, close by. There are no words in it.
  whisper(at,volume){
    const m=this.mix,c=m.ctx,now=c.currentTime+.02,s=c.createBufferSource(),out=c.createGain(),env=c.createGain()
    const b=this.hiss??=(()=>{const x=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=x.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return x})()
    s.buffer=b;s.loop=true
    const mouths=[1,2].map(n=>{const f=c.createBiquadFilter(),g=c.createGain();f.type='bandpass';f.Q.value=n>1?9:5;g.gain.value=n>1?.7:1;s.connect(f).connect(g).connect(env);return f})
    env.gain.value=0
    env.connect(out);out.gain.value=volume
    m.place(out,at,.8,.7)
    let t=now
    const n=3+Math.floor(Math.random()*5)
    for(let i=0;i<n;i++){
      const long=between(.09,.22)
      mouths[0].frequency.setTargetAtTime(between(420,900),t,.03)
      mouths[1].frequency.setTargetAtTime(between(1500,2900),t,.03)
      env.gain.setTargetAtTime(between(.6,1),t,.02)
      env.gain.setTargetAtTime(.03,t+long*.7,.04)
      t+=long+between(.02,.12)
    }
    env.gain.setTargetAtTime(0,t,.12)
    m.track(s).start(now);s.stop(t+.8)
  }
  // A shelf taking a weight.
  creak(at,volume){
    const m=this.mix,c=m.ctx,now=c.currentTime+.02,o=c.createOscillator(),f=c.createBiquadFilter(),env=c.createGain()
    const long=between(.5,1.1),base=between(70,120)
    o.type='sawtooth'
    o.frequency.setValueAtTime(base,now)
    for(let t=.06;t<long;t+=.06)o.frequency.linearRampToValueAtTime(base*between(.8,1.35),now+t)
    f.type='bandpass';f.frequency.value=between(500,900);f.Q.value=6
    env.gain.setValueAtTime(0,now)
    env.gain.linearRampToValueAtTime(volume,now+long*.3)
    env.gain.linearRampToValueAtTime(0,now+long)
    o.connect(f).connect(env)
    m.place(env,at,1.4,.9)
    m.track(o).start(now);o.stop(now+long+.05)
  }
  thump(volume,wait=0){
    const c=this.mix.ctx,now=c.currentTime+wait,o=c.createOscillator(),g=c.createGain()
    o.frequency.setValueAtTime(62,now);o.frequency.exponentialRampToValueAtTime(34,now+.13)
    g.gain.setValueAtTime(0,now);g.gain.linearRampToValueAtTime(volume,now+.012);g.gain.exponentialRampToValueAtTime(.0008,now+.24)
    o.connect(g).connect(this.mix.bus);this.mix.track(o).start(now);o.stop(now+.27)
  }
  // `horror` is how many cursed tapes have been seen, or -1 in every other kind of shop. `pulse` is how hard the
  // clerk's heart is going. Returns true on a heartbeat, so that hands can feel it too.
  frame(dt,{power=true,horror=-1,pulse=0,head=[0,1.6,0],back=[0,0,1]}={}){
    const m=this.mix
    if(!m.audible||m.ctx.state!=='running')return false
    if(!this.on){if(m.room)this.start();else return false}
    const shop=m.room?m.ambience:0,eerie=horror>=0
    if((this.tick=(this.tick??0)-dt)<=0){
      this.tick=.2
      this.level(this.duct,shop*(power?.30:.05))
      this.level(this.tubes,shop*(power?(eerie?.020:.009):0),.08)
      this.level(this.cooler,shop*(power?.12:0))
      this.level(this.drone,eerie?shop*(.15+.05*horror+.16*pulse):0,1.4)
      if(eerie)this.colour.setTargetAtTime(170+45*horror+160*pulse,m.ctx.currentTime,.8)
      // Glass and a closed door take the top off the rain. Walking up to the window gives it back.
      const far=Math.hypot(head[0]*.35,head[2]-DOOR[2])
      m.wet_glass?.frequency.setTargetAtTime(Math.max(620,7200*Math.exp(-far*.36)),m.ctx.currentTime,.25)
    }
    if(!shop)return false
    if(!eerie){
      // The demo loop of a machine nobody is playing.
      this.beep-=dt
      if(power&&this.beep<0){
        this.beep=between(11,24)
        const tune=[[7,9,12],[12,9,7,5],[5,7,5,10]][Math.floor(Math.random()*3)]
        tune.forEach((n,i)=>m.chime(n,.05*shop,ARCADE,i*.11))
      }
      return false
    }
    this.odd-=dt
    if(this.odd<0){
      this.odd=between(9,19)-horror*2
      const behind=[head[0]+back[0]*1.1+between(-.6,.6),head[1]-.05,head[2]+back[2]*1.1]
      const away=[between(-4.6,4.6),between(.5,1.6),between(-8.5,-2.5)]
      const kind=Math.random()
      if(kind<.34&&horror>0)this.whisper(behind,.20*shop)
      else if(kind<.7)this.creak(away,.22*shop)
      else{this.steps=2+Math.floor(Math.random()*4);this.path=away;this.next=0}
    }
    if(this.steps>0&&(this.next-=dt)<=0){
      this.steps--
      this.next=.62
      this.path=[this.path[0]+.3,.05,this.path[2]+.55]
      m.tap('step',this.path,.5*shop+.1)
    }
    this.beat-=dt
    if(pulse>.3&&this.beat<0){
      this.beat=1.05-.42*pulse
      this.thump(.5*pulse*shop+.1);this.thump(.3*pulse*shop,.17)
      return true
    }
    return false
  }
  // Whoever stood there is not standing there.
  gone(){if(this.on&&this.mix.audible){this.thump(.6);this.whisper([this.mix.ear[0]+.3,this.mix.ear[1],this.mix.ear[2]+.4],.16)}}
}
