import {TAU} from './ink.js'
import {city} from './press.js'
import {evergreen} from './places.js'

function metal(a,p) {
  return a.vertical(-121,112,p.paper,p.lit,[.47,p.base],[.5,p.paper],[.71,p.lit],p.mid)
}

function compass(a,p,kind) {
  const {ink,dark,mid,base,lit,paper,spot} = p
  const {group,line,shape,poly,circle,rect,word,curve,flare,between,star} = a
  const coin=kind==='coin'
  const watch=kind==='watch'
  const y=coin?174:189
  const r=a.between(.9,1.04)
  group(181,y,between(-.31,.29),() => {
    if(!coin) {
      circle(null,0,-137,23,ink,10)
      circle(null,0,-137,23,lit,5)
      rect(ink,-18,-139,36,24)
      for(let j=0;j<7;j++) rect(base,-15+j*4.3,-135,3,18)
    }
    const foil=metal(a,p)
    circle(ink,-4,8,127)
    circle(mid,-2,5,125,ink,2)
    circle(foil,0,0,124,ink,4)
    circle(coin?mid:ink,0,0,107,ink,2.8)
    for(let j=0;j<60;j++) group(0,0,j*TAU/60,() => {
      if (coin) circle(paper,0,-98,2.3)
      else {
        rect(ink,-1,-120,2,8)
        rect(j%5?base:paper,-1,-102,j%5?1.8:3,j%5?9:15)
      }
    })
    if(coin) {
      circle(null,0,0,89,lit,2)
      shape(foil,'M-58 53 Q-72 34 -53 11 L-49 -8 Q-72 -49 -22 -70 Q27 -84 45 -43 L47 -16 62 -3 46 5 46 14 40 18 44 26 38 43 11 43 34 63 -39 64 -30 45Z',ink,2)
      shape(mid,'M-57 25 -40 -11 -58 -29 -22 -57 -42 -57 -4 -68 28 -53 40 -39 -7 -52 17 -38 -6 -42 -19 -19 -37 -12 -25 21Z')
      curve(dark,3,'M-14 -14 Q-25 -19 -19 -2 L-8 7 M13 -23 36 -23 28 -13 14 -15 M26 18 39 15')
      circle(ink,26,-17,4)
      for(let j=0;j<5;j++) group(0,0,-.61+j*.23,() => star(paper,0,-81,5))
      word(String(a.item.year),0,68,54,9,paper,{font:'serif',track:1.3})
    } else if(watch) {
      circle(paper,0,0,85)
      for (let i=0;i<12;i++) {
        const theta=i*TAU/12
        word(String(i||12),69*Math.sin(theta),-69*Math.cos(theta)-8,i&&i<10?13:21,14,ink,{font:'serif'})
      }
      line(ink,6,-39,-15,0,0,26,-48)
      line(mid,2,6,-10,-32,56)
      circle(spot,0,0,7,ink,2)
      line(ink,1.6,46,-69,51,-33,27,-15,50,-11,66,9,40,57)
    } else {
      const labels='NESW'
      for(let i=0;i<4;i++) {
        const t=i*TAU/4
        word(labels[i],78*Math.sin(t),-79*Math.cos(t)-9,20,17,paper,{font:'serif'})
        group(0,0,t,() => {
          poly(spot,0,-65,13,-12,0,0)
          poly(paper,-13,-12,0,-65,0,0)
          poly(lit,9,-21,41,-41,16,-10)
        })
      }
      circle(null,0,0,54,mid,1.1)
      circle(spot,0,0,7,paper,1.8)
      for (let j=0;j<12;j++) circle(paper,-65+j*11,40+Math.sin(j*.64)*17,1.4)
    }
    flare(paper,-77,-92,15,.13,2.2)
    curve(paper,2,'M-108 -48 Q-80 -114 -20 -118')
  },r)
}

