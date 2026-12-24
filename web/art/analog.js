import {TAU} from './ink.js'
import {cassette} from './rewind.js'
import {city, witness} from './press.js'

function optics(a,p,kind) {
  const {group,rect,poly,circle,line,flare,curve,clip,between,grad,word,glow} = a
  const {ink,dark,mid,base,paper,lit,spot} = p
  const movie=kind==='moviecam'
  if (movie||kind==='film') {
    const film=() => {
      for (let i=-4;i<5;i++) {
        const x=i*61
        group(x,Math.sin(i*.94)*40,Math.cos(i*.9)*.57,() => {
          rect(ink,-36,-33,72,66)
          for(let j=0;j<7;j++) {
            rect(paper,-28+j*9,-30,5,5)
            rect(paper,-28+j*9,25,5,5)
          }
          rect(i%2?mid:base,-29,-20,58,40)
          witness(a,2,19,38,ink,spot)
        })
      }
    }
    group(180,274,-.12,film)
    for (const [x,y,r] of (movie?[[105,102,58],[225,90,66]]:[[173,150,117]])) {
      group(x,y,-.08,() => {
        circle(ink,0,0,107,lit,2)
        circle(dark,0,0,99,ink,3)
        circle(null,0,0,94,paper,2.6)
        for(let i=0;i<5;i++) group(0,0,i*TAU/5,() => {
          circle(ink,0,-59,25,base,3)
          circle(mid,-3,-56,21)
          curve(paper,2,'M-20 -70 Q-6 -89 15 -78')
        })
        circle(ink,0,0,27,base,3)
        circle(spot,0,0,16,lit,2)
        rect(ink,-4,-6,8,12)
        flare(paper,-55,-75,14)
      },r/100)
    }
    if(movie) group(161,196,-.08,() => {
      poly(ink,54,-20,145,-59,145,53,56,19)
      line(paper,3,131,-50,131,40)
      rect(ink,-102,-51,192,104)
      rect(mid,-94,-43,163,87)
      for(let i=0;i<7;i++) rect(ink,-76,-31+i*9,50,5)
      circle(ink,20,0,31)
      circle(spot,20,0,23)
      rect(ink,15,-11,9,21)
      line(ink,9,-129,-15,-103,-11)
      line(ink,16,-127,-24,-127,-9)
      line(ink,6,-56,157,-4,48,51,146)
    })
    return
  }
  group(176,170,between(-.23,.19),() => {
    const metal=grad(-140,-90,81,118,paper,lit,mid,ink)
    poly(ink,-145,-77,-77,-77,-57,-117,28,-117,50,-74,131,-74,141,-65,141,78,-145,78)
    rect(metal,-139,-73,274,142)
    rect(ink,-139,-36,274,95)
    rect(ink,-121,-94,35,20)
    rect(mid,-113,-89,21,10)
    rect(metal,-41,-107,57,32)
    rect(ink,-36,-101,47,21)
    rect(lit,-32,-98,39,15)
    rect(ink,68,-65,53,25)
    rect(paper,72,-60,43,15)
    for(let i=0;i<5;i++) line(base,1,77+i*8,-60,77+i*8,-45)
    word('35 MM',-104,-63,46,13,ink,{font:'condensed'})
    for(let k=0;k<16;k++) line(dark,2.1,-122+3*k,-27,-122+3*k,55)
    circle(ink,16,17,97,lit,3)
    for(let i=0;i<50;i++) group(16,17,TAU*i/50,() => {
      line(i%5===0?paper:mid,1.5,0,-94,0,-87)
    })
    circle(mid,16,17,83,base,3)
    circle(ink,16,17,78)
    circle(base,16,17,65)
    clip('M-49 17 C-49 -70 81 -70 81 17 C81 104 -49 104 -49 17Z',() => {
      circle(spot,34,11,36)
      city(a,83,60,dark,paper,12,-50,85)
      witness(a,26,71,72,ink,paper)
      poly('#ffffff6c',-55,-35,28,-54,-37,103,-80,111)
      poly('#ffffff93',30,-52,45,-48,-12,80,-20,66)
    })
    curve(lit,3,'M-51 -5 Q-21 -70 50 -46')
    glow(91,-52,61,spot+'bc')
    flare(paper,91,-52,18,-.09,2.2)
  })
}

