import {TAU} from './ink.js'
import {witness} from './press.js'
import {evergreen} from './places.js'

const flight = (a,p,x,y,scale) => a.group(x,y,0,() => {
  a.shape(p.ink,'M-22 -8 Q-4 -7 0 -1 Q6 -15 20 -12 Q6 -10 0 4 Q-3 -2 -22 -8Z')
},scale)

export function snowflakes(a,p,count=98) {
  for (let i=0;i<count;i++) {
    const x=a.between(-3,360),y=a.between(0,364)
    if (i%10) a.circle(p.paper+'c3',x,y,a.between(.56,2.1))
    else a.flare(p.paper,x,y,a.between(3,7),a.rand())
  }
}

export function cottage(a,p,x,y,s=1,{snow=false,haunted=false}={}) {
  const {rect,group,line,poly,shape,glow,oval,rand} = a
  const {dark,ink,mid,base,lit,spot,paper} = p
  const light = haunted ? spot : p.gold ? paper : spot
  group(x,y,0,() => {
    oval(ink+'8c',10,-1,111,11)
    rect(ink,35,-155,19,59)
    rect(mid,38,-149,6,41)
    rect(ink,31,-155,27,6)
    if (snow) {
      for(let i=0;i<8;i++) oval(paper+'70',45+Math.sin(i)*5-i*5,-156-i*8,8+i*2,6)
      rect(paper,30,-159,29,4)
    }
    rect(dark,-90,-82,180,86)
    poly(ink,-102,-84,-32,-135,66,-135,105,-84)
    poly(mid,-99,-83,-34,-130,62,-130,96,-84)
    for(let i=0;i<7;i++) line(dark,2,-97+i*9,-86-i*6,96-i*4,-86-i*6)
    if(snow) shape(paper,'M-97 -89 -32 -138 67 -138 104 -87 Q90 -90 80 -86 L71 -91 54 -92 46 -85 43 -91 31 -91 28 -86 24 -90 6 -99Z')
    for(let j=0;j<12;j++) line(ink,.87,-89,-77+j*6,89,-77+j*6)
    poly(ink,-69,5,-69,-88,-29,-144,14,-88,14,5)
    poly(mid,-64,3,-64,-83,-28,-131,7,-83,7,3)
    poly(ink,-87,-78,-30,-156,28,-79,19,-72,-29,-137,-79,-73)
    if(snow) line(paper,6,-84,-81,-30,-156,25,-82)
    if(haunted) {
      poly(ink,49,-95,49,-157,65,-209,84,-157,84,-88)
      rect(light,61,-157,7,18)
      line(ink,1.65,65,-217,65,-191)
      line(ink,1.65,59,-213,73,-213)
      poly(ink,-83,-109,-66,-159,-51,-115)
    }
    for(const [x,y,w,h] of [[-28,-92,19,24],[33,-52,18,24],[69,-52,18,24],[-49,-50,15,21],[-8,-50,15,21]]) {
      rect(ink,x-w*.5-4,y-h*.5-3,w+8,h+8)
      rect(rand()>.14?light:lit,x-w*.5,y-h*.5,w,h)
      line(ink,1.6,x,y-h*.5,x,y+h*.5)
      line(ink,1.6,x-w*.5,y,x+w*.5,y)
      if (snow) rect(paper,x-w*.5-4,y-h*.5-5,w+8,4)
      if (rand()>.5) glow(x,y,31,light+'57')
    }
    rect(ink,-42,-42,27,45)
    rect(light,-38,-38,19,34)
    poly(dark,-39,-38,-28,-33,-28,-10,-39,-4)
    rect(ink,-73,-9,101,8)
    line(ink,5,-72,-58,-72,-5,21,-5,21,-57)
    line(ink,3,-72,-31,-45,-31)
    line(ink,3,22,-31,-13,-31)
    for(let i=0;i<6;i++) line(ink,1.6,-71+i*5,-30,-71+i*5,-8)
    line(snow?paper:base,4,-75,-57,23,-57)
    rect(ink,-54,0,51,7)
    if (snow) rect(paper,-54,0,51,3)
  },s)
}

