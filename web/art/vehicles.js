import {rail} from './rail.js'
import {planet} from './places.js'
import {liftback} from './parking.js'
import {courier} from './circuit.js'
import {cottage} from './landmarks.js'
import {witness} from './press.js'

function streak(a,p,x,y,angle=0) {
  const {group,line,poly,between,flare} = a
  group(x,y,angle,() => {
    for(let i=0;i<44;i++) {
      const x=between(-26,81),y=between(-43,40)
      const len=between(12,158)
      line(i%4?p.lit:p.paper,between(.35,2.6),x-len,y,x,y)
    }
    for(let i=0;i<8;i++) {
      const x=between(-10,103),y=between(-24,39)
      poly(p.spot,x,y,x+6,y-6,x+31,y+2)
    }
    flare(p.paper,12,4,12,0,2)
  })
}

function van(a,p,kind) {
  const {ink,dark,mid,base,lit,spot,paper} = p
  const {group,rect,line,poly,oval,circle,shape,word,flare,glow,curve,grad} = a
  const bus=kind==='bus', ambulance=kind==='ambulance'
  const mars=kind==='mars', dinner=kind==='transit', milk=kind==='milk'
  const bakery=kind==='bakery', books=kind==='library', armor=kind==='armored', film=kind==='matinee'
  const fill=ambulance||milk||bakery?paper:bus?spot:base
  const passengers=bus||mars||dinner||film
  if(mars) planet(a,{...p,mid:'#85303e',base:'#ec754a',paper:'#ffe1b3'},244,92,83)
  if(dinner) {
    line(ink,13,-2,49,104,49,131,94,290,94,335,43,378,43)
    line(paper,8,-2,49,104,49,131,94,290,94,335,43,378,43)
    for(const [x,y] of [[24,49],[104,49],[131,94],[185,94],[249,94],[335,43]]) {
      circle(ink,x,y,12)
      circle(spot,x,y,8)
    }
  }
  if(milk) {
    glow(189,93,160,lit)
    shape(paper,'M158 26 202 26 202 66 231 98 231 198 128 198 128 98 158 66Z',ink,4)
    rect(dark,152,23,57,12)
    poly(lit,159,42,166,42,166,74,143,108,143,164,134,164,134,100,159,69)
    shape(ink,'M156 78 179 89 202 78 190 97 169 97Z')
    circle(spot,179,91,6)
    flare(paper,165,25,11)
  }
  if(film) {
    for(const s of [-1,1]) group(180,0,0,() => {
      poly(paper+'73',146,286,-91,0,-34,0,160,286)
      poly(paper+'55',146,286,17,0,66,0,160,286)
    },s,1)
    a.star(ink,100,88,79,5,.54,-.14)
    a.star(spot,100,88,71,5,.54,-.14)
    a.star(base,100,88,53,5,.54,-.14)
    a.star(paper,100,88,36,5,.54,-.14)
  }
  const angle=mars?-.37:dinner ? .059 : armor?-.16:books ? .048 : milk?-.012:-.103
  group(183,milk?208:books||bakery?182:mars?198:213,angle,() => {
    oval(ink,0,63,165,19)
    streak(a,p,-73,28)
    for (const x of [-105,27,119]) {
      oval(ink,x,52,21,31)
      oval(mid,x+5,52,13,22)
      oval(paper,x+8,50,6,11)
      oval(ink,x+8,50,3,5)
    }
    shape(fill,'M-141 38 -145 -65 Q-147 -87 -127 -91 L73 -108 98 -99 124 -34 147 -9 147 47 64 61 47 59 Q44 17 24 17 Q1 17 0 60 L-82 49 Q-81 22 -104 14 Q-121 9 -124 44Z',ink,4)
    poly(ink,-144,-70,28,-88,121,-67,126,-30,33,-19,-143,-23)
    poly(dark,35,-85,87,-91,116,-39,45,-29)
    poly(lit,39,-81,77,-87,55,-76,90,-79,44,-59)
    poly(ink,44,-31,61,-50,71,-41,78,-34)
    oval(ink,75,-48,9,12)
    poly(ink,83,-44,111,-51,119,-37,79,-33)
    for(let i=0;i<6;i++) {
      if (!passengers && i<4) continue
      const x=-136+i*27
      const y=-66-i*2.5
      poly(mid,x,y,x+22,y-1,x+22,-26,x,-26)
      poly(lit,x,y,x+17,y-1,x,y+16)
      line(ink,2,x,y+12,x+21,y+11)
      if(passengers && i%3!==0) {
        circle(ink,x+12,-44,5.5)
        oval(ink,x+12,-30,8,10)
      }
    }
    if(!passengers) rect(fill,-143,-78,110,65)
    if(ambulance) {
      for(let i=0;i<3;i++) group(-96,-47,i*Math.PI/3,()=>rect(mid,-7,-28,14,56))
      line(paper,2.7,-130,-44,-107,-44,-102,-51,-95,-35,-90,-56,-83,-44,-65,-44)
      rect(ink,3,-115,78,14)
      for (const x of [11,52]) {
        rect('#f42431',x,-113,25,10)
        glow(x+10,-108,28,'#ff4c45')
        flare(paper,x+10,-108,11,0,2)
      }
    }
    line(mid,5,-139,-13,29,-9)
    line(ink,2,-136,-7,37,-5)
    if(bus||dinner||mars) {
      const stop=mars?'MARS':dinner?'LOCAL':'NIGHT LINE'
      const number=mars?'04':dinner?'06':'27'
      group(57,-98,-.074,() => {
        rect(ink,-36,-5,72,15)
        word(stop,0,-3,60,10,paper,{font:'condensed',track:.4})
      })
      word(number,-45,3,38,24,ink,{font:'bold',slant:.07})
    } else if(books) {
      rect(ink,-137,-73,100,50)
      for(let i=0;i<11;i++) {
        const x=-133+8.3*i, h=24+(i*17)%18
        rect([lit,paper,spot][i%3],x,-27-h,7,h)
        rect(dark,x,-23-h,7,2)
      }
      word('LIBRARY',-43,3,68,17,paper,{track:.52})
    } else if(bakery) {
      oval(ink,-88,-49,49,25,-.1)
      oval(spot,-88,-49,44,20,-.1)
      for(let i=0;i<4;i++) line(paper,3,-117+15*i,-42,-106+15*i,-58)
      word('BAKERY',-43,3,68,17,ink,{track:.4})
    } else if(milk) {
      word('MILK',-86,-67,91,37,mid,{font:'black',slant:.09})
      for(let i=0;i<5;i++) circle(ink,-70+12*i,13,i===2?5:2)
    } else if(film) {
      for(let j=0;j<3;j++) a.star(paper,-75+27*j,14,12)
      flare(paper,24,-89,14)
    } else if(armor) {
      poly(dark,-137,-66,-33,-70,-39,15,-132,-12)
      for(let i=0;i<5;i++) {
        rect(ink,-136,-65+12*i,96,11)
        for(let j=0;j<5;j++) circle(lit,-130+21*j,-61+12*i,2.1)
      }
      for(let j=0;j<7;j++) poly(ink,-133+j*21,-86,-128+j*21,-117,-117+j*21,-88)
      line(ink,6,-125,-90,-1,-102)
      line(spot,5,-75,5,-25,10)
    } else if (!ambulance) {
      poly(ink,-124,-46,-46,-59,-28,-38,-74,-35,-64,-22)
      for(let j=0;j<3;j++) line(paper,2,-110+j*13,-40,-90+j*13,-51)
    }
    shape(grad(54,-31,111,43,paper,fill,mid),'M33 -25 126 -35 147 -9 147 44 55 56 50 11Z',ink,3)
    poly(ink,52,11,148,0,147,38,57,49)
    for(let j=0;j<4;j++) line(dark,2,61,18+7*j,139,9+7*j)
    for (const x of [69,133]) {
      const y=x<90?28:19
      circle(paper,x,y,8)
      glow(x,y,29,spot+'ae')
      flare(paper,x,y,12,0,2.5)
    }
    curve(paper,2,'M-136 -80 -130 -87 70 -101 M40 -20 118 -29 135 -12')
    line(ink,6,57,50,153,40)
    line(lit,1.2,56,51,153,41)
    if(armor) {
      poly(ink,46,24,85,43,171,25,166,53,75,71)
      line(spot,4,75,64,163,47)
      for(let i=0;i<4;i++) line(ink,4,52+i*19,-77,65+i*17,-35)
    }
  },mars ? .92 : books||bakery ? .96 : 1.03)
  if(milk) {
    for(let i=0;i<11;i++) {
      const x=11+i*34,y=267+(i%3)*9
      circle(ink,x,y,14)
      oval(ink,x,y+61,24,54)
      curve(lit,1.3,'M'+(x-11)+' '+(y+6)+' Q'+(x-16)+' '+(y-7)+' '+x+' '+(y-13))
    }
  }
  if(bakery) {
    for(let i=0;i<3;i++) group(44+i*46,288-i*6,-.24+i*.26,() => {
      oval(ink,0,0,59,27)
      oval(spot,0,0,56,24)
      for(let j=-1;j<2;j++) line(paper,5,-9+j*22,9,9+j*22,-12)
    })
  }
  if(books) {
    for(let i=0;i<3;i++) group(96+i*4,313-i*27,i%2 ? .057 : -.04,() => {
      rect(ink,-82,-15,168,32)
      rect(i%2?base:spot,-78,-12,157,26)
      rect(paper,-64,-8,139,18)
      line(ink,1,-55,2,75,2)
      line(mid,1,-32,-3,66,-3)
    })
  }
}

