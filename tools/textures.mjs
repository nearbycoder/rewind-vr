import { loadImage } from '@napi-rs/canvas'
import { fileURLToPath } from 'node:url'
import { mkdirSync } from 'node:fs'
import { catalog } from '../content/catalog.mjs'
import { scene,loadFonts,save,random,rect,rounded,line,poly,ellipse,grad,glow,text,sheets } from './paint.mjs'

const gold='#ffca36',cream='#fff1ce',navy='#111537',blue='#1c3caf',pink='#ff497a',aqua='#43fcd9'
const labels = [
  'BE KIND, REWIND','ACTION','HORROR','COMEDY','FAMILY','SCI-FI','CLASSICS','NEW RELEASES',
  'VIDEO GAMES','STAFF PICKS','THIS WEEK','SNACK BAR','RETURNS','CART CAPER','MIDNIGHT DROP','THANK YOU!',
  'Fizz!','QUICK REWIND','0:00:00   SP','◀◀  REW','BE KIND • REWIND','2 NIGHTS • $2.99','NOVA   16','CLEANING KIT',
  'HOT POPCORN','MEMBERS ONLY','EXPANSION','ICE COLD','POWER','CD    01   03:15','CASH ONLY','REWIND • EAST'
]
function signs(c,id,w,h) {
  const special = [12,15,16,24,30].includes(id)
  const black = [17,18,20,22,29].includes(id)
  const flip = [5,7,10,19,21,23,25,28].includes(id)
  const bg = special?'#c82b52':black?'#101a2b':flip?gold:blue
  const fg = special?cream:black?aqua:flip?navy:cream
  const arcade = id===13 || id===14
  rect(c,0,0,w,h,arcade?grad(c,0,0,w,h,'#6f1d6a',navy,'#0e547b'):bg)
  if(!black) {
    rect(c,0,6,w,5,fg);rect(c,0,h-11,w,5,fg)
    for (let i=0;i<3;i++) {
      const tint=[pink,flip?'#1042af':gold,aqua][i]
      for(const d of [-1,1]) {
        c.save()
        if(d<0){c.translate(w,h);c.rotate(Math.PI)}
        poly(c,tint, -20+i*12,14, -10+i*12,14, -34+i*12,114,-44+i*12,114)
        c.restore()
      }
    }
  }
  if(arcade) {
    for(let i=0;i<250;i++)rect(c,(i*137)%w,(i**2*37)%h,2,2,'#98ccff')
    c.shadowBlur=12;c.shadowColor=pink
  }
  c.translate(w/2,h/2)
  if(!black)c.transform(1,0,-.15,1,0,0)
  const copy=labels[id]
  const type = arcade?'Press Start 2P':black?'Space Mono':'Barlow Condensed'
  const fontSize = arcade?50:black?62:90
  if(!flip&&!black)text(c,copy,2,4,fontSize,navy,type,arcade?400:900,w*.884)
  text(c,copy,0,0,fontSize,id===0||arcade?gold:fg,type,arcade?400:900,w*.884)
}
function decal(c,id,w,h,beast) {
  c.save()
  c.scale(w/256,h/256)
  if(id===0) {
    c.shadowBlur=14;c.shadowColor=pink
    rounded(c,6,54,244,148,46,navy);rounded(c,13,61,230,134,37,aqua);rounded(c,19,67,218,122,33,navy)
    c.shadowColor='#ff154b'
    text(c,'OPEN',128,131,98,'#ff6390','Barlow Condensed',900,204)
  } else if(id===1) {
    c.beginPath()
    c.moveTo(2,205)
    for(const [x,y] of [[29,144],[43,150],[65,127],[77,132],[103,89],[118,78],[122,66],[136,59],[158,67],[170,63],[192,86],[221,90],[249,112],[234,134],[214,129],[211,140],[181,130],[169,139],[189,182],[223,177],[243,199],[200,209],[138,190],[76,217],[8,230]]) c.lineTo(x,y)
    c.closePath();c.strokeStyle=cream;c.lineWidth=8;c.stroke();c.clip()
    c.drawImage(beast,151,176,535,534,0,0,256,256)
  } else if (id===2||id===8) {
    ellipse(c,128,128,117,117,cream)
    ellipse(c,128,128,109,109,id===2?blue:'#e33352')
    ellipse(c,128,128,95,95,gold)
    text(c,id===2?'2 FOR':'POP',126,94,51,navy)
    text(c,id===2?'$3':'CORN',126,151,id===2?109:65,navy)
  } else if(id===3||id===5) {
    const xy=[]
    for(let j=0;j<32;j++) {
      const a=j*Math.PI/16,r=j%2?99:126
      xy.push(128+Math.cos(a)*r,128+Math.sin(a)*r)
    }
    poly(c,id===3?pink:gold,...xy)
    text(c,id===3?'OUT':'HOT',128,126,94,id===3?cream:navy)
  } else if(id===4) {
    rect(c,8,53,240,145,'#fff2a1')
    for(let i=0;i<5;i++)rect(c,9,80+i*26,238,1,'#5f86b777')
    rect(c,86,42,93,23,'#c9cbbbcb')
    text(c,'I laughed so hard',128,94,21,navy,'Permanent Marker',400,217)
    text(c,'I lost my retainer.',128,122,21,navy,'Permanent Marker',400,227)
    text(c,'– Mel',171,161,25,blue,'Permanent Marker',400)
  } else if(id===6) {
    line(c,'#fff4b3',6,128,0,128,49)
    ellipse(c,128,132,87,87,grad(c,54,50,181,205,'#fff778','#f2364c','#af103e'))
    ellipse(c,107,104,21,21,'#fffd9e9a');rect(c,104,30,48,28,gold)
    line(c,cream,9,44,126,71,149,99,122,128,151,155,122,182,150,211,126)
  } else if(id===7) {
    rounded(c,3,45,250,166,12,gold)
    rect(c,4,73,248,61,blue)
    text(c,'BE KIND, REWIND',125,100,32,cream,'Barlow Condensed',900,220)
    text(c,'MEMBER  •  1998',83,165,16,navy,'Space Mono',700,142)
    for(let j=0;j<26;j++)rect(c,166+j*2.8,151,j%2+1,29,navy)
  } else if(id===9) {
    ellipse(c,128,146,109,88,'#ed6821')
    line(c,'#49be85',21,128,78,119,25)
    poly(c,navy,57,141,80,94,108,147)
    poly(c,navy,147,142,175,94,198,141)
    poly(c,navy,59,170,92,184,113,170,138,191,165,174,199,163,164,211,105,216)
  } else if(id===10||id===11) {
    rounded(c,12,22,232,207,6,cream)
    rect(c,15,28,226,61,id===10?blue:'#d82655')
    text(c,id===10?'VIDEO CLUB':'PLEASE REWIND',128,54,36,cream,'Barlow Condensed',900,212)
    for(let i=0;i<54;i++)rect(c,33+i*3.54,108,(i**2*19)%3+1,68,navy)
    text(c,'001  1998  0042',128,201,20,navy,'Space Mono',700)
  } else {
    rounded(c,7,9,242,238,36,[navy,pink,blue,gold][id%4])
    text(c,['PLAY','EJECT','STOP','ORDER'][id-12],128,124,65,id===15?navy:cream)
  }
  c.restore()
}