function home(a,p,kind) {
  const {group,shape,poly,oval,line,between,rand} = a
  const snow = ['sisters','frost','ice','snow','stickers'].includes(kind)
  const eerie = ['haunted','frost'].includes(kind)
  const x=between(134,230)
  const y=231
  const left = x>180
  for(const side of [-1,1]) {
    for(let k=0;k<3;k++) {
      const tx=180+side*(118+k*23)
      evergreen(a,tx,260-k*7,between(119,258),k%2?p.dark:p.ink)
    }
  }
  if(snow) shape(p.lit,'M-25 247 Q93 203 168 228 Q277 196 385 238 L372 354 -24 401Z')
  else shape(p.dark,'M-30 219 Q192 245 379 218 L385 378 -25 371Z')
  const dx = x-29
  poly(snow?p.base:p.ink,dx-8,y,dx+8,y,dx+75,349,dx-109,349)
  cottage(a,p,x,y,kind==='ice' ? .72 : 1.13,{snow,haunted:eerie})
  if(kind==='ice') {
    oval(p.ink,164,293,76,16,0,p.paper,2.7)
    for(let j=0;j<14;j++) {
      const t=between(0,TAU)
      line(p.dark,1,164+Math.sin(t)*61,293+Math.cos(t)*14,164+Math.sin(t)*98,293+Math.cos(t)*34)
    }
  }
  if (kind==='sisters'||kind==='ice') {
    for (const [i,xx] of (kind==='sisters' ? [128,201]:[62,254]).entries()) {
      oval(p.dark+'8d',xx,303,16,3.5)
      witness(a,xx,304,i===0?78:68,p.ink,p.lit,true)
      group(xx,246+i*7,0,() => {
        a.shape(p.spot,'M-9 1 Q-5 -6 9 -4 L12 0 Q5 6 -3 5 L-26 13 -32 8Z')
        a.curve(p.ink,5,'M-5 -13 Q-9 -7 -8 -3')
      })
    }
  } else {
    witness(a,left?96:250,309,83,p.ink,p.spot,true)
    if (kind==='frost') for(let j=0;j<16;j++) {
      const cx=dx-21+Math.sin(j*.42)*18+(j%2)*7
      oval(p.ink,cx,244+j*5,2+j*.09,2+j*.26,-.26)
    }
  }
  if (snow) snowflakes(a,p,159)
  else if (eerie) {
    for(let j=0;j<6;j++) flight(a,p,rand()*360,between(56,113),between(.28,.72))
  }
  if(kind==='stickers') {
    for(const [x,y,s,t] of [[262,92,.64,.23],[71,134,.72,-.21],[176,240,1,-.09]]) {
      group(x,y,t,()=> {
        const knit='M-27 -59 Q0 -25 26 -59 L57 -46 90 13 60 30 42 4 46 74 -46 74 -42 4 -59 30 -90 13 -56 -46Z'
        shape(p.mid,knit,p.paper,18)
        shape(p.base,knit,p.ink,3)
        line(p.ink,6,-42,58,42,58)
        for(let i=0;i<6;i++) group(0,11,i*TAU/6,()=> {
          line(p.paper,4,0,0,0,-29)
          line(p.paper,3,-8,-24,0,-16,8,-24)
        })
        poly(p.lit,23,76,47,45,45,76)
        line(p.ink,2,23,76,47,45)
      },s)
    }
  }
}

export function lighthouse(a,p,x,y,s=1) {
  const {group,poly,rect,circle,line,glow,flare} = a
  group(x,y,0,() => {
    poly(p.paper+'5b',-7,-167,-250,-129,-250,-201)
    poly(p.paper+'45',7,-167,218,-201,218,-155)
    poly(p.ink,-42,0,-20,-152,20,-152,42,0)
    poly(p.paper,-36,0,-17,-152,14,-152,27,0)
    for(let i=0;i<3;i++) {
      const y=-128+i*51
      poly(p.mid,-21-i*6,y,17+i*4,y,19+i*4,y+23,-24-i*6,y+23)
      rect(p.ink,-5,y+12,9,17)
    }
    rect(p.ink,-28,-156,56,8)
    rect(p.ink,-19,-183,38,30)
    rect(p.spot,-15,-180,29,22)
    poly(p.ink,-27,-183,0,-207,27,-183)
    line(p.ink,2,0,-213,0,-202)
    for(let i=0;i<7;i++) rect(p.ink,-27+i*9,-166,1,11)
    line(p.ink,1.6,-28,-166,28,-166)
    circle(p.paper,0,-170,6)
    glow(0,-170,38,p.spot)
    flare(p.paper,0,-170,15,.04,2)
    rect(p.ink,-11,-26,21,26)
  },s)
}

function beacon(a,p,kind) {
  const {between,poly,line,oval,rand,curve} = a
  const x=between(111,256)
  lighthouse(a,p,x,242,.98)
  poly(p.ink,x-120,267,x-76,248,x-61,245,x-49,230,x+60,227,x+67,240,x+110,259)
  for(let i=0;i<14;i++) {
    const xx=x+between(-115,105),y=between(253,280)
    line(p.lit,1.6,xx,y,xx+between(7,39),y-1)
  }
  for(let i=0;i<9;i++) flight(a,p,rand()*360,between(28,203),between(.3,1.06))
  if (kind==='kraken') for(const s of [-1,1]) {
    a.group(180,0,0,() => {
      a.shape(p.ink,'M53 292 Q169 248 126 198 C88 151 157 98 149 155 Q129 122 142 185 Q209 268 111 303Z')
      curve(p.base,4,'M83 291 Q171 250 134 195 C107 157 129 126 142 142')
      for(let i=0;i<9;i++) oval(p.lit,113+35*Math.sin(i*.34),280-11*i,3.4,4.1)
    },s,1)
  }
}