function wheels(a,p,kind) {
  const {group,line,rect,word,poly,between} = a
  const {ink,dark,lit,spot,base,paper} = p
  const flip = a.rand()>.5 ? 1:-1
  const taxi=kind==='taxi'
  const reverse=kind==='reverse'
  const car=taxi?'#ffbc21':p.black?spot:base
  const y=taxi?171:between(190,228)
  group(183,y,taxi?-.35:reverse?-.32:between(-.2,.16),() => {
    streak(a,p,-51,14)
    if(taxi) {
      rect(ink,-26,-68,65,25)
      rect(car,-24,-66,61,22)
      word('TAXI',6,-63,45,15,ink,{font:'black',track:.5})
    }
    liftback(a,car,ink,paper,dark)
    if(taxi) {
      for(let i=0;i<11;i++) rect(i%2 ? paper :ink,-102+i*7,-11+i*.65,7,6)
    }
    line(lit,1.4,-115,52,110,46)
  },reverse?-1.32:taxi?1.15:1.32,taxi?1.15:1.32)
  if (reverse) {
    group(251,87,.15,()=> {
      rect(ink,-83,-39,166,77)
      rect(paper,-78,-34,156,67)
      poly(ink,-66,-22,-39,0,-66,21,-38,21,-10,0,-38,-22)
      poly(ink,-26,-22,1,0,-26,21,2,21,30,0,2,-22)
      word('R',50,-22,31,40,dark)
    })
  }
  if (/tire/i.test(a.item.title)) group(82,261,.72,()=>{
    line(ink,15,-64,0,64,0)
    line(paper,6,-61,0,65,0)
    line(ink,15,0,-62,0,59)
    line(lit,7,0,-62,0,59)
    for (const s of [-1,1]) for(const r of [0,Math.PI/2]) group(0,0,r,()=> {
      rect(ink,55*s-11,-14,23,28)
      rect(lit,55*s-7,-10,15,20)
    })
    a.flare(paper,3,1,15)
  })
  if (!taxi) {
    for (let i=0;i<26;i++) {
      const x=between(0,360),y=between(280,338)
      poly(i%4?lit:spot,x,y,x+11,y+1,x+flip*between(9,82),y-4)
    }
  }
}

