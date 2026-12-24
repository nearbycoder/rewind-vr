import {TAU} from './ink.js'

function birdEye(a,p,x,y,s) {
  a.group(x,y,0,() => {
    a.circle(p.paper,0,0,16,p.ink,2.8)
    a.oval(p.ink,3,1,9,12)
    a.circle(p.paper,6,-4,3.2)
    a.circle(p.paper,4,6,1.7)
  },s)
}

function flight(a,p,kind) {
  const {ink,dark,mid,lit,paper,spot} = p
  const {group,shape,poly,curve,circle,line,rect,grad,between,star} = a
  const mail=kind==='pigeon'||kind==='pelican'
  const night=kind==='raven'||kind==='gull'
  const crane=kind==='crane'
  const fill=night?ink:crane?paper:lit
  group(177,176,between(-.23,.12),() => {
    // Far wing. The leading wing is foreshortened around the shoulder.
    shape(dark,'M-14 12 Q-26 -82 58 -142 L56 -104 70 -113 62 -69 71 -72 52 -14Z',ink,3)
    shape(mid,'M-9 -15 32 -98 21 -55 48 -93 24 -25Z')
    line(ink,7,-23,19,-108,43,-142,91,-88,91)
    poly(mid,-10,19,-151,68,-99,86,-144,116,-48,93,4,47)
    poly(ink,-11,34,-142,69,-63,75,-103,103,-24,74)
    line(lit,2,-106,66,-26,46)
    shape(grad(-51,77,93,-20,mid,fill,fill),'M-105 56 Q-75 4 18 -5 Q48 -11 66 -53 Q84 -90 117 -65 Q139 -41 108 -11 Q94 3 86 36 Q64 86 -12 85 Q-55 82 -105 56Z',ink,4)
    shape(night?dark:paper,'M-64 62 Q21 68 69 25 L86 10 77 38 Q39 101 -64 62Z')
    shape(ink,'M28 12 Q9 -61 -42 -93 Q-92 -120 -155 -118 L-124 -94 -149 -91 -119 -73 -152 -76 -116 -45 -138 -49 -93 -10 -118 -6 -77 12 -95 20 -14 30Z')
    shape(fill,'M22 9 Q4 -61 -47 -89 Q-93 -109 -135 -112 L-66 -80 -122 -86 -71 -58 -131 -66 -65 -36 -108 -37 -55 -15 -84 -7 -40 -1 -54 12 -11 22Z')
    for(let i=0;i<5;i++) {
      const c=night?mid:dark
      curve(c,2.5,'M'+(-111+i*7)+' '+(-95+i*22)+' Q-31 '+(-52+i*9)+' 12 17')
    }
    if (night) {
      poly(spot,87,-53,110,-51,113,-45,100,-40)
      circle(ink,105,-47,3.5)
    } else birdEye(a,p,100,-47,.71)
    if(kind==='pelican') {
      shape(spot,'M119 -38 182 -9 Q112 52 104 -11Z',ink,2.5)
      line(ink,3,114,-29,178,-11)
    } else {
      poly(ink,116,-54,171,-30,126,-27,110,-22)
      poly(spot,119,-49,159,-33,116,-32)
    }
    if(mail) {
      group(102,73,.32,() => {
        rect(ink,-49,-33,98,66)
        rect(paper,-45,-29,90,58)
        line(mid,2,-44,28,-6,-9,44,29)
        poly(spot,-45,-29,46,-29,0,8)
        poly(paper,-42,-28,42,-28,0,3)
        star(spot,0,3,10)
      })
      line(ink,5,36,62,70,50)
      line(spot,2.8,32,57,71,48)
      group(81,-76,.16,() => {
        rect(ink,-29,-13,55,20)
        poly(mid,-34,-6,-29,-25,26,-20,30,1,-26,1)
        rect(ink,-27,-1,67,7)
        circle(spot,4,-9,6)
      })
    }
    if (crane) {
      line(ink,3,-25,60,-134,142)
      line(ink,3,-32,48,-151,123)
      poly(lit,-36,0,-139,-94,-33,-66)
    }
  },.936)
}

