import { Mode, schemaVersion } from '../../content/contract.js'
import { dailySeed } from '../../content/campaigns.js'

const prefix='bkr:v'+schemaVersion+':'
export function read(key) {
  try { return JSON.parse(localStorage.getItem(prefix+key)) } catch { return null }
}
export function write(key,value) {
  try {localStorage.setItem(prefix+key,JSON.stringify(value));return true} catch {return false}
}
export function prefs() {
  const options={volume:.78,rain:.46,music:.4,clerk:1,effects:1,height:0,tall:0,arm:100,seated:true,reach:2,smooth:true,turn:0,quality:1,hints:true,voices:true,large:false,fetch:1,learned:0}
  const saved=read('settings')||{}
  for(const [key,def] of Object.entries(options)){
    if(typeof saved[key]===typeof def) options[key]=saved[key]
  }
  // Anyone who had opted out of voices before Eva arrived starts with her slider down, too.
  if(saved.voices===false&&saved.clerk===undefined)options.clerk=0
  // Reach used to be a switch.
  if(saved.reach===false)options.reach=0
  for(const [key,min,max] of [['height',-21,19],['tall',-40,60],['arm',100,150],['reach',0,3],['turn',0,2],['quality',0,2],['fetch',0,2],['learned',0,15],['rain',0,1],['volume',0,1],['music',0,1],['clerk',0,1],['effects',0,1]]){
    options[key]=Math.max(min,Math.min(max,options[key]))
  }
  return options
}
export function slot(campaign){
  const r=read('save:'+campaign.id)
  if(!r || r.id!==campaign.id || r.version!==schemaVersion || !Array.isArray(r.data))return null
  if(campaign.mode===Mode.DAILY && r.stamp!==dailySeed())return null
  return r
}
export class Book {
  constructor(store) {
    this.store=store
    this.stamp=dailySeed()
    this.ok=true
    this.dirty=false
    this.delay=0
    this.blocked=false
  }
  snapshot(){
    const {a,campaign}=this.store
    return {...this.store.save(),stamp:this.stamp,saved:Date.now(),summary:{
      year:a.year,day:a.day,cash:a.cash,served:a.served,score:a.score,ending:a.ending,
      mode:campaign.mode,spooky:a.spooky
    }}
  }
  accept(data){
    if(this.store.a.mode===Mode.DAILY && data?.stamp!==dailySeed())return false
    if(!this.store.restore(data)) return false
    this.stamp=data.stamp??dailySeed()
    return true
  }
  save() {
    if(this.blocked || (this.store.a.mode===Mode.DAILY && this.stamp!==dailySeed()))return false
    this.ok=write('save:'+this.store.campaign.id,this.snapshot())
    this.delay=0
    this.dirty=false
    return this.ok
  }
  update(dt,dirty=false) {
    this.dirty ||= dirty
    if(this.dirty&&(this.delay+=dt)>.85)this.save()
  }
}
export function score(id,n=0) {
  const best=Number(read('best:'+id))||0
  if(n>best){write('best:'+id,n);return n}
  return best
}
export function download(blob,name) {
  const link=document.createElement('a')
  link.href=URL.createObjectURL(blob)
  link.download=name
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),5000)
}