function ship(a,p,kind) {
  const {ink,dark,mid,lit,spot,paper} = p
  const {group,rect,line,poly,shape,curve,oval,circle,between,flare,grad} = a
  const sail=['sail','harbor','regatta'].includes(kind)
  const cargo=kind==='ferry'
  const fast=kind==='speedboat'
  const flip=/upside.down/i.test(a.item.title)
  const tilt=fast?-.2:a.between(-.11,.09)
  group(177,flip?98:228,tilt,() => {
    if(cargo) {
      cottage(a,p,-8,-27,.93)
    } else if(sail) {
      line(ink,7,-11,-176,-11,5)
      poly(spot,-9,-173,54,-167,36,-160,63,-150,-10,-152)
      shape(paper,'M-20 -155 Q-103 -99 -130 -45 Q-91 -59 -24 -33Z',ink,2.8)
      shape(lit,'M-26 -132 Q-94 -83 -112 -56 Q-67 -72 -29 -48Z')
      shape(grad(10,-69,103,-114,paper,lit),'M1 -151 Q83 -128 100 -50 Q49 -67 0 -38Z',ink,3)
      shape(spot,'M3 -124 Q57 -118 84 -83 Q40 -102 3 -96Z')
      if(kind==='regatta') {
        a.word('25',-59,-83,44,25,ink,{font:'bold',slant:.15})
        line(dark,1.5,27,-78,11,-38)
        line(dark,1.5,61,-70,49,-47)
      }
      curve(ink,1.4,'M-104 2 -12 -160 119 -9 M99 -50 107 -11 M-20 -37 -64 0')
      line(ink,4,-58,-20,73,-21)
      witness(a,29,8,56,ink,paper)
    } else if (fast) {
      streak(a,p,-82,6,-.03)
      shape(paper,'M-72 -17 -41 -54 35 -41 61 -18Z',ink,2.8)
      poly(dark,-28,-47,27,-39,51,-20,-9,-19)
      poly(lit,6,-42,26,-38,40,-24)
      circle(ink,-25,-63,11)
      line(ink,12,-26,-54,-16,-40)
      poly(ink,-121,-14,-104,-54,-92,-55,-86,-6)
      line(ink,2,-97,-51,-104,-81)
      circle(spot,-103,-81,4)
    } else {
      rect(ink,-102,-66,137,70)
      rect(lit,-96,-61,124,36)
      for(let i=0;i<6;i++) rect(ink,-88+i*20,-58,14,23)
      rect(ink,-83,-109,102,43)
      rect(paper,-80,-104,96,37)
      for(let i=0;i<4;i++) rect(dark,-75+i*23,-100,18,24)
      rect(ink,-92,-113,117,10)
      rect(ink,-89,-133,32,23)
      rect(spot,-88,-127,28,8)
      line(ink,4,-32,-113,-32,-179)
      line(ink,3,-60,-150,7,-150)
      line(ink,1,-124,-28,-32,-164,80,-22)
      poly(spot,-31,-171,13,-161,-32,-151)
      for (let i=0;i<9;i++) oval(ink+'8b',-84-i*14,-143-Math.sin(i*.4)*26,15+i,8+i)
      line(ink,2,-122,-39,97,-47,103,-24)
      for(let i=0;i<10;i++) line(ink,1.3,-117+23*i,-39-i,-117+23*i,-20)
      flare(paper,-14,-109,12,0,2)
    }
    shape(ink,'M-135 -27 13 -25 149 -50 99 44 -106 42Z',ink,3)
    poly(dark,-126,-17,25,-17,61,32,-99,23)
    poly(mid,29,-20,142,-44,101,22,58,35)
    line(paper,4,-132,-24,19,-23,147,-48)
    line(spot,7,-117,14,38,18,114,-4)
    for(let i=0;i<7;i++) circle(paper,-97+i*18,-7,3.7)
    if(fast) {
      poly(spot,-131,-16,112,-30,23,-12,-43,-8)
      a.word('07',72,-17,28,14,ink,{slant:.2})
    }
  },1,flip?-1:1)
  if (!flip) {
    for(let j=0;j<3;j++) {
      group(0,241+j*14,0,() => {
        shape([p.paper,p.base,p.dark][j],'M-20 6 Q20 -2 94 5 L135 -4 122 6 Q171 0 219 5 Q260 -13 302 -7 L287 1 Q305 -5 380 4 L380 35 -20 35Z')
      })
    }
    for(let j=0;j<50;j++) {
      const x=between(-10,357), y=between(223,301)
      oval(j%4?paper:lit,x,y,between(1,8),between(.52,1.68),-.18)
    }
  }
  if (kind==='harbor') {
    for(let i=-1;i<=14;i++) {
      const x=i*27,y=288-(x-180)**2*.0015
      const tilt=-(x-180)*.003
      oval(null,x,y,25,i%2?7:15,tilt,ink,12)
      oval(null,x,y,25,i%2?7:15,tilt,lit,2.4)
    }
    group(198,271,.12,()=> {
      oval(null,0,-12,22,28,0,ink,13)
      oval(null,0,-12,22,28,0,paper,5)
      rect(ink,-34,-4,68,61)
      rect(spot,-30,1,60,50)
      circle(ink,0,20,9)
      poly(ink,0,17,10,40,-10,40)
    })
  }
}

