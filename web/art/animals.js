import {TAU} from './ink.js'

function eyes(a,p,x,y,s,turn=0) {
  a.group(x,y,turn,() => {
    a.oval(p.paper,0,0,16,23,0,p.ink,3)
    a.oval(p.ink,3,2,10,17)
    a.circle(p.paper,7,-5,4)
    a.circle(p.paper,3,8,2)
    a.curve(p.ink,3,'M-13 -25 Q-2 -34 9 -27')
  },s)
}

function mammal(a,p,kind) {
  const {group,shape,oval,circle,line,poly,curve,flare,between,grad,star,word} = a
  const {ink,dark,mid,lit,paper,spot,base} = p
  const long=['rabbit','wallaby'].includes(kind)
  const bear=kind==='bear', dog=kind==='hound', bandit=kind==='raccoon'
  const round=['hamster','mouse','bear','calendar'].includes(kind)
  const color=bear?paper:bandit?lit:base
  const sx=a.rand()>.5?1:-1
  const y=long?203:159
  if(kind==='calendar') group(189,158,-.09,()=> {
    a.rect(ink,-130,-134,260,238)
    a.rect(paper,-125,-108,250,206)
    a.rect(mid,-125,-129,250,49)
    word('JAN',3,-121,124,32,paper,{font:'bold',track:2})
    for(let j=0;j<7;j++) {
      a.rect(ink,-106+j*34,-142,9,25)
      for(let k=0;k<5;k++) a.rect(base,-118+j*34,-74+k*32,30,27)
    }
  })
  if (dog) {
    a.shape(paper,'M-16 309 Q56 264 128 281 Q221 222 308 284 L374 270 360 287 Q320 288 283 309 Q149 299 -16 348Z',ink,2)
    for (let j=0;j<47;j++) circle(j%2?lit:paper,between(-8,367),between(76,313),between(2,8))
  }
  group(kind==='calendar'?202:177,kind==='calendar'?208:y,between(-.17,.16),() => {
    // Feet and a striped tail behind the body.
    if(kind==='wallaby') {
      shape(base,'M48 114 Q144 145 176 23 Q143 160 40 136Z',ink,3.5)
    } else if(bandit) {
      curve(ink,45,'M56 99 Q141 108 129 -8')
      for(let i=0;i<4;i++) line(mid,14,106,11+i*20,145-i*6,14+i*22)
    } else if(!round&&!long&&!dog) {
      curve(ink,7,'M71 106 Q153 124 132 13')
      oval(spot,132,10,12,23,.26,ink,3)
    }
    oval(color,0,75,dog?121:78,73,0,ink,4)
    oval(paper,7,91,54,45)
    for(const s of [-1,1]) {
      group(60*s,117,s*.36,() => {
        oval(color,0,0,35,27,0,ink,4)
        oval(lit,0,5,20,12)
        line(ink,2,-13,24,-10,17)
        line(ink,2,4,26,2,19)
      })
    }
    if(kind==='lion') {
      for(let j=0;j<14;j++) {
        const t=TAU*j/14
        circle(ink,97*Math.sin(t),87*Math.cos(t),41)
      }
      for(let j=0;j<14;j++) {
        const t=TAU*j/14
        circle(spot,97*Math.sin(t),87*Math.cos(t),35)
      }
    }
    for(const side of [-1,1]) {
      group(66*side,-48,-.32,() => {
        if(long) {
          group(0,0,.55,() => {
            oval(color,0,-49,28,73,0,ink,4)
            oval(spot,0,-48,16,59)
            oval(lit,0,-50,10,43)
          })
        } else if(dog) {
          shape(ink,'M-18 13 Q-4 -53 48 -31 Q112 -28 80 24 Q49 45 16 27Z')
          shape(dark,'M6 -1 Q19 -31 65 -22 Q88 -8 67 16 Q54 33 6 21Z')
        } else if(bandit) {
          poly(ink,-26,-14,22,-62,32,18,-11,35)
          poly(mid,-12,-9,16,-44,22,17)
        } else {
          const r=kind==='mouse'?47:34
          circle(color,0,0,r,ink,4)
          circle(spot,0,0,r*.72)
          circle(lit,0,0,r*.52)
        }
      },side,1)
    }
    // Head, including a pair of off-center patches and chunky whisker marks.
    const face='M-86 -26 Q-80 -89 8 -80 Q88 -78 91 0 L103 23 Q102 71 43 73 Q1 88 -55 70 Q-109 60 -92 8Z'
    shape(grad(-18,-79,33,72,bear?paper:lit,color,bear?lit:mid),face,ink,4)
    if(bandit) shape(ink,'M-94 -18 Q-44 -40 0 -7 Q37 -42 85 -20 Q71 25 41 26 L-73 32Z')
    if(dog) oval(dark,-30,-4,32,43,.4)
    if(kind==='mouse'||kind==='hamster') shape(paper,'M-22 29 -5 -61 Q43 -25 26 43Z')
    for (const s of [-1,1]) eyes(a,p,31*s,-9,1,s*.09)
    oval(paper,-20,33,34,27,.06)
    oval(paper,30,35,36,27,-.15)
    if(dog) {
      shape(spot,'M4 45 Q-1 94 30 89 Q49 87 34 41Z',ink,3)
      line(ink,1.9,18,54,24,76)
    }
    shape(ink,'M-12 20 Q0 11 23 19 Q21 30 6 35 Q-8 31 -12 20Z')
    oval(paper,-1,20,5,2)
    curve(ink,2.6,'M6 32 6 41 Q-10 56 -22 40 M6 41 Q22 56 34 40')
    for(const s of [-1,1]) {
      for(let i=0;i<3;i++) {
        const y=24+i*8
        line(ink,1.8,57*s,y,104*s,y+(i-1)*10)
      }
      oval(color,77*s,70,21,28,.3*s,ink,3)
      line(ink,1.7,71*s,83,70*s,92)
      line(ink,1.7,77*s,85,78*s,96)
    }
    if(kind==='wallaby') {
      shape(mid,'M-53 94 Q0 112 51 97 Q-6 176 -53 94Z',ink,3)
      circle(lit,0,100,17,ink,2)
      for(const x of [-6,6]) circle(ink,x,96,2.7)
    } else if(kind==='hamster') {
      shape('#ff9d25','M-56 89 Q-52 61 -29 69 L59 128 0 128 -53 111Z',ink,3)
      for(let j=0;j<3;j++) line('#89de62',8,-48,85,-82+j*9,60-j*9)
      line(mid,2,-18,99,-4,90)
    } else if(!dog&&!long) {
      star(spot,0,109,23,5,.51,.15)
      flare(paper,4,103,6)
    }
  },sx*(long ? .88 : 1),long ? .88 : 1)
}