function winged(a,p,kind) {
  const {group,line,poly,shape,oval,circle,curve,between} = a
  const {ink,dark,base,lit,paper,spot,mid} = p
  const bat=kind==='bat'
  group(179,162,between(-.15,.15),() => {
    for(const s of [-1,1]) group(0,0,0,() => {
      if (bat) {
        shape(ink,'M31 0 Q40 -84 106 -111 Q123 -59 193 -37 Q140 -13 157 41 Q100 12 95 77 Q61 46 49 95 L22 63Z')
        shape(mid,'M43 22 Q48 -56 104 -100 L69 46 Q112 -79 114 -73 L100 46 Q117 -61 122 -59 L144 16 Q131 -54 138 -51 L171 -35 Q155 -29 147 23 Q112 4 91 52 Q64 37 50 68Z')
      } else {
        shape(dark,'M20 0 Q70 -88 152 -85 Q187 -82 144 -57 L166 -57 Q181 -40 137 -27 L157 -21 Q158 3 118 6 L139 15 Q132 44 58 39Z',ink,3.5)
        for(let i=0;i<5;i++) line(lit,3,86,11+i*5,139-i*3,-66+i*19)
      }
    },s,1)
    oval(dark,0,60,61,77,0,ink,4)
    oval(lit,0,67,43,56)
    for(let j=0;j<3;j++)for(let i=0;i<3;i++) group(-18+i*18,56+16*j,0,() => curve(mid,2,'M-5 -1 Q0 6 5 -1'))
    shape(ink,'M-64 16 -74 -51 -89 -107 -41 -78 Q-3 -93 41 -78 L87 -101 71 -49 67 12 17 61 -27 58Z')
    for(const s of [-1,1]) group(33*s,-19,s*.21,() => {
      circle(bat?dark:spot,0,0,33)
      circle(paper,0,0,25)
      circle(ink,1,3,18)
      circle(bat?spot:base,4,6,9)
      circle(paper,-3,-4,5)
      line(base,5,-25,-18,19,-31)
    },s,1)
    if (bat) {
      poly(paper,-27,12,-11,15,-16,35)
      poly(paper,27,12,11,15,16,35)
    } else poly(spot,-11,6,11,6,0,33)
  })
}

function longNeck(a,p,kind) {
  const {group,curve,shape,circle,line,oval,poly} = a
  const {ink,lit,paper,spot} = p
  const flamingo=kind==='flamingo'
  const fill=flamingo?'#ff7d8c':paper
  group(163,174,-.069,() => {
    line(ink,7,0,44,4,150,27,150)
    line(spot,3,0,44,4,150,27,150)
    line(ink,7,-25,42,-36,92,-94,72,-85,51)
    line(spot,3,-24,42,-35,90,-93,71)
    const neck='M46 5 C171 -29 2 -71 49 -112 Q73 -132 95 -100'
    curve(ink,39,neck)
    curve(fill,30,neck)
    curve(paper,2,'M52 15 C176 -15 14 -76 50 -111')
    shape(fill,'M-134 35 Q-110 25 -75 -7 Q-30 -49 72 -16 Q82 54 36 70 Q-46 86 -134 35Z',ink,4)
    shape(flamingo?spot:lit,'M-94 24 Q-50 -24 19 -2 Q48 46 -44 53 L-35 39 -87 43 -58 28Z',ink,3)
    circle(fill,94,-98,34,ink,3)
    if(!flamingo) {
      shape(spot,'M61 -104 Q67 -154 119 -129 L132 -109Z',ink,3)
      curve(ink,3,'M72 -104 Q109 -82 106 -72')
    }
    if(flamingo) {
      shape(ink,'M112 -101 Q173 -115 162 -52 Q135 -78 106 -74Z')
      poly(paper,115,-98,140,-98,132,-79,111,-79)
    } else {
      poly(spot,112,-101,164,-93,158,-80,111,-82)
      line(ink,2,118,-89,162,-92)
    }
    birdEye(a,p,94,-101,.78)
    if(flamingo) {
      oval(ink,92,-132,46,6)
      a.rect(ink,67,-155,53,24)
      a.rect(spot,69,-145,49,7)
      a.star(paper,94,-142,7)
      poly(ink,37,-38,68,-27,91,-41,94,-13,68,-22,38,-10)
    }
  })
}

function neon(a,p) {
  const {group,shape,curve,line,circle,rect,word,flare,glow} = a
  const {ink,base,lit,spot,paper} = p
  line(ink,13,121,104,121,320,235,320,235,104)
  for(let i=0;i<2;i++) line(ink,5,121,215+i*60,235,275-i*60)
  group(180,132,.043,() => {
    const glass='M-4 47 -10 108 23 108 M-19 34 -61 89 -105 79 M-120 20 Q-41 -43 27 -21 C85 -9 18 -94 57 -110 Q87 -126 103 -98 Q154 -91 135 -58 Q121 -78 96 -75 Q65 -65 81 -21 Q100 31 28 46 Q-49 62 -120 20Z M-79 20 Q-21 -16 35 5 Q12 38 -55 25 L-27 15 -60 18 M104 -98 94 -75'
    curve(ink,25,glass)
    curve(base,11,glass)
    curve('#ffb6d8',4.7,glass)
    curve(paper,1.4,glass)
    circle(paper,78,-94,5)
    flare(paper,56,-111,11)
    glow(-37,20,81,'#ff55666d')
  })
  rect(ink,46,240,268,65)
  shape(null,'M54 247 306 247 306 298 54 298Z',lit,3)
  word('MOTEL',180,253,214,35,paper,{font:'condensed',track:5,edges:[[base,5]]})
  for(const x of [59,300]) for(let j=0;j<4;j++) circle(spot,x,255+j*11,2)
  flare(paper,248,248,14,0,1.5)
}

