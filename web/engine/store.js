import { Experience } from '../../vendor/blood-xr/host/core.js'
import { fields, patrons, schemaVersion, Mode, Note, Phase } from '../../content/contract.js'
import { configuration } from '../../content/campaigns.js'

const rating = {G:0, PG:1, 'PG-13':2, R:3, E:0, T:2, M:3}
export function makeTitles(catalog, genres, colors) {
  const ranks = []
  const order = [...catalog].sort((a,b)=>a.title.localeCompare(b.title,'en-US') || a.id-b.id)
  order.forEach((m,index)=>{ranks[m.id]=index})
  const out = new Int32Array(catalog.length * fields.Title.length)
  for (let i=0;i<catalog.length;i++) {
    const m = catalog[i]
    if (m.id !== i || !(m.rating in rating) || !genres.includes(m.genre) || !colors.includes(m.color)) {
      throw Error('Invalid or non-contiguous title at '+i)
    }
    const values = [m.year, +(m.kind==='game'), genres.indexOf(m.genre), colors.indexOf(m.color),
      rating[m.rating], m.popularity, +m.rare, ranks[m.id]]
    out.set(values, i*fields.Title.length)
  }
  return out
}
export function readObject(names, buffer, start=0, target={}) {
  for (let i=0;i<names.length;i++) target[names[i]]=buffer[start+i]
  return target
}
const allocate = (x,words) => {
  const ptr = x.e.blood_alloc(words*4,16) >>> 0
  if (!ptr) throw Error('The rental ledger could not reserve memory.')
  return ptr
}

// Reuse one bridge across saves. Never keep raw ArrayBuffer views across a call that can grow WASM memory.
export class Store {
  static async load(source, library) { return new Store(await Experience.load(source), library) }
  constructor(x, {catalog,genres,colors}) {
    this.x = x
    this.catalog = catalog
    this.genres = genres
    this.colors = colors
    this.a = {}
    this.members = Array.from({length:patrons},()=>({}))
    this.stock = catalog.map(()=>({}))
    const data = makeTitles(catalog,genres,colors)
    this.titles = catalog.map((_,i)=>readObject(fields.Title, data, i*fields.Title.length))
    this.length = 2 + fields.Ledger.length + patrons*fields.Member.length + catalog.length * fields.Tape.length
    this.addr = allocate(x,this.length+4)
    this.catalogAddr = allocate(x,data.length)
    this.configAddr = allocate(x,10)
    this.dataLength = data.length
    new Int32Array(x.e.memory.buffer,this.catalogAddr,data.length).set(data)
    this.revision = -1
  }
  buffer(extra=0) { return new Int32Array(this.x.e.memory.buffer, this.addr, this.length+extra) }
  start(campaign, options={}) {
    const {x} = this
    const config = configuration(campaign, options)
    new Int32Array(x.e.memory.buffer,this.configAddr,10).set(config)
    if (!x.e.store_start(x.h,this.configAddr,10,this.catalogAddr,this.dataLength)) throw Error('Invalid catalog or campaign.')
    this.campaign = campaign
    this.sync(true)
    return this
  }
  act(op, x=0, y=0) {
    if (![op,x,y].every(n=>Number.isInteger(n) && Math.abs(n)<=2147483647)) return Note.UNKNOWN
    const result = this.x.e.store_command(this.x.h,op,x,y)
    this.sync()
    return result
  }
  step(dt) {
    this.x.e.store_step(this.x.h,dt)
    return this.sync()
  }
  sync(force=false) {
    const {x} = this
    const rev = x.e.store_revision(x.h)
    if (rev === this.revision && !force) return false
    const n = x.e.store_read(x.h,this.addr,this.length+4)
    if (n !== this.length) throw Error('Unexpected store snapshot length')
    // A shift can be replaced from the headset menu before this frame is drawn.
    x.refreshViews()
    const data = this.buffer(4)
    if (data[0] !== schemaVersion) throw Error('Update both the web app and the game together.')
    readObject(fields.Ledger,data,2,this.a)
    let at = 2+fields.Ledger.length
    for (const member of this.members) {
      readObject(fields.Member,data,at,member)
      at += fields.Member.length
    }
    for (let i=0;i<this.stock.length;i++) {
      readObject(fields.Tape,data,at,this.stock[i])
      at += fields.Tape.length
    }
    this.note = data[n]
    this.rental = data[n+1]
    this.extras = data[n+2]
    this.rated = Boolean(data[n+3])
    this.revision = rev
    return true
  }
  has(id) { return (this.a.upgrades & (1<<id)) !== 0 }
  // A quote includes the requested rental. The register only includes it after the scan.
  get total() { return this.a.phase===Phase.RECEIPT?this.a.last_total:this.rental+this.extras+this.a.due }
  get balance() {
    const {a}=this
    if(a.phase>=Phase.CLOSED)return 0
    return a.scanned||a.phase===Phase.RECEIPT?this.total:this.extras+a.due
  }
  get free() { return [Mode.ASMR,Mode.ARCADE,Mode.NIGHTMARE,Mode.SANDBOX].includes(this.a.mode) }
  save() {
    const {x} = this
    x.e.store_read(x.h,this.addr,this.length)
    return {id:this.campaign.id, version:schemaVersion, data:Array.from(this.buffer())}
  }
  restore(snapshot) {
    const data = snapshot?.data
    if (snapshot?.id !== this.campaign.id || snapshot.version !== schemaVersion || !Array.isArray(data) ||
      data.length !== this.length || data.some(n=>!Number.isSafeInteger(n) || (n|0) !== n)) return false
    this.buffer().set(data)
    const {x} = this
    const ok = Boolean(x.e.store_restore(x.h,this.addr,this.length))
    this.sync(true)
    return ok
  }
}