function steed(a,p,kind) {
  const {ink,dark,mid,base,lit,paper,spot} = p
  const {group,shape,curve,poly,circle,oval,line,between,grad} = a
  const goat=kind==='goat', giraffe=kind==='giraffe'
  group(173,173,between(-.1,.03),() => {
    shape(ink,'M-157 253 Q-153 33 -83 -66 L-117 -36 -103 -96 -73 -109 -52 -134 -18 -107 9 -19 48 90 93 142 88 237Z')
    shape(mid,'M-151 239 Q-120 28 -77 -30 L-33 -65 0 -8 10 81 62 235Z')
    shape(dark,'M-128 127 Q-76 21 -63 -37 L-24 -6 -53 32 -65 88Z')
    shape(lit,'M-36 -23 8 -15 25 54 19 92 57 136 75 229 -20 226 -59 59Z')
    if(giraffe) for(const x of [-16,19]) {
      line(ink,9,x,-93,x,-143)
      circle(spot,x,-143,12,ink,4)
    }
    if (giraffe) for(let j=0;j<17;j++) {
      oval(ink,between(-75,9),between(62,157),between(6,12),between(5,12),between(-1,1))
    }
    for(let i=0;i<11;i++) curve(i%2?base:ink,2.6,'M-61 -75 Q-88 '+(-71+i*5)+' -153 '+(9+i*8))
    if(goat) {
      shape(paper,'M-31 -62 Q-87 -79 -118 -140 Q-86 -119 -11 -101Z',ink,4)
      shape(paper,'M51 -66 Q120 -87 127 -153 Q99 -108 48 -108Z',ink,4)
    } else {
      const ears=kind==='mule'?1.37:1
      group(0,0,0,() => {
        shape(mid,'M-38 -67 Q-84 -81 -72 -147 Q-40 -121 -24 -91Z',ink,4)
        shape(mid,'M40 -77 Q23 -124 60 -143 L65 -74Z',ink,4)
        poly(ink,-62,-129,-47,-81,-31,-83)
        poly(ink,55,-129,42,-94,57,-92)
      },1,ears)
    }
    const head='M-61 -26 Q-69 -80 8 -102 Q72 -86 77 -42 L124 47 Q162 75 129 107 Q86 131 46 87 L15 61 Q-29 66 -61 -26Z'
    shape(grad(-27,-76,61,102,lit,base,mid),head,ink,4)
    shape(dark,'M-46 -38 -13 -15 -16 4 35 39 81 89 62 87 6 56 -36 31Z')
    shape(paper,'M26 -83 42 -69 40 -32 87 11 108 55 75 58 66 34 33 -1 20 -37Z')
    shape(ink,'M-43 -32 Q-1 -67 23 -35 Q-9 -9 -43 -32Z')
    oval(lit,-11,-36,18,9,-.13)
    oval(ink,-6,-38,9,8)
    circle(paper,-3,-40,2.7)
    line(ink,3,-47,-50,-22,-57,5,-56)
    oval(lit,93,76,54,34,.3,ink,3)
    oval(ink,113,64,13,7,-.34)
    oval(ink,79,60,9,5,.2)
    curve(ink,3,'M61 74 Q96 99 129 89')
    if(goat) shape(paper,'M34 74 Q48 130 99 135 L89 123 124 130 106 103Z',ink,3)
    else if(!giraffe) {
      line(ink,10,-41,-93,2,10,118,26)
      line(spot,5,-41,-93,2,10,118,26)
      circle(ink,0,9,9,spot,2)
      curve(ink,4,'M67 87 Q10 112 -101 94')
    }
  },kind==='mule' ? .8 : .94)
}

