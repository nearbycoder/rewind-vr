import { Mode as M, Phase as P, Hand as H, Incident as E, Upgrade as U } from '../../content/contract.js'
import { people, products } from '../../content/people.js'
import { cursed } from '../../content/nightmare.js'
import { layout } from '../../content/layout.js'
import { drawTrailer } from '../cinema/trailers.js'
import { createGame } from '../arcade/games.js'
import { cash,clock,code,outcome,clueNumber } from './dialogue.js'

export function canvas(w,h){
  const c=document.createElement('canvas')
  c.width=w;c.height=h
  return c
}
function text(c,str,x,y,size,color='#cbffd8',max=500,face='VT323') {
  c.fillStyle=color
  c.font=size+'px "'+face+'", monospace'
  c.fillText(str,x,y,max)
}
function fill(c,x,y,w,h,color) {c.fillStyle=color;c.fillRect(x,y,w,h)}
function solid(c,color='#081323') {fill(c,0,0,c.canvas.width,c.canvas.height,color)}
function scanlines(c,t){
  const {width:w,height:h}=c.canvas
  for(let i=0;i<h;i+=3)fill(c,0,i,w,1,'#00041835')
  fill(c,0,Math.floor((t*47)%h),w,3,'#dfffff0a')
  const edges=c.createRadialGradient(w/2,h/2,h*.31,w/2,h/2,h*.85)
  edges.addColorStop(0,'#00111f00');edges.addColorStop(1,'#02081899')
  fill(c,0,0,w,h,edges)
}

function terminal(c,s,time) {
  const {a}=s
  solid(c,'#081625')
  if(!a.power)return
  const down=a.incident===E.CRASH&&!a.resolved
  if(down)solid(c,'#143bba')
  const green='#72f4c0', cream='#fff6d7',gold='#ffc453'
  const line=(str,y,color=green,size=32)=>text(c,str,18,y,size,color,441)
  if(down){
    line('REGISTER ERROR 0E',70,cream,46)
    line('Tape drive not responding',120,cream)
    line('Reconnect modem to recover.',186,cream)
    line('Retry?  Y/N _',274,cream)
  }else if(a.mode===M.CHALLENGE){
    line('BK/R • CLUE '+clueNumber(a)+' OF 10',46,green,40)
    line(a.phase===P.REQUEST?'SCAN ONE CASE':outcome(s).toUpperCase(),103,cream,40)
    line(s.catalog[a.phase===P.REQUEST?a.selected:a.last_title]?.title.toUpperCase()??'ONE GUESS • 15 PTS PER HINT',150)
    line('STREAK  '+a.streak+'      BEST  '+a.best,204)
    line(a.score+' PTS',292,gold,68)
  }else{
    const paid=a.phase===P.RECEIPT
    const id=paid?a.last_title:a.selected
    line('BK/R • '+a.year+'        POS 0'+(a.location+1),42,green,38)
    fill(c,18,53,442,2,green)
    line(a.phase>=P.CLOSED?'STORE CLOSED':a.guest<0?'CLERK PASS':people[a.guest].name.toUpperCase()+(a.card?'    [MEMBER]':'    [GUEST]'),98,cream,36)
    line(id>=0?code(id)+'   '+s.catalog[id].title.toUpperCase():'SCAN A RENTAL',144)
    line(a.phase===P.RETURN?'RETURN IN PROGRESS':paid?'TRANSACTION CLOSED':a.guest===0&&!a.verified?'CHECK PHOTO ID':
      a.scanned?(a.card?'READY FOR PAYMENT':'SCAN MEMBER CARD'):a.card?'CARD OK • SCAN CASE':'READY FOR INPUT',185,green,29)
    fill(c,18,213,442,2,'#41747a')
    c.textAlign='right'
    text(c,cash(s.balance),457,280,62,gold,230)
    c.textAlign='left'
    text(c,paid?outcome(s).toUpperCase():'TOTAL',18,276,44,cream,195)
    line('> '+(a.online?'ONLINE':'LOCAL')+'  '+(a.power?'SP':'--')+(Math.floor(time)%2?' _':''),329,green,29)
  }
  scanlines(c,time)
}
function receipt(c,s) {
  const {a}=s
  solid(c,'#fff5d4')
  const line=(str,y,size=30)=>text(c,str,15,y,size,'#241f34',228)
  line('BE KIND, REWIND',53,38)
  line('FRIDAY '+a.day+' • '+a.year,89)
  line('--------------------',118)
  if(a.last_title>=0)line(s.catalog[a.last_title].title,151)
  if(a.last_guest>=0)line(people[a.last_guest].name,186)
  line('SNACKS '+cash(a.last_extra),219)
  line('FEES   '+cash(a.last_fee),254)
  line('TOTAL  '+cash(a.last_total),301,36)
  for(let x=17;x<237;x+=5) fill(c,x,329,1+(x*73%4),52,'#27252a')
  line('BACK NEXT FRIDAY',424)
}

