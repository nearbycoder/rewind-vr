// The words that go with the gold arrow. `Clerk.lesson` in game/delight.blood decides which step a new clerk is on,
// and nothing moves along until they have done it. Each part of the job stops being explained once it has been done.
import { people } from '../../content/people.js'
import { Media as F, Mode as M } from '../../content/contract.js'

export const SALE=1,RETURN=2,DOOR=4,WALK=8

const steps={
  1:(g,s)=>[s.a.guest===1&&s.a.day===1&&!s.a.tonight?'Which one does she mean?':'Which one is it?',g.bare?'Pinch a case to pick it up':'Squeeze the grip to pick one up'],
  2:()=>['Pass it over the red beam','Any side will do'],
  3:(g,s)=>['That’s the one!','Now take '+(people[s.a.guest]?.name??'the customer')+'’s member card'],
  4:()=>['Card over the red beam'],
  5:()=>['Take their cash'],
  6:()=>['Into the drawer','It opens for you'],
  7:(g,s)=>[(s.a.mode===M.CHALLENGE?'Right!':s.a.last_total?'Paid!':'Free rental!')+' Pick up the case'],
  8:(g,s)=>['Hand it to '+(people[s.a.guest]?.name??'them'),'Reach over and let go'],
  9:()=>['A return. Pick it up'],
  10:g=>['Open the lid',g.bare?'Pinch it with your other hand and pull':'Pull the trigger, or use your other hand'],
  11:(g,s)=>['Take the '+thing(s)+' out',g.bare?'Pinch it with your free hand':'Squeeze with your free hand'],
  12:(g,s)=>['Pick up the '+thing(s)],
  13:(g,s)=>[s.stock[s.a.selected]?.damage>1?'It’s jammed. Take the pencil':'It’s dirty. Take a cotton swab',g.settings.reach?'Point at the kit and '+(g.bare?'pinch':'squeeze'):'The repair kit is on your left'],
  14:()=>['Rub it better','Back and forth'],
  15:()=>['Drop it in the rewinder'],
  16:()=>['Press the yellow REW key'],
  17:()=>['Listen to that…'],
  18:()=>['Back in its case'],
  19:g=>['Now shut the lid',g.bare?'Push it closed, or tap the case':'Trigger, or your other hand'],
  20:()=>['Pick it up'],
  21:()=>['Into the returns bin','Shelve it whenever you like'],
  22:()=>['Ready? Flip the sign to OPEN'],
  23:()=>['That’s everyone. Flip the sign'],
  25:g=>['It’s on this shelf',g.bare?'Walk over, or point and pinch':'Left stick to walk, or point and squeeze'],
  26:()=>['Hold up the card','Check the photo first'],
  27:()=>['Too young. Hand the card back'],
  28:(g,s)=>['Hold it up and look it over'],
  29:(g,s)=>[s.stock[s.a.selected]?.damage?'Jammed! Take the tape out':'Rewound! Take the '+thing(s)+' out'],
  30:(g,s)=>{
    const m=s.catalog[s.a.selected]
    return ['Slide it into this gap',m?m.genre+' • '+m.title[0].toUpperCase():'']
  }
}
const thing=s=>({[F.VHS]:'tape',[F.GAME]:'cartridge',[F.DVD]:'disc'})[s.stock[s.a.selected]?.format]??'tape'

export function lesson(g){
  const step=steps[g.host.sense[40]|0]
  return step?step(g,g.s):null
}

// A part of the job has just been done from start to finish.
export function learned(g,part,times=1){
  g.practice??={}
  g.practice[part]=(g.practice[part]??0)+1
  if(g.settings.learned&part||g.practice[part]<times)return
  g.settings.learned|=part
  g.keep()
}