function reptiles(a,p,kind) {
  const {group,shape,curve,poly,circle,oval,line,star,grad,between} = a
  const {ink,dark,mid,lit,paper,spot,base} = p
  if (kind==='turtle'||kind==='snail') {
    const snail=kind==='snail'
    group(146,185,-.07,() => {
      shape(lit,'M-116 95 Q-53 126 76 43 L69 12 Q64 -33 129 -43 Q177 -42 188 -2 Q185 36 141 38 L125 87 Q72 142 -116 115Z',ink,4)
      circle(mid,-10,0,103,ink,5)
      if(snail) {
        for(let j=0;j<125;j++) {
          const t=j*.161
          circle(j%2?spot:lit,-10+Math.sin(t)*t*4.6,Math.cos(t)*t*4.6,5)
        }
        for(const x of [102,158]) {
          line(ink,5,x,-19,x+5,-81)
          eyes(a,p,x+5,-83,.9)
        }
      } else {
        for(let j=0;j<6;j++) group(-10,0,j*TAU/6,() => {
          poly(base,-24,-84,19,-86,34,-45,7,-29,-36,-44)
        })
        star(lit,-10,0,38,6,.89)
        eyes(a,p,133,-16,.8)
        oval(mid,32,96,25,46,.4,ink,3)
        oval(mid,-66,101,27,42,-.34,ink,3)
      }
      curve(ink,3,'M127 3 Q153 25 171 12')
    })
  } else group(178,171,between(-.19,.04),() => {
    if(kind==='dragon') {
      shape(spot,'M-50 0 Q-79 -107 -154 -115 L-119 -71 -161 -25 -112 -23 -141 28 -61 53Z',ink,4)
      line(ink,2,-54,19,-119,-69)
    }
    shape(grad(-40,-66,6,149,lit,base,mid),'M-117 177 Q-117 51 -92 2 Q-119 -67 -58 -66 Q-28 -103 8 -64 L37 -25 118 -39 Q164 -35 163 1 L132 24 37 32 127 64 Q134 105 65 114 L-21 100 19 164Z',ink,5)
    shape(ink,'M-36 0 Q40 18 127 10 L131 18 49 28 138 68 Q28 62 -36 0Z')
    for(let j=0;j<10;j++) {
      const x=-3+14*j,y=12+Math.sin(j*.24)*4
      poly(paper,x,y,x+11,y+1,x+4,y+17)
    }
    oval(ink,127,-20,11,6,-.3)
    eyes(a,p,-52,-49,1.45,.06)
    eyes(a,p,-5,-54,1.35)
    for(let i=0;i<14;i++) circle(dark,between(-104,-58),between(35,137),between(2,6))
    curve(paper,4,'M-29 72 Q48 108 113 87')
  })
}