// A deliberately low-resolution surveillance image drawn from the actual shelf layout,
// current position and customer. No second rendering pass through either eye.
function surveillance(c,s,t,x,z,cam) {
  const {a}=s
  solid(c,'#0d1b2a')
  if(!a.power)return
  const horror=a.mode===M.NIGHTMARE, future=horror && a.spooky>0
  c.save()
  c.translate(160,124)
  if(cam===1)c.scale(-1,1)
  c.transform(1,.049,-.18,.79,0,0)
  fill(c,-122,-124,244,248,'#304552')
  const px=x=>x*19.4,pz=z=>(z+3.25)*18.5
  for(const rack of layout.racks){
    const [x,,z,angle]=rack.pose
    const w=rack.columns*4,h=13
    c.save()
    c.translate(px(x),pz(z))
    c.rotate(angle*Math.PI/180)
    fill(c,-w/2,-h/2,w,h,'#122133')
    fill(c,-w/2,-h/2,w,3,'#869fac')
    for(let i=0;i<rack.columns;i++)fill(c,i*4-w/2,-2,3,6,i%2?'#536973':'#455666')
    c.restore()
  }
  fill(c,-53,41,97,19,'#0d1c28')
  fill(c,-54,37,98,16,'#849aa6')
  fill(c,-32,40,10,12,'#475965')
  fill(c,15,39,14,11,'#475965')
  const dot=(x,z,color)=>{
    c.fillStyle=color;c.beginPath();c.ellipse(px(x),pz(z),7,9,0,0,Math.PI*2);c.fill()
    fill(c,px(x)-2,pz(z)-4,4,5,'#0a1525')
  }
  if(a.guest>=0)dot(-.085,-1.42,'#eee9d9')
  if(a.guest===7)dot(.32,-1.51,'#dae7e2')
  if(x<8)dot(x,z,'#5edad6')
  if(future){
    // A second clerk keeps approaching even when the player is alone.
    dot(.09,-8.3+((t*.41)%5),'#ff6385')
    if(a.spooky===2)dot(-x,1.2,'#ff6385')
  }
  c.restore()
  const label=future?'NEXT FRI  /  '+(a.year+1):'CAM 0'+(cam+1)+'  /  '+a.year
  text(c,label,13,28,23,'#e8f2e4')
  if(t%1.3<.9)text(c,'● REC',240,28,23,'#fc577c')
  text(c,future?'RECORDING  -'+clock(600-(t*10)%600):'19:'+String(Math.floor(t/60)%60).padStart(2,'0')+':'+String(Math.floor(t)%60).padStart(2,'0'),16,224,22,'#c5e6de')
  scanlines(c,t)
}
function tracking(c,t,str) {
  const {width:w,height:h}=c.canvas
  const y=(t*80)%(h+20)-10
  for(let i=0;i<11;i++) {
    fill(c,0,y+i*1.8,w,1,'#c1dfef4b')
    fill(c,(Math.sin(i*32.9+t*37)+1)*w*.42,y+i*1.8,70,2,'#07163171')
  }
  if(str){
    fill(c,0,h*.6,w,h*.19,'#030814df')
    text(c,str,w*.04,h*.72,w*.058,'#ffd8da',w*.92)
  }
}

