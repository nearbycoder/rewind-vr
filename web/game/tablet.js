import { canvas } from './electronics.js'
import { cash } from './dialogue.js'
import { games } from '../arcade/games.js'
import { Spot as Z, Hand as H } from '../../content/contract.js'

const ink='#0b1230',cream='#fff4d8',gold='#ffca33',pink='#ff7197',aqua='#67efdb',slate='#243561'
function box(c,x,y,w,h,color,r=0) {
  c.fillStyle=color
  if(!r)c.fillRect(x,y,w,h)
  else{c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
}
function type(c,label,x,y,w,size,color=cream,face='Barlow Condensed',weight=700) {
  c.font=weight+' '+size+'px "'+face+'",sans-serif'
  c.fillStyle=color
  c.fillText(label,x,y,w)
}
function wrap(c,str,x,y,w,lines=3,size=27,fg=cream){
  c.font='600 '+size+'px Barlow,sans-serif'
  c.fillStyle=fg
  const words=String(str).trim().split(/\s+/)
  let line='',row=0
  for(const word of words){
    if(line&&c.measureText(line+' '+word).width>w && row<lines-1){
      c.fillText(line,x,y+row*(size+4),w)
      row++;line=word
    }else line+=(line?' ':'')+word
  }
  c.fillText(line,x,y+row*(size+4),w)
}

export function paged(panel,sheet,count=6){
  const q=panel.query?.trim().toLowerCase()
  const list=q?sheet.items.filter(b=>b.label.toLowerCase().includes(q)):sheet.items
  const pages=Math.max(1,Math.ceil(list.length/count))
  panel.page=Math.min(panel.page,pages-1)
  const start=panel.page*count
  return {buttons:list.slice(start,start+count),pages,current:panel.page,total:list.length}
}
export function controls(g){
  if(g.media==='game')return ['left','up','down','right','action']
  if(g.media==='camera')return ['channel']
  if(g.media==='video'&&g.s.a.hand!==H.PLAYER)return ['power']
  return ['rewind','play']
}
export function transport(g,key){
  const a=g.s.a
  return {left:'◀',right:'▶',up:'▲',down:'▼',action:'ACTION',channel:'Switch camera',
    power:g.electronics.vcrOn?'TV off':'TV on',rewind:'◀◀  Rewind',
    play:(g.media==='demo'?!g.clipPaused:a.playing)?'Ⅱ  Pause':'▶  Play'}[key]
}
export function channel(g){
  if(g.media==='game')return games[g.gameId].title
  if(g.media==='demo')return g.s.catalog[g.clip].title
  if(g.media==='camera')return 'Security • camera '+(g.electronics.camera+1)
  return g.s.a.hand===H.PLAYER?g.s.catalog[g.s.a.selected]?.title:'Counter CRT'
}

export class Tablet {
  constructor(g){
    this.g=g
    this.c=canvas(1024,768).getContext('2d',{alpha:false})
    this.targets=[]
    this.hot=-1
    this.paint()
  }
  target(x,y,w,h,run,key='') {
    const id=this.targets.length
    this.targets.push({x,y,w,h,run,key})
    return this.hot===id
  }
  key(name,x,y,w,h,run,key=''){
    const c=this.c,hot=this.target(x,y,w,h,run,key)
    box(c,x,y,w,h,hot?gold:slate,10)
    c.textAlign='center'
    type(c,name,x+w/2,y+h/2+10,w-16,31,hot?ink:cream)
    c.textAlign='left'
  }
  video(){
    const g=this.g,c=this.c
    type(c,channel(g),26,49,750,38)
    this.key('× Close',836,9,170,54,()=>g.closeMedia())
    box(c,121,71,782,589,'#050a19',9)
    const items=controls(g)
    const w=980/items.length
    for(let i=0;i<items.length;i++){
      const key=items[i]
      this.key(transport(g,key),26+i*w,672,w-9,76,()=>{if(g.media!=='game')g.control(key)},key)
    }
    this.project()
  }
  project() {
    if(!this.g.projection||this.g.media==='game')return
    this.c.drawImage(this.g.projection,128,77,768,576)
    this.upload()
  }
  upload(){this.g.host.renderer.setTexture(10,this.c.canvas)}
  paint(){
    const {g,c}=this
    this.targets=[]
    box(c,0,0,1024,768,ink)
    if(g.media&&g.media!=='game')return this.video()
    if(!g.sheet || !g.panel){this.idle();return}
    const {buttons,pages,current}=paged(g.panel,g.sheet)
    const {sheet,s:{a}}=g
    const tiny=g.settings.large?28:24
    box(c,0,0,1024,7,gold)
    this.key('‹ Back',17,18,127,56,()=>g.back())
    type(c,sheet.kicker,163,55,438,25,aqua,'Space Mono')
    type(c,(g.s.free?'∞':cash(a.cash))+'  •  '+a.year,641,54,218,28,gold)
    this.key('× Close',868,18,138,56,()=>g.close())
    type(c,sheet.title,26,124,958,46,gold)
    wrap(c,sheet.body,28,161,970,3,g.settings.large?30:27)
    for(let i=0;i<buttons.length;i++) {
      const item=buttons[i]
      const x=i%2?519:20,y=247+Math.floor(i/2)*110
      const hot=this.target(x,y,486,101,()=>g.use(item))
      let bg=hot?gold:item.kind==='main'?'#255cc2':item.kind==='warn'?'#782e54':'#203059'
      box(c,x,y,486,101,bg,10)
      let offset=17
      if(item.cover>=0){
        const pic=g.electronics.cover(item.cover)
        if(pic?.complete&&pic.naturalWidth)c.drawImage(pic,x+9,y+7,58,87)
        else if(pic && !pic.onPaint) {
          pic.onPaint=true
          pic.decode().then(()=>{if(g.host.xr&&g.panel)this.paint()}).catch(()=>{})
        }
        offset=80
      }
      const area=472-offset
      type(c,item.label,x+offset,y+(item.detail?40:62),area,g.settings.large?36:33,hot?ink:cream)
      if(item.detail)wrap(c,item.detail,x+offset,y+69,area,2,tiny,hot?ink:'#cde6fb')
    }
    if(pages>1){
      this.key('‹ Prev',18,580,144,55,()=>g.ui.changePage(-1))
      type(c,(current+1)+' / '+pages,181,619,118,27)
      this.key('Next ›',300,580,144,55,()=>g.ui.changePage(1))
    }
    if(g.message)wrap(c,g.message,pages>1?460:26,610,pages>1?536:976,2,24,g.warning?pink:aqua)
    const bottom=g.clipboard?[['Resume','guide'],['Go to','travel'],['Settings','settings'],['Menu','menu']]:
      [['Log off','guide'],['Office','manager'],['Orders','orders'],['Report','report']]
    bottom.forEach(([name,id],i)=>this.key(name,19+249*i,668,237,79,()=>g.goto(id)))
    this.upload()
  }
  // What the office PC shows until somebody sits down at it. Touch anywhere to sign in.
  idle(){
    const {g,c}=this,{a}=g.s
    this.target(0,0,1024,768,()=>g.goto('manager'))
    box(c,0,0,1024,768,'#0b5a73')
    box(c,0,704,1024,64,'#b9bdc6')
    box(c,12,714,176,44,'#d9dce3',3)
    type(c,'■ START',28,748,150,34,'#17193a','VT323')
    type(c,'$'+(a.cash/100).toFixed(2)+'   '+a.year,790,748,222,34,'#17193a','VT323')
    box(c,212,214,600,300,'#c9ccd3',4)
    box(c,220,222,584,46,'#142963')
    type(c,'BK/R STORE MANAGER 3.1',236,256,540,32,cream,'VT323')
    type(c,'Orders, upgrades, prices,',256,338,520,44,'#17193a','VT323')
    type(c,'members and closing reports.',256,384,520,44,'#17193a','VT323')
    box(c,366,424,292,62,'#142963',4)
    type(c,'TOUCH TO SIGN IN',396,466,250,40,gold,'VT323')
    this.upload()
  }
  at(sig){
    const x=sig[3]*1024,y=sig[4]*768
    return this.targets.findIndex(t=>x>=t.x&&x<t.x+t.w&&y>=t.y&&y<t.y+t.h)
  }
  hover(sig){
    const id=sig[0]===Z.XR_KEY?this.at(sig):-1
    if(id!==this.hot){this.hot=id;this.paint()}
  }
  tap(g,sig){
    const hit=this.targets[this.at(sig)]
    if(!hit)return
    g.mix.play('key',.5)
    hit.run()
  }
  aim(g,sig){
    const x=sig[3]*1024,y=sig[4]*768
    const id=sig[0]===Z.XR_KEY?this.targets.findIndex(t=>x>=t.x&&x<t.x+t.w&&y>=t.y&&y<t.y+t.h):-1
    if(id!==this.hot){this.hot=id;this.paint()}
    const hit=this.targets[id]
    g.ui.xrButton=sig[8]?hit?.key:null
    if(sig[2]===1 && hit){
      g.host.haptic(.22,25)
      g.mix.play('button',.27)
      hit.run()
    }
  }
}