function carpet() {
  const can=scene(768,768), c=can.getContext('2d'),rnd=random()
  rect(c,0,0,768,768,'#211c48')
  const colors=['#b53471','#276f96','#cd9e47','#413d85','#bd5150']
  for(let i=0;i<240;i++){
    const px=rnd()*768,py=rnd()*768,angle=rnd()*Math.PI*2,kind=Math.floor(rnd()*6),color=colors[i%5]
    for(const dx of [-768,0,768])for(const dy of [-768,0,768]){
      if(px+dx < -40 || px+dx>808 || py+dy< -40 || py+dy>808)continue
      c.save(); c.translate(px+dx,py+dy);c.rotate(angle);c.globalAlpha=.74
      if(kind===0)line(c,color,3,-14,-9,16,-6,-1,15,-14,-9)
      if(kind===1)line(c,color,4,-18,3,-9,-8,0,6,11,-10,18,2)
      if(kind===2)for(const d of [-6,0,6])rect(c,d,-9,3,18,color)
      if(kind===3){ellipse(c,0,0,9,9,color);ellipse(c,0,0,6,6,'#211c48')}
      if(kind===4)rect(c,-3,-3,6,6,color)
      if(kind===5)line(c,color,3,-8,-7,8,7,0,0,-9,8,8,-9)
      c.restore()
    }
  }
  for(let j=0;j<41000;j++)rect(c,rnd()*768,rnd()*768,1+2*rnd(),1+2*rnd(),j%2?'#070c2499':'#8282b122')
  return can
}