function cycle(a,p,kind) {
  const {group,shape,rect,line,circle,oval,word,poly,flare} = a
  const {ink,mid,base,lit,paper,spot} = p
  const pizza=kind==='pizza'
  if(pizza) {
    line(ink,8,249,-5,122,102)
    line(paper,3,249,-5,122,102)
    circle(ink,250,3,21,lit,3)
    circle(spot,250,3,11)
  }
  streak(a,p,54,209)
  group(177,215,pizza?-.35:-.15,() => {
    courier(a,ink,base,spot,paper)
    if (pizza) {
      group(-45,-100,.26,() => {
        rect(ink,-35,-40,73,77)
        rect(paper,-32,-37,67,71)
        poly(ink,-32,34,35,34,23,44,-43,44,-43,-26,-32,-37)
        circle(mid,1,-10,23)
        circle(spot,1,-10,19)
        for(const [x,y] of [[-8,-20],[-11,-8],[5,1],[8,-17],[1,-10]]) circle(ink,x,y,3.5)
        word('PIZZA',1,15,55,15,ink,{slant:.09})
      })
    }
    if (kind==='bells') {
      for(const [x,y] of [[50,-61],[76,-55]]) {
        shape(ink,'M'+(x-13)+' '+y+' Q'+x+' '+(y-32)+' '+(x+13)+' '+y+'Z')
        oval(spot,x,y,13,4,0,ink,1.8)
        circle(paper,x,y-10,5)
        flare(paper,x+3,y-12,9)
        for(let i=0;i<2;i++) line(mid,1,x+11,y-16-i*5,x+21,y-24-i*5)
      }
      group(-53,-74,-.61,()=> {
        rect(ink,-34,-14,70,29)
        rect(paper,-31,-11,65,23)
        word('DAILY',3,-8,48,14,ink,{font:'serif'})
        oval(lit,-31,0,6,11,0,ink,1.5)
        oval(ink,-31,0,3,6)
      })
    }
  },1.48)
}

