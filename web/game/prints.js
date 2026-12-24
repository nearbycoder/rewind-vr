// The covers someone is looking at right now, at full size. Shelves share one atlas, which is too coarse for a case
// in the hand. Seven textures are kept for these. `print_of` in game/fixtures.blood finds a title among them, and a
// case shows its shelf picture until its print has arrived.
import { bitmap } from '../engine/host.js'

const FIRST=25,COUNT=7,SLOT=24

export class Prints {
  constructor(){
    this.held=Array.from({length:COUNT},()=>({id:-1,used:0,ready:false}))
    this.busy=0
    this.retry=0
    this.queue=[]
  }
  // Everything that can be picked up or stands within reach, most important first.
  wanted(s,ctl){
    const {a}=s
    return [a.selected,ctl[7],ctl[8],ctl[9],a.return_id,a.staffpick>=0?a.staffpick:0,a.promo>=0?a.promo:1]
      .map(Number).filter((id,i,all)=>id>=0&&all.indexOf(id)===i)
  }
  update(g,ctl){
    const now=g.host.frames,want=this.wanted(g.s,ctl)
    for(const id of want){
      const mine=this.held.find(h=>h.id===id)
      if(mine){mine.used=now;continue}
      if(this.busy>1||now<this.retry)continue
      const spare=this.held.reduce((a,b)=>b.used<a.used?b:a)
      if(want.includes(spare.id))continue
      Object.assign(spare,{id,used:now,ready:false})
      this.load(g,spare,id)
    }
    // One upload a frame, and only after the old title has been off its texture for a frame.
    const next=this.queue.shift()
    if(next&&next.slot.id===next.id){
      g.host.renderer.setTexture(FIRST+this.held.indexOf(next.slot),next.image)
      next.slot.ready=true
    }
    this.held.forEach((h,i)=>{ctl[SLOT+i]=h.ready?h.id:-1})
  }
  async load(g,slot,id){
    this.busy++
    try{this.queue.push({slot,id,image:await bitmap('covers/'+id+'.webp')})}
    catch{
      // Offline, perhaps. The shelf picture will do for a couple of seconds.
      if(slot.id===id)slot.id=-1
      this.retry=g.host.frames+180
    }
    finally{this.busy--}
  }
}