function parkingLot(){
  const can=scene(2048,768),c=can.getContext('2d'),rnd=random(236)
  rect(c,0,0,2048,768,grad(c,0,0,0,768,'#03061d','#1d2363','#7a3676','#191536','#0b1229'))
  glow(c,820,289,258,'#ff8394',.65)
  for(let i=0;i<130;i++)rect(c,rnd()*2048,rnd()*262,1+rnd(),1+rnd(),'#f6cafeaa')
  for(let i=0;i<53;i++) {
    let x=i*42,y=154+rnd()*190
    rect(c,x,y,64,322,'#151837')
    for(let j=0;j<11;j++)for(let k=0;k<3;k++)if(rnd()<.43)rect(c,x+5+k*13,y+12+j*19,7,8,j%2?'#ed966e':'#8ca9ec')
  }
  for(let i=0;i<8;i++){
    const x=i*269-62, y=284+rnd()*20
    rect(c,x,y,265,121,'#0d1231');rect(c,x+3,y+7,258,8,i%2?pink:'#2c61ba')
    for(let j=0;j<10;j++)rect(c,x+6+25*j,y+57,20,44,rnd()>.3?'#f28e49':'#55426d')
    text(c,['PIZZA','LAUNDRY','JUNE’S DINER','OPEN 24 HRS','FLOWERS','SOUND SHOP','TAKEOUT','PIZZA'][i],x+123,y+35,28,i%2?cream:aqua)
    glow(c,x+122,y+66,128,i%2?'#fa297d':'#ff9f45',.32)
  }
  rect(c,0,403,2048,365,grad(c,0,403,0,768,'#303457','#0a122d','#191b35'))
  for(let i=0;i<24;i++){
    const x=i*97,y=306+rnd()*74
    glow(c,x,y,56,i%3 ? '#f86874':'#43bfea',.4)
    for(let j=0;j<32;j++)rect(c,x+rnd()*68-28,409+rnd()*285,rnd()*62,.7+rnd()*2,i%3?'#dc4d7455':'#267db966')
  }
  for(let i=0;i<11;i++)line(c,'#9391bc77',4,i*186,434,i*274-413,668)
  for(let i=0;i<6;i++) {
    let x=55+333*i
    rect(c,x,154,8,263,navy);rect(c,x,154,54,7,navy)
    rect(c,x+27,159,38,8,cream);glow(c,x+43,162,93,'#ffc77d',.85)
    poly(c,'#ffbf6524',x+27,167,x+65,167,x+150,420,x-78,420)
    c.beginPath();c.moveTo(x,183);c.quadraticCurveTo(x+170,221,x+335,183);c.strokeStyle='#070d26';c.lineWidth=3;c.stroke()
  }
  for(let i=0;i<5;i++) {
    let x=[168,605,975,1457,1801][i],y=453+Math.floor(rnd()*69)
    const paint=['#e4b34e','#6a315c','#1e4367','#8d172d','#65174a'][i]
    ellipse(c,x,y+16,138,21,'#070d25')
    rounded(c,x-104,y-55,213,62,14,paint)
    poly(c,paint,x-78,y-54,x-52,y-96,x+44,y-96,x+86,y-54)
    poly(c,'#0e1941',x-67,y-56,x-45,y-89,x+40,y-89,x+72,y-56)
    rect(c,x-12,y-92,6,40,paint)
    for (let d of [-1,1]){ellipse(c,x+d*66,y+2,23,23,'#090e1f');ellipse(c,x+d*66,y+2,12,12,'#3c4970')}
    rect(c,x-112,y-34,21,12,cream);rect(c,x+88,y-35,17,13,pink)
    glow(c,x-103,y-29,91,'#ffc97b',.72);glow(c,x+90,y-33,52,'#ff2463',.7)
  }
  for(let i=0;i<4300;i++) {
    const x=rnd()*2048,y=rnd()*768
    line(c,'#adcdfc46',.4+rnd(),x,y,x-3,y+7+rnd()*19)
    if(i%5===0)ellipse(c,x,y,2,3,'#dde8ff42')
  }
  return can
}