function disc(a,p,kind) {
  const {group,rect,poly,circle,line,flare,word,between,shape} = a
  const {ink,dark,mid,base,paper,lit,spot} = p
  if(kind==='tape') {
    shape(ink,'M-25 269 Q40 128 84 219 C108 288 24 242 12 332 Q75 238 165 320 C296 369 240 250 379 248 L371 221 C250 175 260 366 151 294 Q95 271 55 284 C135 260 104 120 -20 210Z',lit,2)
    const text=a.item.genre==='Mystery'?'EVIDENCE':'MESSAGES'
    group(177,156,-.26,()=>cassette(a,{black:ink,base:dark,mid,light:lit,label:paper,hot:spot,text}),1.08)
    return
  }
  group(168,172,-.19,() => {
    circle(ink,0,0,139,lit,2)
    for(let i=0;i<24;i++) circle(null,0,0,57+i*3.3,i%5===2?mid:dark,.84)
    for(const d of [1,-1]) {
      poly(lit+'69',0,0,129*d,48*d,105*d,88*d)
      poly(lit+'7c',0,0,94*d,99*d,86*d,106*d)
    }
    circle(base,0,0,52,paper,2)
    circle(null,0,0,44,ink,1.4)
    word('STEREO',0,-29,55,9,ink,{font:'bold',track:.8})
    circle(ink,0,0,9,spot,3)
    circle(paper,0,0,3)
    word(a.item.genre==='Horror'?'13':'45',0,15,31,16,paper)
    if(a.item.genre==='Horror') {
      for(let i=0;i<9;i++) {
        const x=between(-71,83),y=Math.sqrt(139**2-x**2)
        line(spot,between(2,5),x,y-3,x,y+between(5,30))
      }
    }
    for(const [color,w] of [[ink,13],[lit,7],[paper,2]]) {
      line(color,w,126,-114,106,-6,65,44)
    }
    circle(ink,126,-114,19,lit,3)
    circle(spot,126,-114,10)
    group(67,44,.63,() => {
      rect(ink,-13,-19,26,43)
      rect(spot,-9,-12,17,31)
      line(ink,2,0,13,0,28)
    })
    flare(paper,-90,-80,12)
  })
  if (a.item.genre==='Comedy') group(233,249,.27,()=> {
    rect(ink,-94,-47,186,94)
    rect(lit,-87,-39,172,78)
    rect(dark,-80,-33,158,45)
    word('PAGE 911',0,-23,138,24,spot,{font:'mono'})
    for(let j=0;j<3;j++) circle(ink,36+16*j,26,5)
    line(ink,3,-71,28,-18,28)
  })
}

function broadcast(a,p,kind) {
  const {ink,mid,base,paper,lit,spot} = p
  const {group,curve,rect,circle,line,grad,shape,flare,glow,word,between} = a
  if(kind==='microphone') {
    group(184,147,between(-.38,.38),() => {
      rect(ink,-12,84,24,142)
      rect(lit,-10,109,7,118)
      curve(ink,19,'M-93 14 Q-105 114 -7 114 Q101 114 92 14')
      curve(lit,5,'M-93 14 Q-105 114 -7 114 Q101 114 92 14')
      shape(grad(-82,-41,59,70,paper,lit,mid,ink),'M-73 -41 Q-73 -101 -7 -101 Q72 -106 72 -53 L72 32 Q71 91 6 91 Q-72 91 -73 35Z',ink,5)
      for(let i=0;i<9;i++) {
        const d=51+12*Math.sin(i*Math.PI/8)
        const y=-66+i*15
        line(ink,9,-d,y,-10,y)
        line(ink,9,10,y,d,y)
        line(paper,1.4,-d,y+5,-10,y+5)
      }
      for(const s of [-1,1]) {
        circle(ink,s*87,17,18)
        circle(spot,s*87,17,9)
        for(let i=0;i<4;i++) {
          const x=103+i*11
          group(0,0,0,() => curve(s>0?paper:spot,2,'M'+x+' -78 Q'+(x+21)+' -46 '+x+' -14'),s,1)
        }
      }
      rect(ink,-28,34,56,29)
      word('LIVE',0,40,44,17,spot,{font:'bold'})
      flare(paper,-42,-86,15)
    })
    return
  }
  group(177,185,between(-.26,.15),() => {
    line(ink,5,85,-72,138,-151)
    circle(spot,138,-151,6)
    line(ink,9,-85,-80,-85,-126,77,-126,77,-72)
    rect(ink,-144,-81,288,181)
    rect(grad(-89,-67,129,44,lit,base,mid),-137,-74,274,165)
    rect(ink,-122,-62,244,50)
    rect(paper,-116,-56,232,36)
    for(let j=0;j<26;j++) rect(ink,-108+j*8.6,-53,1.6,j%4?8:18)
    rect(spot,-41,-57,4,38)
    word('88   92   96  100   104   108',0,-33,209,8,ink,{font:'mono'})
    for (const x of [-78,78]) {
      circle(ink,x,38,46,paper,1.6)
      for(let i=0;i<11;i++) {
        const y=7*i-35,w=Math.sqrt(39**2-y**2)
        line(mid,2.5,x-w,38+y,x+w,38+y)
      }
      circle(ink,x,38,14,lit,2)
    }
    rect(ink,-24,3,48,76)
    for(let j=0;j<2;j++) {
      circle(lit,0,24+j*34,14)
      line(ink,2,0,24+j*34,6,14+j*34)
    }
    glow(-40,-52,28,spot+'92')
    flare(paper,-41,-54,9)
  })
}