function key(a,p,kind) {
  const {ink,dark,mid,base,lit,paper,spot} = p
  const {group,shape,poly,circle,rect,flare,between,glow,curve} = a
  const detective=kind==='spyglass'
  const angle=between(.38,.85)*(a.rand()<.5?1:-1)
  if(kind==='fairy') {
    for (const d of [-1,1]) group(180,134,d*.14,()=> {
      shape(paper,'M6 6 Q132 -132 166 -71 Q147 28 15 44Z',ink,4)
      shape(lit,'M43 33 Q183 -27 132 30 Q132 76 76 74Z',ink,3)
      curve(mid,2,'M55 9 Q119 -46 153 -65 M68 36 110 23')
      flare(paper,139,-104,14)
    },d,1)
    for(let j=0;j<21;j++) a.star(spot,between(11,349),between(189,316),between(3,11),4,.26)
  }
  group(180,173,angle,() => {
    if(detective) {
      rect(ink,-14,2,28,168)
      rect(spot,-8,48,16,116)
      circle(ink,0,-41,101)
      circle(lit,0,-41,96)
      circle(ink,0,-41,86)
      circle(a.radial(-31,-77,136,paper,lit,base,dark),0,-41,81)
      for (let j=0;j<13;j++) group(0,-41,0,() => {
        const y=12-j*4
        curve(ink,1.9,'M-'+(21+j*3)+' '+(y+23)+' Q-'+(29+j*3)+' '+(y-21)+' 0 '+(y-21)+' Q'+(25+j*3)+' '+(y-20)+' '+(21+j*3)+' '+(y+51))
      })
      flare(paper,49,-104,13)
      return
    }
    glow(0,-69,142,lit+'cc')
    const foil=metal(a,p)
    shape(foil,'M-16 -32 17 -34 17 62 67 62 67 82 49 82 49 95 69 95 68 127 43 127 43 113 18 113 17 146 -17 146Z',ink,5)
    rect(lit,-13,-7,5,148)
    rect(dark,9,1,4,139)
    for(const y of [4,17,127]) {
      rect(ink,-24,y,48,11)
      rect(paper,-21,y+1,42,4)
    }
    for (const [x,y,r] of [[-41,-74,41],[41,-74,41],[0,-107,47],[0,-42,43]]) {
      circle(ink,x,y,r)
      circle(foil,x,y,r-5)
      circle(dark,x,y,r-19,ink,3)
    }
    circle(ink,0,-70,39,lit,3)
    circle(spot,0,-70,32)
    circle(ink,0,-78,10)
    poly(ink,-4,-77,4,-77,10,-51,-10,-51)
    flare(paper,-28,-132,14,0,1.9)
  })
}

function time(a,p) {
  const {group,shape,oval,line,rect,curve,glow,flare,between,circle} = a
  const {ink,lit,paper,spot} = p
  group(180,172,between(-.31,.3),() => {
    const foil=metal(a,p)
    for(const s of [-1,1]) {
      rect(ink,s*91-9,-118,18,236)
      rect(foil,s*91-6,-115,12,233)
      for(const y of [-94,92]) circle(ink,s*91,y,13,lit,2.6)
      group(0,0,0,() => {
        oval(ink,0,119,116,29)
        oval(foil,0,115,111,23,0,ink,3)
        oval(ink,0,109,85,15)
        shape(lit+'94','M-69 109 C-113 46 -37 32 -5 0 L5 0 C45 31 123 51 68 109 Q0 126 -69 109Z',ink,3)
        curve(paper,3,'M-63 95 Q-79 74 -59 56')
      },1,s)
    }
    shape(spot,'M-75 -71 Q-1 -50 77 -71 Q60 -45 0 4 Q-52 -31 -75 -71Z')
    shape(spot,'M-65 108 Q-22 97 2 62 Q10 85 67 108Z')
    line(paper,2,0,0,0,64)
    for(let i=0;i<41;i++) circle(paper,between(-45,53),between(92,107),between(.3,1.2))
    glow(0,4,49,spot+'96')
    flare(paper,1,2,12,-.2,2)
  })
}