function marine(a,p,kind) {
  const {group,shape,oval,circle,curve,line,between,grad} = a
  const {ink,dark,base,lit,paper,spot,mid} = p
  const whale=kind==='whale'
  group(179,177,between(-.22,.16),() => {
    if(kind==='crab') {
      for(const s of [-1,1]) group(0,0,0,() => {
        for(let j=0;j<4;j++) {
          line(ink,13,24,28+j*9,116-j*11,23+j*17,146-j*15,61+j*17)
          line(lit,6,33,28+j*9,116-j*11,23+j*17,146-j*15,61+j*17)
        }
        line(ink,17,50,28,114,0,123,-37)
        line(base,11,50,28,114,0,123,-37)
        shape(spot,'M129 -22 Q190 -66 134 -120 L129 -70 81 -104 Q62 -29 129 -22Z',ink,4)
        line(paper,3,96,-76,97,-60,105,-49)
      },s,1)
      oval(base,0,32,99,58,0,ink,4)
      eyes(a,p,-34,-10,1.45)
      eyes(a,p,34,-10,1.45)
      curve(ink,3,'M-37 40 Q2 66 37 40')
    } else {
      if(whale) {
        curve(paper,6,'M73 -51 Q93 -159 151 -122 M70 -56 Q39 -177 0 -126')
        for(let i=0;i<18;i++) circle(paper,between(-18,167),between(-134,-83),between(1.2,4))
      } else {
        shape(spot,'M-21 -41 Q-84 -111 -112 -92 Q-56 -131 56 -66Z',ink,4)
      }
      shape(base,'M-91 -13 Q-96 -69 -159 -81 Q-173 -28 -139 2 Q-178 23 -151 77 Q-103 63 -90 21Z',ink,4)
      shape(grad(0,-51,20,103,lit,mid,dark),'M-130 1 Q-56 5 -14 -50 C69 -121 172 -66 159 12 Q154 82 60 89 Q-31 97 -130 1Z',ink,4)
      shape(paper,'M-58 43 Q71 61 153 31 Q107 127 -58 43Z',ink,3)
      for(let j=0;j<6;j++) curve(mid,1,'M'+(8+j*16)+' 53 Q'+(21+j*16)+' 63 '+(35+j*16)+' 74')
      shape(base,'M-18 13 Q-32 71 -93 78 L-50 13Z',ink,3)
      if(whale) {
        circle(ink,89,-12,9)
        circle(paper,92,-15,3)
        curve(paper,3,'M72 -39 Q98 -62 121 -27')
      } else {
        eyes(a,p,97,-19,1.54)
        for(let i=0;i<15;i++) oval(lit,between(-31,46),between(-26,21),5,7,.48)
      }
    }
  })
}

function insect(a,p,kind) {
  const {group,line,oval,circle,curve,poly,grad,between,shape,rect} = a
  const {ink,dark,mid,base,lit,spot,paper} = p
  const moth=kind==='moth'
  const ant=kind==='ant'
  const bee=kind==='bee'
  group(178,177,between(-.23,.18),() => {
    for (const s of [-1,1]) group(0,0,0,() => {
      curve(ink,4,'M12 -78 Q37 -138 84 -117')
      circle(ink,85,-116,7)
      circle(spot,86,-118,3)
      for(let i=0;i<3;i++) {
        const y=i*44-30
        line(ink,8,18,y,101-i*3,y+i*11-22,136-i*5,y+i*33-57)
        line(spot,2,24,y-3,101-i*3,y+i*11-24,136-i*5,y+i*33-59)
      }
      if(moth||bee) {
        shape(moth?mid:paper,'M12 4 C56 -90 120 -115 161 -101 Q156 7 72 25 Q146 45 91 114 Q19 94 12 4Z',ink,4)
        for(let j=0;j<7;j++) line(moth?ink:base,1.5,24,12,89+j*9,-81+j*12)
      }
      if(moth) {
        oval(ink,105,-46,22,37,.7,spot,5)
        oval(lit,105,-47,11,19,.7)
        circle(ink,78,64,21,lit,6)
        circle(spot,78,64,9)
      }
    },s,1)
    oval(ink,0,46,moth?24:66,92)
    if(!moth) {
      oval(grad(-65,-11,49,104,lit,base,mid),0,49,58,78)
      if(ant) {
        oval(mid,0,66,64,71,0,ink,5)
        oval(dark,0,21,44,40,0,ink,4)
        curve(spot,3,'M-44 64 Q-54 109 7 125 M-16 41 Q-4 55 18 38')
      } else if(bee) for (let i=0;i<4;i++) {
        const y=15+i*25
        line(ink,11,-49,y,0,y+12,49,y)
      } else {
        line(ink,3,0,-28,0,126)
        for(let j=0;j<8;j++) circle(ink,j%2 ? -29:29,Math.floor(j/2)*27,9)
      }
    }
    circle(ink,0,-41,moth?31:57)
    if(moth) {
      circle(spot,-11,-48,5)
      circle(spot,11,-48,5)
      for(let j=0;j<7;j++) line(base,2,-15,12+j*14,15,12+j*14)
    } else {
      for(const s of [-1,1]) eyes(a,p,s*22,-56,1.1,s*.19)
      curve(paper,3,'M-25 -27 Q0 -6 25 -27')
    }
    if(ant) {
      poly(spot,-42,-116,-36,-85,35,-85,42,-116,21,-103,0,-126,-21,-103)
      rect(paper,-32,-93,64,4)
    }
  })
}

export const animals = {
  hound:mammal, mouse:mammal, hamster:mammal, calendar:mammal, lion:mammal, wallaby:mammal,
  rabbit:mammal, raccoon:mammal, bear:mammal, horse:steed, goat:steed, mule:steed,
  giraffe:steed, turtle:reptiles, snail:reptiles, dragon:reptiles, gator:reptiles,
  crab:marine, fish:marine, whale:marine, bee:insect, beetle:insect, ant:insect, moth:insect,
}