function bridge(a,p,kind) {
  const {group,line,poly,rect,curve,oval} = a
  const {ink,dark,lit,paper,spot} = p
  if(kind==='ladder') {
    group(164,173,.34,() => {
      for(const side of [-1,1]) {
        line(paper,12,side*64,199,side*12,-204)
        line(ink,9,side*64,199,side*12,-204)
      }
      for(let j=0;j<16;j++) {
        const w=13+j**1.42
        const y=-192+j**1.42*8.3
        line(ink,2+w*.085,-w,y,w,y)
        line(paper,1.7,-w,y-2,w,y-2)
      }
    })
    witness(a,157,193,93,ink,paper,true)
  } else if(kind==='pier') {
    poly(ink,145,164,207,164,350,360,-20,360)
    for(let j=0;j<15;j++) {
      const w=28+j*j*.7
      const y=164+j*j*.91
      line(lit,1+j*.37,176-w,y,176+w,y)
    }
    for(let j=0;j<4;j++)for(const s of [-1,1]) {
      const x=176+s*(40+j*j*10)
      const y=163+j*j*15
      rect(ink,x-5,y-21-j*14,12+j*5,55+j*14)
      oval(lit,x+1+j*2,y-21-j*14,6+j*2.5,3+j)
    }
    witness(a,170,231,126,ink,spot,true)
  } else {
    for(const j of [0,17,49]) curve(ink,3,'M-5 '+(131+j)+' Q167 '+(287+j)+' 366 '+(64+j))
    for(let i=0;i<24;i++) {
      const t=i/23
      const x=-5+344*t+27*t*t
      const y=131+312*t-379*t*t
      line(ink,1.5,x,y,x,y+51)
      line(lit,1,x+1.8,y,x+1.8,y+50)
      line(dark,7,x-2,y+44,x+4,y+51)
      line(paper,2.1,x-5,y+43,x+6,y+49)
    }
    poly(ink,0,118,55,201,88,353,-12,380)
    poly(ink,369,106,315,179,260,360,383,380)
    witness(a,131,242,81,ink,lit,true)
    witness(a,247,200,61,ink,spot)
  }
}