function royal(a,p) {
  const {group,poly,shape,oval,circle,flare,between} = a
  const {ink,dark,mid,paper,spot} = p
  group(180,185,between(-.22,.22),() => {
    oval(ink,0,83,122,32)
    oval(dark,0,-43,129,36)
    const foil=metal(a,p)
    shape(foil,'M-152 -84 -78 -27 -77 -101 -33 -47 0 -127 43 -44 82 -103 88 -26 151 -89 109 85 Q0 109 -110 85Z',ink,5)
    for(const [x,y] of [[-152,-84],[-77,-101],[0,-127],[82,-103],[151,-89]]) {
      circle(spot,x,y,11,ink,3)
      circle(paper,x-3,y-3,3)
    }
    shape(mid,'M-118 19 Q0 53 124 18 L116 56 Q0 84 -115 56Z',ink,3)
    for(let j=0;j<7;j++) {
      const x=-96+32*j,y=49-15*(x/99)**2
      circle(paper,x,y,9,ink,1.9)
      circle(spot,x,y,6)
    }
    poly(ink,-37,-7,0,-64,38,-8,0,30)
    poly(spot,-32,-7,0,-57,33,-8,0,24)
    poly(paper,-31,-8,0,-57,0,-8)
    flare(paper,93,-99,21,0,1.6)
  })
}

function envelope(a,p,kind) {
  const {group,rect,shape,line,poly,oval,circle,star,word,flare,grad,between} = a
  const {ink,dark,mid,base,lit,paper,spot} = p
  group(180,177,between(-.3,.26),() => {
    if(kind==='suitcase') {
      shape(mid,'M-56 -62 -56 -102 Q-56 -124 -37 -124 L45 -124 Q62 -121 62 -104 L62 -62 44 -62 44 -104 -38 -104 -38 -62Z',ink,4)
      shape(grad(-141,-55,67,139,lit,base,dark),'M-118 -76 121 -76 Q138 -76 138 -51 L138 92 Q136 111 113 111 L-121 111 Q-141 106 -141 84 L-141 -56 Q-140 -76 -118 -76Z',ink,5)
      line(ink,2,-140,-44,137,-44)
      for(const s of [-1,1]) group(s*95,0,0,() => {
        rect(ink,-13,-75,26,187)
        rect(mid,-9,-75,18,183)
        rect(ink,-17,-52,34,43)
        rect(lit,-11,-48,22,19)
        line(spot,1,-3,-6,-3,105)
      })
      group(32,46,-.28,() => {
        rect(ink,-51,-24,102,48)
        rect(paper,-49,-21,98,42)
        word('NEPTUNE',0,-11,86,21,ink,{slant:.17})
      })
      group(-49,2,.3,() => {
        circle(spot,0,0,40,paper,3)
        circle(ink,0,0,24)
        oval(null,0,0,35,5,-.64,paper,3)
      })
      line(paper,2,-106,-69,71,-70)
      flare(paper,-125,-65,12)
    } else {
      poly(ink,-133,-43,1,-139,133,-43,133,109,-133,109)
      poly(mid,-127,-40,1,-134,127,-39,0,57)
      group(-9,-30,.09,() => {
        rect(ink,-106,-83,212,151)
        rect(paper,-102,-80,204,145)
        word(a.item.genre==='Drama'?'DEAR FRIEND,':'PRIVATE',-28,-61,104,14,mid,{font:'serif',slant:.13})
        for(let i=0;i<6;i++) {
          const y=-32+i*13
          for (let j=0;j<7;j++) {
            const x=-81+22*j
            line(dark,1.3,x,y,x+2,y-3,x+8,y+1,x+16,y-2)
          }
        }
      })
      shape(lit,'M-130 -41 1 51 130 -41 130 105 -130 105Z',ink,3)
      poly(paper,-130,104,-6,18,130,104)
      line(ink,2,-129,103,-8,18,3,18,129,102)
      circle(spot,3,43,29,ink,3)
      circle(null,3,43,21,ink,1.3)
      star(ink,3,43,17)
      flare(paper,22,22,11)
    }
  })
}