function twister(a,p) {
  const {shape,line,curve,poly,oval,between} = a
  const {ink,dark,mid,lit,paper} = p
  shape(ink,'M-30 27 Q55 3 95 24 Q159 -4 271 32 Q329 14 390 40 L337 76 291 84 Q289 128 216 171 Q176 206 211 227 L211 231 Q153 198 159 168 L151 122 Q72 131 59 94 L0 87Z')
  shape(dark,'M0 72 196 47 109 78 319 50 Q281 87 195 100 L244 97 162 136 170 142 210 135 165 164 177 186 172 196 141 144 153 120 84 103Z')
  for(let i=0;i<45;i++) {
    const t=i/45
    const x=177+Math.cos(t*5.4)*20
    const y=49+179*t
    const r=between(.55,1.11)*(139-134*t)
    oval(null,x,y,r,r*.12,-.08-t*.06,i%3?mid:lit,between(.43,2.1))
    const xx=x+between(-2.4,2.4)*r
    const yy=y+between(-6,7)
    poly(ink,xx,yy,xx+between(-15,12),yy+2,xx+3,yy+6)
  }
  oval(ink,208,231,46,7)
  for(let j=0;j<32;j++) {
    const x=between(23,328)
    const y=between(20,252)
    line(paper,.9,x,y,x+between(4,21),y+between(-8,0))
  }
  cottage(a,p,90,272,.52)
  witness(a,247,308,64,ink,p.spot,true)
  line(ink,4,238,266,222,257,212,261)
  oval(ink,206,259,8,4)
  curve(ink,1.6,'M205 259 Q210 301 239 281')
}

function hall(a,p,kind) {
  const {word,line,poly,oval,shape,curve,group} = a
  if(kind==='stairs') {
    word('6',178,122,42,61,p.ink,{font:'serif'})
    for (let j=3;j<10;j++) {
      const y=222+4*j+j*j*1.1
      word('6',180+(j%2?1:-1)*(7+j*6),y+2.5,9+j,4+j*1.7,p.lit,{font:'mono'})
    }
    witness(a,176,296,93,p.ink,p.paper)
    poly(p.ink,169,291,182,291,216,372,115,373)
  } else if(kind==='locker') {
    word('09',180,49,135,94,p.paper,{font:'black',edges:[[p.ink,4]]})
    for(let i=0;i<18;i++) oval(p.lit+'52',a.between(23,330),a.between(138,260),a.between(29,97),a.between(9,19),-.14)
    witness(a,195,292,143,p.ink,p.spot)
    line(p.paper,1,189,158,196,157)
    line(p.paper,1,199,157,203,157)
  } else {
    witness(a,177,227,104,p.ink,p.lit,true)
    poly(p.ink,166,222,185,222,236,370,106,370)
    group(136,284,-.39,() => {
      shape(p.spot,'M-66 4 Q-57 -42 -8 -46 L0 -58 6 -47 Q56 -46 70 4 Q45 -11 31 5 Q15 -9 0 6 Q-16 -8 -33 6 Q-47 -7 -66 4Z',p.ink,3)
      curve(p.ink,3,'M0 -46 Q-29 -28 -32 5 M0 -46 Q24 -20 31 4 M0 -46 0 36 Q0 50 10 47 Q19 44 13 37')
      curve(p.paper,1.2,'M-59 -9 Q-49 -34 -12 -44')
    })
  }
}

function chimes(a,p) {
  const {ink,dark,mid,paper,lit,spot} = p
  const {group,curve,shape,oval,circle,line,grad} = a
  curve(ink,6,'M-28 4 Q179 148 384 11')
  curve(lit,1.2,'M-28 6 Q179 150 384 13')
  for(const [x,y,s,t] of [[54,50,.55,-.22],[292,60,.44,.3],[179,80,1,-.11]]) {
    group(x,y,t,() => {
      line(ink,6,0,-7,0,39)
      circle(null,0,21,14,paper,5)
      shape(grad(-85,29,91,84,ink,mid,spot,lit,dark),'M-96 135 C-43 103 -82 31 -12 23 Q48 7 54 74 Q57 119 95 135Z',ink,4)
      curve(paper,3,'M-38 103 Q-45 55 -12 39 M-54 125 Q11 103 67 123')
      oval(ink,0,136,95,27,0,lit,3)
      circle(spot,0,150,24,ink,4)
      for(const d of [-1,1]) group(d*77,49,0,() => {
        curve(spot,3,'M7 9 Q28 31 12 58 M21 -7 Q53 28 31 66')
      },d,1)
    },s)
  }
  a.glow(148,284,59,spot+'80')
  witness(a,148,333,93,ink,spot,true)
}