function cables(a,p,kind) {
  const {ink,mid,base,lit,paper,spot} = p
  const {group,line,rect,circle,oval} = a
  const cabin=kind==='cable'
  line(ink,7,-28,191,389,19)
  line(lit,1.2,-28,194,389,22)
  line(ink,2,-25,173,380,7)
  for (const [x,y,s] of [[44,162,.36],[216,90,1]]) {
    group(x,y,-.16,() => {
      circle(ink,0,0,13,lit,2)
      circle(spot,0,0,5)
      line(ink,5,0,9,3,58)
      if(cabin) {
        rect(ink,-86,52,176,115)
        rect(base,-81,57,166,100)
        rect(ink,-74,67,152,56)
        for(let i=0;i<4;i++) rect(i%2?lit:paper,-70+i*37,71,33,44)
        rect(spot,-92,49,188,12)
        rect(mid,-76,134,150,17)
        witness(a,-16,121,46,ink,spot)
      } else {
        line(ink,12,-4,25,-18,89,22,123,49,164)
        line(ink,14,-9,94,-58,119,-50,149)
        line(ink,23,-16,78,-9,109)
        line(ink,8,-9,32,3,14)
        line(spot,4,3,33,-10,85,-29,65,-6,29)
        circle(ink,-6,51,17)
        oval(spot,-5,54,13,4,-.13)
        line(ink,7,-47,149,-34,154)
        line(ink,7,49,164,65,166)
      }
    },s)
  }
}

function forklift(a,p) {
  const {rect,circle,group,line,word,flare} = a
  const {ink,mid,base,lit,paper,spot} = p
  group(176,211,-.18,() => {
    streak(a,p,-98,25)
    rect(ink,-118,-25,145,84)
    rect(spot,-112,-20,134,73)
    rect(ink,-116,-100,127,8)
    line(ink,9,-100,-99,-108,-10,9,7,-13,-95)
    circle(ink,-59,-70,15)
    line(ink,14,-61,-55,-69,-25)
    line(ink,7,-50,-44,-21,-54)
    rect(ink,22,-135,17,182)
    line(lit,3,31,-121,31,24)
    rect(spot,29,-39,124,10)
    for(let i=0;i<2;i++) {
      rect(ink,44,-93-i*56,83,54)
      rect(base,49,-88-i*56,73,43)
      line(paper,3,49,-88-i*56,117,-49-i*56)
      line(paper,3,49,-49-i*56,117,-88-i*56)
    }
    for(const x of [-91,6]) {
      circle(ink,x,53,32)
      circle(mid,x,53,18)
      circle(spot,x,53,8)
    }
    word('08',-46,4,39,22,ink)
    flare(paper,-112,-89,12)
  })
}

export const vehicles = {
  ...rail, racer:wheels, reverse:wheels, taxi:wheels, bus:van, van, ambulance:van,
  milk:van, mars:van, transit:van, matinee:van, armored:van, bakery:van, library:van,
  sail:ship, harbor:ship, regatta:ship, ship, speedboat:ship,
  ferry:ship, pier:bridge, bridge, ladder:bridge, cable:cables, zipline:cables, forklift,
  cycle, pizza:cycle, bells:cycle,
}