// Sixteen mineral-fibre tiles in a white metal grid. One of them has seen a leak.
function ceiling(){
  const can=scene(1024,1024),c=can.getContext('2d'),rnd=random(41)
  for(let i=0;i<16;i++){
    const x=i%4*256,y=(i>>2)*256
    rect(c,x,y,256,256,['#d9d0c2','#d3cabd','#d6cdc1','#cfc6bb'][Math.floor(rnd()*4)])
    c.save();c.beginPath();c.rect(x,y,256,256);c.clip()
    for(let j=0;j<900;j++){
      const px=x+rnd()*256,py=y+rnd()*256
      if(j%3)ellipse(c,px,py,.6+rnd()*1.5,.6+rnd()*1.2,'#8d827dbb')
      else line(c,'#a59a93aa',1,px,py,px+rnd()*9-4,py+rnd()*5-2)
    }
    if(i===6){glow(c,x+190,y+70,90,'#a67a48',.24);glow(c,x+200,y+62,48,'#8a5f38',.2)}
    rect(c,x,y,256,9,'#f3ecdf');rect(c,x,y,9,256,'#f3ecdf')
    rect(c,x,y+9,256,4,'#6d6264aa');rect(c,x+9,y,4,256,'#6d6264aa')
    c.restore()
  }
  return can
}
// The covers that hang on walls, big enough to walk up to. Room.architecture and Room.awning count on this order.
const hung=[2,3,4,5,6,7,1,0]

export async function textures(dir='dist') {
  loadFonts(dir+'/fonts')
  const path=dir+'/textures/'
  mkdirSync(path,{recursive:true})
  const art=await loadImage(dir+'/covers/0.webp')
  const output=(n,can,q=92)=>save(can,path+n+'.webp',q)
  output(3,sheets(512,128,4,8,signs))
  output(4,sheets(320,320,4,4,(...args)=>decal(...args,art)))
  output(5,carpet(),88)
  output(6,parkingLot(),90)
  output(23,ceiling(),88)
  const wall=scene(2048,1536),w=wall.getContext('2d')
  for(const [i,id] of hung.entries())w.drawImage(await loadImage(dir+'/covers/'+id+'.webp'),i%4*512,(i>>2)*768,512,768)
  output(24,wall,88)
  output(13,sheets(1024,392,1,3,(c,i,w,h)=>{
    const shade=[pink,gold,aqua][i]
    rect(c,0,0,w,h,grad(c,0,0,0,h,navy,'#01071b',shade))
    glow(c,512,185,240,shade,.52)
    text(c,['THE FOURTH WALL','LEVEL P4','BLOOD CIRCUIT'][i],512,132,67,cream,'Barlow Condensed',900,814)
    text(c,['ONE EYE STAYS OPEN','NO PARKING AFTER EXTINCTION','FOLLOW THE DEAD CHANNEL'][i],512,218,25,shade,'Space Mono',700,847)
    for(let j=0;j<h;j+=5)rect(c,0,j,w,2,'#02091961')
  }))
  for(const id of [14,15]){
    const can=scene(256,256),c=can.getContext('2d')
    if(id===14)glow(c,128,128,128,'#ffffff')
    else {const g=c.createRadialGradient(128,128,44,128,128,127);g.addColorStop(0,'#03051bec');g.addColorStop(1,'#06072400');rect(c,0,0,256,256,g)}
    output(id,can)
  }
  const rnd=random(1998)
  output(17,sheets(512,160,3,3,(c,id,w,h)=>{
    rect(c,0,0,w,h,'#131429')
    for(let j=0;j<16;j++){
      const x=32*j, y=rnd()*7, title=catalog[(id*16+j)%catalog.length].title
      const color=[blue,pink,'#894c89','#284876','#1c2030','#258784',cream,'#c46129','#b01630','#464587',gold,'#2573be','#724787'][Math.floor(rnd()*13)]
      rect(c,x+1,y+3,29,h-6,color)
      c.save();c.translate(x+15,y+71);c.rotate(Math.PI/2)
      text(c,title.toUpperCase(),0,0,18,color===gold||color===cream?navy:cream,'Barlow Condensed',900,111)
      c.restore()
      rect(c,x+4,133,22,19,cream);rect(c,x+7,138,16,5,navy)
      rect(c,x+2,y+4,3,h,'#ffffff33')
    }
  }))
}
if(process.argv[1]===fileURLToPath(import.meta.url))await textures()