function glass(a,p,kind) {
  const {ink,dark,mid,lit,paper,spot} = p
  const {group,shape,curve,circle,rect,oval,line,flare,glow,star,clip,between} = a
  const winter=/snow/i.test(a.item.title)
  group(181,165,between(-.14,.17),() => {
    const jar='M-71 -102 -71 -84 Q-103 -76 -103 -40 L-103 117 Q-102 138 -79 138 L81 138 Q104 135 104 114 L104 -44 Q102 -76 72 -84 L72 -102Z'
    const globe='M-106 68 C-163 -20 -105 -131 0 -131 C122 -131 173 -11 102 80 Q0 137 -106 68Z'
    const d=kind==='jar'?jar:globe
    shape(a.radial(-35,-77,247,paper,lit,mid,dark),d,ink,5)
    clip(d,() => {
      if(kind==='globe') {
        circle(spot,19,-34,52)
        city(a,101,110,ink,spot,18,-111,114)
        for(let i=0;i<7;i++) evergreen(a,between(-103,102),89,between(41,83),dark)
      } else if(!winter) {
        glow(0,30,140,spot)
        star(spot,1,26,91,11,.71)
        circle(paper,1,26,52)
      }
      if (winter) {
        for(let j=0;j<148;j++) circle(paper,between(-104,109),between(-125,120),between(.4,2.3))
        if(kind==='jar') for(let i=0;i<6;i++) group(0,20,i*TAU/6,() => {
          line(paper,5,0,0,0,-88)
          line(paper,4,-19,-65,0,-51,19,-65)
        })
      }
      if(kind==='jar') {
        rect(paper+'72',-82,-121,17,234)
        rect(paper+'a1',-62,-105,5,229)
      } else curve(paper,8,'M-88 33 Q-126 -75 -22 -113')
    })
    if(kind==='jar') {
      rect(ink,-79,-128,158,31)
      for(let j=0;j<24;j++) rect(lit,-72+j*6,-124,3,23)
    } else {
      oval(dark,0,107,114,31,0,ink,4)
      oval(lit,0,94,107,21,0,ink,4)
    }
    flare(paper,-70,-67,13)
  })
}

function umbrella(a,p) {
  const {ink,dark,mid,lit,paper,spot} = p
  const {group,shape,curve,line,between,oval} = a
  group(179,170,between(-.42,.4),() => {
    curve(ink,10,'M0 -117 0 106 Q-1 145 36 141 Q66 137 53 103')
    curve(lit,3,'M2 0 2 103 Q2 142 39 137')
    shape(spot,'M-151 9 Q-141 -94 0 -102 Q144 -102 152 6 Q110 -24 76 15 Q42 -15 1 22 Q-32 -13 -78 12 Q-114 -16 -151 9Z',ink,4)
    shape(mid,'M-143 2 Q-107 -94 -1 -101 Q-71 -74 -79 6 Q-119 -14 -143 2Z')
    shape(dark,'M3 -101 Q53 -81 76 12 Q41 -16 2 18Z')
    curve(paper,3,'M-120 -39 Q-71 -91 -20 -95')
    for(let j=0;j<60;j++) {
      const x=between(-174,178),y=between(-146,125)
      line(paper+'9c',1,x,y,x-2,y+12)
    }
    for(const x of [-150,-78,1,77,151]) oval(ink,x,18-Math.abs(x*.06),3,6)
  })
}

export const relics = {
  compass, watch:compass, coin:compass, key, fairy:key, spyglass:key, hourglass:time,
  crown:royal, letter:envelope, suitcase:envelope, globe:glass, jar:glass, umbrella,
}