function switchboard(a,p,kind) {
  const {group,line,poly,curve,circle,rect,shape,grad,oval,word,between,glow,flare} = a
  const {ink,dark,mid,base,lit,paper,spot} = p
  const scary=a.item.genre==='Horror' || a.item.genre==='Mystery'
  group(179,176,between(-.16,.13),() => {
    if(kind==='phone') {
      for(let i=0;i<24;i++) oval(null,-119+Math.cos(i*.24)*17,-49+i*8,14,8,.19,ink,3)
      shape(ink,'M-116 69 -73 -51 74 -51 138 67 132 106 -127 106 -133 71Z',lit,2.1)
      poly(grad(22,-66,42,108,lit,base,dark),-123,73,-69,-42,70,-42,126,75)
      poly(ink,-108,-47,-99,-71,-76,-71,-76,-45,76,-45,76,-71,99,-71,108,-47)
      oval(ink,0,17,70,56)
      oval(paper,0,17,62,50)
      for(let j=0;j<10;j++) {
        const t=TAU*j/11
        const x=Math.cos(t)*49,y=17+Math.sin(t)*39
        circle(ink,x,y,9)
        word(String((10-j)%10),x,y-4,6.8,8,paper,{font:'mono'})
      }
      oval(base,0,17,32,24)
      word(scary?'CALL':'HELLO',0,11,49,12,ink,{font:'bold'})
      group(0,-90,-.14,() => {
        shape(grad(-10,-38,0,34,mid,ink,dark),'M-125 31 Q-154 -11 -120 -32 Q-2 -65 113 -40 L132 -23 116 29 68 14 69 -13 -66 -11 -69 14Z',ink,3.4)
        curve(paper,2.2,'M-114 -29 Q-4 -56 87 -38')
        for(const s of [-1,1]) group(98*s,21,s*.18,() => {
          oval(ink,0,0,34,20,0,lit,2)
          oval(mid,0,1,26,12)
          for(let j=0;j<5;j++) circle(ink,-16+j*8,1,2.5)
        })
      })
      for(const s of [-1,1]) group(0,0,0,() => {
        line(spot,5,113,-128,127,-148)
        line(paper,4,129,-117,154,-129)
      },s,1)
      line(paper,1.6,-107,81,115,81)
    } else {
      const tv=kind==='television'
      if(tv) line(ink,5,-73,-150,-9,-87,91,-155)
      rect(ink,-134,-111,268,191)
      rect(grad(0,-110,0,89,paper,lit,mid),-127,-105,254,178)
      rect(ink,-117,-96,210,147)
      const screen='M-107 -77 Q-103 -93 -77 -89 L58 -87 Q81 -86 82 -63 L82 15 Q80 39 51 41 L-82 41 Q-107 40 -107 17Z'
      shape(dark,screen,base,3)
      a.clip(screen,() => {
        glow(-15,-20,105,lit)
        if(kind==='interview') {
          circle(ink,-24,-50,26)
          shape(ink,'M-86 42 Q-78 -30 -32 -34 Q23 -32 49 42Z')
          for(const x of [-32,-16]) circle(spot,x,-52,3)
          for(let i=0;i<26;i++) rect(mid+'c8',between(-121,52),between(-81,37),between(19,83),between(.8,2.5))
          circle(spot,28,-69,5)
          word('REC',53,-74,27,10,paper,{font:'mono'})
          word('00:17:42',-61,13,70,11,paper,{font:'mono'})
        } else if(scary) {
          witness(a,-12,51,117,ink,spot,true)
          for(let j=0;j<53;j++) rect(mid+'9e',between(-118,51),between(-81,27),between(14,72),between(.8,3.6))
        } else if(tv) {
          circle(spot,-31,-25,53)
          city(a,45,68,ink,lit,13,-119,109)
          poly(paper,-11,-90,-65,-24,-31,-24,-59,18,3,-33,-33,-35)
        } else {
          rect(paper,-68,-64,109,84)
          poly(base,-68,-64,-12,-16,41,-64)
          word('RE: ALL',-14,-3,74,12,ink,{font:'mono'})
        }
        for(let j=0;j<28;j++) rect(ink+'5f',-122,-87+j*5,217,1.4)
      })
      for(let i=0;i<3;i++) circle(ink,108,-76+i*27,10)
      for(let i=0;i<8;i++) rect(ink,101,8+i*5,17,3)
      rect(ink,-98,78,197,26)
      if(kind==='interview') {
        group(17,91,.21,()=>cassette(a,{black:ink,base:dark,mid,light:lit,label:paper,hot:spot,text:'EXIT'}),.67)
      } else if(!tv) {
        poly(ink,-120,96,116,96,144,144,-145,144)
        for(let i=0;i<4;i++)for(let j=0;j<15;j++) rect(lit,-116+j*15.5-i*2,99+i*10,13,7)
      }
      flare(paper,-100,-77,11)
    }
  })
}

export const analog = {
  microphone:broadcast, radio:broadcast, camera:optics, moviecam:optics, film:optics,
  tape:disc, record:disc, phone:switchboard, television:switchboard, computer:switchboard,
  interview:switchboard,
}