export class Electronics {
  constructor(host){
    this.host=host
    this.s=host.store
    this.buffers={}
    this.nextTV=0
    this.nextCamera=0
    this.terminalRev=-1
    this.lastReceipt=''
    this.art=-2
    this.camera=0
    this.demo=0
    this.vcrOn=true
    this.show=''
    this.covers=new Map()
    const sizes={7:[480,360],8:[480,360],9:[480,360],11:[320,240],12:[360,540],16:[256,461]}
    for(const [id,[w,h]] of Object.entries(sizes))this.buffers[id]=canvas(w,h).getContext('2d',{alpha:false})
    this.resetGame()
    this.update(true)
  }
  screen(id){return this.buffers[id].canvas}
  upload(id){this.host.renderer.setTexture(id,this.screen(id))}
  resetGame() {
    createGame(0).draw(this.buffers[8],480,360)
    this.upload(8)
  }
  cover(id){
    if(id<0)return
    if(this.covers.has(id))return this.covers.get(id)
    const img=new Image()
    img.src='covers/'+id+'.webp'
    this.covers.set(id,img)
    if(this.covers.size>14)this.covers.delete(this.covers.keys().next().value)
    return img
  }
  jacket(id){
    if(this.art===id)return
    this.art=id
    const c=this.buffers[12]
    solid(c,'#182347')
    this.upload(12)
    if(id<0)return
    const img=this.cover(id)
    img.decode().then(()=>{
      if(this.art!==id)return
      c.drawImage(img,0,0,360,540)
      this.upload(12)
    }).catch(()=>{})
  }
  update(force=false) {
    const {host,s}=this,{a}=s
    const now=host.time,x=host.signal[12],z=host.signal[14]
    const near=Math.hypot(x+.8,z+.7)<3.4
    this.jacket(a.selected)
    if(force||this.terminalRev!==s.revision) {
      terminal(this.buffers[9],s,now)
      this.upload(9)
      this.terminalRev=s.revision
      const key=a.last_title+'/'+a.last_total+'/'+a.served
      if(key!==this.lastReceipt) {
        receipt(this.buffers[16],s)
        this.upload(16)
        this.lastReceipt=key
      }
    }
    if(force || (now>=this.nextCamera && (near||this.show==='camera'||a.realm===1))){
      surveillance(this.buffers[11],s,now,x,z,this.camera)
      this.upload(11)
      this.nextCamera=now+(this.show==='camera'?.1:.31)
    }
    if(a.hand===H.CONSOLE&&a.playing&&a.power)return
    if(force || (now>=this.nextTV && (near||this.show==='video'||a.realm===1))){
      const c=this.buffers[7]
      const insert=a.hand===H.PLAYER
      const id=insert?a.selected:(this.demo||Math.max(0,a.staffpick))
      const item=s.catalog[id]
      if(!a.power || !this.vcrOn)solid(c)
      else if(a.hand===H.CONSOLE){
        solid(c,'#0c1331')
        text(c,'BK/R   •   CARTRIDGE READY',29,62,36,'#79f2d1')
        text(c,s.catalog[a.selected].title.toUpperCase(),29,136,45,'#ffcf39',422)
        for(const [y,color,label] of [[195,'#ff4359','START GAME'],[258,'#9868ff','EJECT CARTRIDGE']]){
          fill(c,30,y,34,30,color)
          text(c,label,86,y+28,38,'#fff4d8')
        }
        scanlines(c,now)
      }
      else {
        const t=insert?Math.min(23.98,s.stock[id].position/10):(now+5.2)%24
        drawTrailer(c,item,t,480,360)
        if(a.mode===M.NIGHTMARE){
          if((a.spooky>0 || !insert) && now%6<3)c.drawImage(this.screen(11),0,0,480,360)
          tracking(c,now,cursed[a.spooky]?.tracking)
        }
        if(insert){
          const label=(a.motor?'◀◀  REW':a.playing?'PLAY':'STOP')+'   '+clock(t*10)
          fill(c,19,19,169,39,'#081527bd')
          text(c,label,28,49,29,'white',145)
          if(a.motor)tracking(c,now*6)
        }
        scanlines(c,now)
      }
      this.upload(7)
      this.nextTV=now+(this.show==='video'?1/24:host.xr?1/9:1/14)
    }
  }
}