function minute(a,p) {
  const {ink,dark,lit,paper,spot,base} = p
  const {group,rect,circle,line,word,poly,flare} = a
  group(179,161,-.14,()=> {
    circle(ink,0,0,137,lit,4)
    circle(base,0,0,116)
    circle(paper,0,0,108)
    for(let j=0;j<60;j++) group(0,0,j*TAU/60,()=>rect(ink,-1.5,-105,3,j%5?7:14))
    poly(ink,0,0,-25,-130,1,-134,13,-114)
    line(ink,6,0,11,2,-93)
    line(dark,8,0,1,-14,-69)
    circle(spot,0,0,10,ink,3)
    for(const [x,y,ch] of [[-76,-12,'9'],[74,-12,'3'],[0,61,'6']]) word(ch,x,y,24,22,dark,{font:'serif'})
    flare(paper,-12,-132,12)
  })
  for(let i=0;i<23;i++) {
    const x=48+i*12
    const h=21+(i*39)%77
    rect(ink,x,284-h,14,h+44)
    for(let j=0;j<Math.floor(h/10);j++) rect(i%3?lit:spot,x+3,288-h+j*10,5,5)
  }
  a.glow(182,291,66,base)
  witness(a,180,330,101,ink,lit,true)
}

function tower(a,p,kind) {
  const {rect,group,poly,line,circle,word} = a
  const {ink,dark,mid,base,lit,paper,spot} = p
  if (kind==='castle') {
    for (const [x,y,w] of [[93,161,53],[175,97,70],[217,146,48],[274,171,42]]) {
      rect(ink,x-w*.5,y,w,255-y)
      poly(ink,x-w*.65,y,x,y-w*1.28,x+w*.65,y)
      line(ink,2,x,y-w*1.28,x,y-w*1.28-24)
      poly(spot,x,y-w*1.28-24,x+26,y-w*1.28-18,x,y-w*1.28-12)
      rect(mid,x-w*.5+4,y+5,w*.38,237-y)
      for(let j=0;j<3;j++) rect(lit,x-4,y+14+j*29,8,16)
    }
    rect(ink,52,219,254,57)
    for(let j=0;j<13;j++) rect(ink,52+j*20,207,14,13)
    a.shape(spot,'M159 276 159 253 Q177 215 198 253 L198 276Z')
    poly(base,159,276,198,276,329,345,31,345)
    witness(a,178,315,72,ink,lit,true)
  } else if(kind==='water') {
    line(ink,7,106,290,127,130,226,130,249,290)
    line(ink,3,114,290,227,154,124,154,241,290)
    rect(ink,113,79,128,94)
    poly(ink,98,84,173,45,256,84)
    rect(mid,126,87,45,76)
    line(paper,1.2,132,87,132,163)
    line(lit,3,112,94,241,94)
    line(lit,3,112,153,241,153)
    word('WATER',178,110,100,22,paper,{font:'condensed',track:1.3})
    witness(a,90,303,66,ink,paper,true)
    witness(a,266,302,61,ink,paper,true)
  } else {
    const clock = kind==='clock'
    rect(ink,116,120,128,168)
    rect(dark,126,132,106,151)
    for(let i=0;i<5;i++) rect(ink,132+20*i,170,9,99)
    poly(ink,93,114,180,23,264,114)
    rect(ink,105,111,148,14)
    line(spot,2,109,119,249,119)
    line(ink,3,180,16,180,55)
    if(clock) {
      circle(paper,180,168,65,ink,7)
      for(let j=0;j<12;j++) group(180,168,j*TAU/12,()=>rect(ink,-2,-61,4,10))
      line(ink,6,181,116,180,168,213,170)
      circle(spot,180,168,7)
    } else {
      a.shape(ink,'M132 233 132 161 Q177 92 226 161 L226 233Z')
      a.shape(spot,'M124 217 Q148 208 148 172 Q172 127 202 167 Q205 205 225 217Z')
      line(paper,2,149,204,156,177,166,166)
      circle(spot,177,229,11)
    }
    for(let j=0;j<8;j++) flight(a,p,a.rand()*360,a.between(75,202),a.between(.35,.96))
    witness(a,151,319,79,ink,lit,true)
  }
}

export const landmarks = {
  sisters:home, frost:home, ice:home, snow:home, stickers:home, haunted:home, cottage:home,
  beacon, kraken:beacon, tornado:twister, stairs:hall, locker:hall, exit:hall,
  clock:tower, bell:tower, water:tower, castle:tower, chimes, minute,
}