function gear(a,p,x,y,r) {
  a.group(x,y,.2,() => {
    for(let i=0;i<12;i++) a.group(0,0,i*TAU/12,()=>a.rect(p.ink,-5,-46,10,15))
    a.circle(p.ink,0,0,38)
    a.circle(p.lit,0,0,30)
    for(let i=0;i<6;i++) a.group(0,0,i*TAU/6,()=>a.circle(p.dark,0,-20,6))
    a.circle(p.spot,0,0,10,p.ink,2)
    a.line(p.ink,2,-5,-4,5,4)
  },r/46)
}

function fowl(a,p,kind) {
  const {group,oval,shape,line,poly,circle,flare,between,curve} = a
  const {ink,dark,base,lit,paper,spot} = p
  const penguin=kind==='penguin'
  const metal=kind==='clockwork', banjo=kind==='banjo'
  const rooster=metal||banjo||kind==='rooster'
  const duck=kind==='duck'
  if(banjo) group(187,196,1.1,() => {
    line(ink,43,0,-153,0,38)
    line(spot,33,0,-145,0,38)
    for(let i=0;i<13;i++) line(ink,1.6,-17,-133+i*11,17,-133+i*11)
    shape(spot,'M-19 -132 -31 -176 0 -184 31 -175 17 -132Z',ink,4)
    for(const s of [-1,1]) for(const y of [-146,-168]) circle(paper,30*s,y,7,ink,2)
    circle(ink,0,76,103)
    circle(spot,0,76,95)
    circle(paper,0,76,84,ink,3)
    for(let i=0;i<18;i++) group(0,76,TAU*i/18,()=>circle(ink,0,-90,3.5))
    a.rect(ink,-27,95,54,9)
    for(let i=-2;i<=2;i++) line(ink,1.4,i*6,-151,i*6,141)
    a.rect(ink,-22,132,44,20)
  },.95)
  group(banjo?122:176,banjo?104:175,banjo?-.34:between(-.16,.11),() => {
    if(rooster) for(let j=0;j<4;j++) {
      group(-55,4,-.41+j*.18,() => {
        shape(j%2?dark:spot,'M0 11 Q-47 -98 -129 35 Q-79 3 10 76Z',ink,4)
      })
    }
    for(const s of [-1,1]) {
      line(ink,5,s*41,90,s*37,132)
      oval(spot,s*42,132,33,12,s*.18,ink,3)
    }
    const fill=duck?'#ffcf31':penguin?ink:metal?a.grad(-53,-80,84,102,lit,paper,base,ink):base
    const body=duck?'M-116 -7 Q-61 25 -47 5 L35 -1 Q127 7 110 65 Q86 121 -18 116 Q-102 107 -116 -7Z':'M-83 12 Q-76 -40 -31 -47 L39 -51 Q90 -28 94 28 Q113 125 5 125 Q-107 124 -83 12Z'
    shape(fill,body,ink,4)
    oval(paper,23,54,53,60)
    shape(fill,'M-53 3 Q-110 -5 -128 75 Q-61 88 -30 45Z',ink,3)
    if(rooster) for(let j=0;j<3;j++) oval(spot,-11+27*j,-106,20,29,j*.21,ink,3)
    circle(fill,26,-47,71,ink,4)
    oval(paper,39,-36,43,46)
    birdEye(a,p,53,-57,1.26)
    if(duck) {
      shape(spot,'M73 -35 Q114 -45 135 -31 L129 -17 Q95 10 67 -10Z',ink,3)
      line(ink,2,87,-19,128,-26)
    } else if (rooster||penguin) {
      poly(ink,78,-58,147,-28,70,-8)
      poly(spot,81,-53,136,-28,75,-13)
      line(ink,2,81,-30,134,-28)
    } else {
      shape(spot,'M67 -51 Q150 -56 140 27 Q103 -12 72 -8Z',ink,4)
      oval(ink,97,-36,6,4,.2)
    }
    if(penguin) {
      line(ink,12,-91,-34,-84,143,-145,143)
      line(paper,4,-91,-34,-84,143,-145,143)
      oval(ink,-147,134,12,5)
    }
    if(metal) {
      gear(a,p,30,63,49)
      gear(a,p,-38,27,31)
      line(ink,9,-14,-38,-93,-94)
      for(const i of [-1,1]) {
        oval(null,-95+i*14,-94-i*19,25,16,.61,ink,9)
        oval(null,-95+i*14,-94-i*19,25,16,.61,spot,4)
      }
      for(let j=0;j<4;j++) circle(ink,-34+j*4,-65-j*9,2.4)
      curve(ink,1.4,'M-60 99 Q-7 75 -27 47')
    }
    flare(paper,-43,18,7)
  },banjo ? .63 : 1)
  if(banjo) {
    flare(paper,162,185,17)
    for(let i=0;i<4;i++) line(lit,2,203+i*13,118,222+i*13,85)
  }
}

export const feathers = {
  pigeon:flight, crane:flight, pelican:flight, raven:flight, falcon:flight, gull:flight,
  bat:winged, owl:winged, flamingo:longNeck, goose:longNeck, neon,
  parrot:fowl, duck:fowl, clockwork:fowl, banjo:fowl, rooster:fowl, penguin:fowl,
}
