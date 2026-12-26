// Sound and touch that come from things happening in the shop, not from rules: who is walking, what has landed,
// which hand is resting on the counter. The numbers are `store_sense` in game/visitors.blood.
import { Hand as H,Mode as M,Phase as P } from '../../content/contract.js'
import { speech } from './clerk.js'

const row=(s,i)=>[s[i],s[i+1],s[i+2]]
const REWINDER=[-.573,1.05,-.361]
const near=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])

export class Senses {
  constructor(){
    this.last=null
    this.said=''
    this.buzz=0
    this.tick=0
  }
  frame(g,dt){
    const h=g.host,s=h.sense,sig=h.signal,mix=g.mix,xr=Boolean(h.xr),{a}=g.s
    const head=[sig[12],sig[13],sig[14]],hands=[row(s,28),row(s,31)]
    mix.headset=xr
    mix.listen(head,s.subarray(34,38))
    mix.hand=xr?hands[sig[6]?1:0]:null
    const old=this.last
    this.last=s.slice()
    // The first frame, and the first in or out of a headset, has no before to compare with.
    if(!old||this.xr!==xr||g.tour){
      // Whoever is at the counter says hello again once the lights are up.
      this.quiet=h.time+(xr?2:0)
      this.said=g.tour||!xr?this.words(g)?.key??'':''
      this.xr=xr
      return
    }
    const more=i=>s[i]>old[i]
    const [qx,qy,qz,qw]=s.subarray(34,38)
    const back=[2*(qx*qz+qw*qy),0,1-2*(qx*qx+qy*qy)]
    if(mix.air.frame(dt,{power:Boolean(a.power),horror:a.mode===M.NIGHTMARE&&!g.tour?Math.min(3,a.spooky):-1,pulse:s[41],head,back})&&xr)
      for(const hand of [0,1])h.haptic(.12+.2*s[41],26,hand)
    if(more(42))mix.air.gone()
    for(let i=0;i<3;i++)if(more(4+i*4))mix.tap('step',row(s,5+i*4),i===1?.3:.36)
    if(more(16))mix.play('door',.85)
    if(more(17)){
      mix.play('power',.8,0,null,[0,3.4,s[18]])
      if(xr)for(const hand of [0,1])h.haptic(.16,22,hand)
    }
    if(more(19))mix.play('putdown',.2+.8*s[20],0,null,row(s,21))
    if(xr){
      for(const i of [0,1]){
        if(more(24+i)){
          mix.tap('knock',hands[i],.1+.55*s[26+i])
          h.haptic(.18+.6*s[26+i],12+20*s[26+i],i)
        }
        // A faint tick as the fingers come within reach of something new.
        if(s[44+i]>=0&&s[44+i]!==old[44+i]&&h.time>this.tick){this.tick=h.time+.09;h.haptic(.11,7,i)}
      }
      // The motor can be felt through the case of the rewinder.
      this.buzz-=dt
      if(a.motor&&a.power&&a.hand===H.REWINDER&&this.buzz<=0){
        this.buzz=.045
        for(const i of [0,1])if(near(hands[i],REWINDER)<.2)h.haptic(.09+.05*Math.random(),50,i)
      }
      if(Math.floor(s[39]/.72)>Math.floor(old[39]/.72))mix.tap('step',[head[0],.05,head[2]],.17)
    }
    if(g.media||g.cd||!mix.room)return
    const now=this.words(g)
    if(now?.key!==(this.said||undefined)&&(!now||s[0]&&h.time>this.quiet)){
      this.said=now?.key??''
      if(now){
        const long=mix.speak(a.guest,now.text,row(s,1))
        if(long)g.talking=Math.max(1,long)
      }else mix.hush()
    }
  }
  words(g){
    const said=speech(g),{a}=g.s
    return said?.text?{key:[a.day,a.tonight-(a.phase===P.RECEIPT?1:0),said.text].join('/'),text:said.text}:null
  }
}
