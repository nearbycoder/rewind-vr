// Everything written down in a headset, painted to small textures and only when the words change.
import { canvas } from './electronics.js'
import { label,notepad,speech } from './clerk.js'
import { lesson } from './lessons.js'
import { people } from '../../content/people.js'

const BUBBLE=18,NOTEPAD=19,CAPTION=20,LABELS=21,TIP=22,ASIDE=32
// The same shares of the page as ROW_TOP and ROW_H in game/workplace.blood.
const top=.22,tall=.125

function lines(c,text,width,limit){
  const out=[]
  let line=''
  for(const word of String(text).split(/\s+/)){
    if(line&&c.measureText(line+' '+word).width>width){out.push(line);line=word}
    else line+=(line?' ':'')+word
  }
  if(line)out.push(line)
  if(out.length>limit){out.length=limit;out[limit-1]=out[limit-1].replace(/\W*\w*$/,'…')}
  return out
}

export class Notes {
  constructor(g){
    this.g=g
    this.last={}
    this.c={}
    for(const [id,w,h,alpha] of [[BUBBLE,1024,512,true],[NOTEPAD,640,800,false],[CAPTION,1024,256,true],[LABELS,1024,384,false],[TIP,1024,256,true]])
      this.c[id]=canvas(w,h).getContext('2d',{alpha})
  }
  put(id){this.g.host.renderer.setTexture(id,this.c[id].canvas)}
  fresh(id,value){
    const key=JSON.stringify(value)
    if(this.last[id]===key)return false
    this.last[id]=key
    return true
  }
  update(){
    const g=this.g
    this.labels()
    const said=this.said=speech(g)
    if(said&&this.fresh(BUBBLE,said))this.bubble(said)
    if(g.eva.text&&this.fresh(ASIDE,g.eva.text))this.aside(g.eva.text)
    const page=notepad(g)
    g.pad=page
    if(this.fresh(NOTEPAD,[page.head,page.sub,page.rows.map(r=>[r.text,r.done,Boolean(r.run)])]))this.page(page)
    const tip=label(g)
    this.tip=tip?.text?tip:null
    if(this.tip&&this.fresh(CAPTION,tip))this.caption(tip)
    const step=lesson(g)
    if(step&&this.fresh(TIP,step))this.teach(step)
  }
  labels(){
    if(!this.fresh(LABELS,1))return
    const c=this.c[LABELS]
    ;[['TOTAL','#27ddce','#0b1230'],['NO SALE','#ffb824','#0b1230'],['VOID FEE','#ff4478','#fff'],['OPEN','#12325f','#ffda47'],
      ['CLOSED','#7a1830','#ffedc7'],['RETURNS','#142963','#ffedc7'],['BK/R MEMBER','#ffda47','#142963'],['BELL','#142963','#ffedc7'],
      ['ON A ROLL','#dc2e43','#ffedc7'],['OUR REGULARS','#171733','#ffda47'],...people.map(p=>[p.name.toUpperCase(),'#ffedc7','#171733'])
    ].forEach(([text,back,ink],i)=>{
      const x=i%4*256,y=Math.floor(i/4)*64
      c.fillStyle=back;c.fillRect(x,y,256,64)
      c.fillStyle=ink;c.textAlign='center';c.font='900 47px "Barlow Condensed",sans-serif'
      c.fillText(text,x+128,y+48,236)
    })
    this.put(LABELS)
  }
  // A gold ticket over the arrow: what to do, and how.
  teach([text,sub]){
    const c=this.c[TIP]
    c.clearRect(0,0,1024,256)
    c.textAlign='center'
    let size=92
    do c.font='800 '+size+'px "Barlow Condensed",sans-serif'
    while(c.measureText(text).width>920&&(size-=4)>50)
    const big=c.measureText(text).width
    c.font='600 54px "Barlow Condensed",sans-serif'
    const w=Math.min(1016,Math.max(big,sub?c.measureText(sub).width:0)+92),h=sub?204:138,y=252-h
    c.fillStyle='#17132e';c.beginPath();c.roundRect((1024-w)/2,y,w,h,34);c.fill()
    c.fillStyle='#ffc62e';c.beginPath();c.roundRect((1024-w)/2+7,y+7,w-14,h-14,28);c.fill()
    c.fillStyle='#17132e'
    c.font='800 '+size+'px "Barlow Condensed",sans-serif'
    c.fillText(text,512,y+(sub?100:97),920)
    if(sub){c.fillStyle='#5b3208';c.font='600 54px "Barlow Condensed",sans-serif';c.fillText(sub,512,y+164,920)}
    this.put(TIP)
  }
  aside(text){
    const c=this.c[ASIDE]??=canvas(1024,256).getContext('2d',{alpha:true})
    c.clearRect(0,0,1024,256)
    c.font='700 68px "Barlow Condensed",sans-serif'
    c.textAlign='center'
    const words='Eva · '+text
    const body=c.measureText(words).width<=940?[words]:words.split(/(?<=\.) /)
    const h=body.length*76+32,y=(256-h)/2
    c.fillStyle='#0b1230f5'
    c.beginPath();c.roundRect(10,y,1004,h,28);c.fill()
    c.fillStyle='#76f7d9'
    body.forEach((line,i)=>c.fillText(line,512,y+78+i*76,945))
    this.put(ASIDE)
  }
  bubble({name,text}){
    const c=this.c[BUBBLE]
    c.clearRect(0,0,1024,512)
    const size=text.length>165?45:text.length>90?52:60
    c.font='600 '+size+'px Barlow,sans-serif'
    const body=lines(c,text,892,5)
    const h=112+body.length*(size+7)
    const y=440-h
    c.fillStyle='#fff8e4';c.strokeStyle='#142963';c.lineWidth=9;c.lineJoin='round'
    c.beginPath();c.roundRect(20,y,984,h,38);c.stroke();c.fill()
    c.beginPath();c.moveTo(66,440-6);c.lineTo(26,502);c.lineTo(168,440-6);c.closePath();c.fill()
    c.beginPath();c.moveTo(66,440);c.lineTo(26,502);c.lineTo(168,440);c.stroke()
    c.fillStyle='#c22b55';c.font='900 50px "Barlow Condensed",sans-serif'
    c.fillText(name.toUpperCase(),62,y+62,880)
    c.fillStyle='#17193a';c.font='600 '+size+'px Barlow,sans-serif'
    body.forEach((line,i)=>c.fillText(line,62,y+62+(i+1)*(size+7),900))
    this.put(BUBBLE)
  }
  page({head,sub,rows}){
    const c=this.c[NOTEPAD],w=640,h=800
    c.fillStyle='#fff3bf';c.fillRect(0,0,w,h)
    c.fillStyle='#e8405c';c.fillRect(54,0,3,h)
    c.fillStyle='#17193a';c.font='400 56px "Permanent Marker",cursive'
    c.fillText(head,76,84,540)
    c.fillStyle='#8a4b2a';c.font='600 33px Barlow,sans-serif'
    c.fillText(lines(c,sub,540,1)[0]??'',78,142,540)
    for(let i=0;i<6;i++){
      const y=h*(top+i*tall),r=rows[i]
      c.fillStyle='#8fb3d9';c.fillRect(0,y+h*tall-3,w,2)
      if(!r)continue
      if(r.run&&!r.done){c.fillStyle='#ffd84f';c.beginPath();c.roundRect(66,y+7,562,h*tall-15,14);c.fill()}
      c.strokeStyle='#17193a';c.lineWidth=5
      c.strokeRect(14,y+33,29,29)
      if(r.done){c.strokeStyle='#1c8a4c';c.lineWidth=9;c.beginPath();c.moveTo(14,y+46);c.lineTo(27,y+62);c.lineTo(52,y+22);c.stroke()}
      c.fillStyle=r.done?'#8c8570':r.text[0]==='!'?'#c01f3f':'#17193a'
      c.font='600 37px Barlow,sans-serif'
      const text=lines(c,r.text,540,2)
      text.forEach((line,j)=>c.fillText(line,78,y+(text.length>1?41:63)+j*38,550))
    }
    this.put(NOTEPAD)
  }
  caption({text,sub,bad}){
    const c=this.c[CAPTION]
    c.clearRect(0,0,1024,256)
    c.textAlign='center'
    let size=66
    c.font='700 '+size+'px "Barlow Condensed",sans-serif'
    let body=lines(c,text,930,sub?1:2)
    if(!sub&&c.measureText(text).width>930){size=58;c.font='700 '+size+'px "Barlow Condensed",sans-serif';body=lines(c,text,930,2)}
    const w=Math.min(1010,Math.max(...body.map(l=>c.measureText(l).width),sub?c.measureText(sub).width*.76:0)+80)
    const h=body.length*(size+8)+(sub?56:0)+34
    const y=(256-h)/2
    c.fillStyle=bad?'#7d1836f0':'#0b1230eb'
    c.beginPath();c.roundRect((1024-w)/2,y,w,h,26);c.fill()
    c.fillStyle='#fff4d8'
    body.forEach((line,i)=>c.fillText(line,512,y+(i+1)*(size+8)-4,w-40))
    if(sub){c.fillStyle='#67efdb';c.font='600 46px "Barlow Condensed",sans-serif';c.fillText(sub,512,y+h-24,w-40)}
    this.put(CAPTION)
  }
}
