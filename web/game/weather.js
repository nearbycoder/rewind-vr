// The storm outside. A flash comes first and the thunder after it, sooner when it is close.
const calm=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches

export class Weather {
  constructor(){
    this.next=26
    this.since=99
    this.power=0
  }
  strike(g,near=Math.random()){
    this.since=0
    this.power=(.35+.5*near)*(calm?.35:1)
    g.mix.play('thunder',g.mix.ambience*(.5+.35*near),.35+1.9*(1-near))
  }
  // How bright the sky is, from 0 to 1. Two soft pulses, never a strobe.
  step(g,dt){
    if(!g.mix.room||g.paused)return 0
    this.since+=dt
    this.next-=dt
    if(this.next<0&&g.mix.ambience>0){
      this.next=44+Math.random()*60
      this.strike(g)
    }
    const t=this.since
    if(t>1.6)return 0
    const pulse=(at,fall)=>t<at?0:Math.min(1,(t-at)/.035)*Math.exp(-(t-at)/fall)
    return this.power*Math.min(1,pulse(0,.10)*.7+pulse(.36,.26))
  }
}
