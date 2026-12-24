import {dots} from './ink.js'
import {portraits} from './portraits.js'

function tuxedo(a,p,role,index) {
  const {shape,rect,line,circle,poly,oval,curve,group,grad} = a
  const {ink,dark,mid,base,lit,paper,spot} = p
  const board=role==='board', bandit=role==='bandits'
  const suit=board?paper:index%2?mid:ink
  const skin=grad(-50,-61,56,42,paper,lit,base)
  shape(suit,'M-158 180 -133 117 Q-129 102 -98 96 L-47 66 47 66 106 94 Q136 107 160 178 L165 241 -167 241Z',ink,3)
  if (bandit) {
    for(let j=0;j<5;j++) {
      const w=111+9*j
      rect(paper,-w,103+j*27,w*2,13)
    }
  } else if (board) {
    poly(lit,-68,84,-26,135,-4,96,20,137,66,81,1,67)
    poly(ink,-18,90,19,90,9,109,25,198,3,218,-20,199,-8,110)
    for(let j=0;j<4;j++) line(spot,5,-9-j*2,138+j*17,8+j*2,124+j*17)
    rect(base,49,140,55,3)
    rect(ink,58,116,5,24)
    rect(spot,67,113,4,27)
  } else {
    poly(paper,-51,67,0,90,50,66,27,149,2,203,-37,145)
    poly(dark,-46,67,-19,160,-91,125,-62,112,-97,104)
    poly(dark,48,67,20,163,94,128,68,113,98,105)
    poly(spot,-35,91,0,100,39,91,32,124,0,112,-34,126)
    circle(ink,0,106,13)
    for(let j=0;j<3;j++) circle(ink,0,132+j*18,3.7)
  }
  for(const s of [-1,1]) group(68*s,0,0,() => {
    oval(lit,0,0,18,24,0,ink,3)
    curve(mid,2,'M-6 -9 Q7 -17 8 7 L0 5')
  },s,1)
  shape(skin,'M-69 -29 Q-65 -87 1 -89 Q69 -84 67 -24 L65 21 38 68 Q14 94 -28 81 L-59 52Z',ink,4)
  shape(base,'M-58 -30 Q-65 23 -34 45 L-26 38 -3 73 37 62 20 79 -32 80 -56 52Z')
  if (bandit) {
    shape(dark,'M-74 -43 Q-81 -123 -4 -115 Q75 -121 78 -48Z',ink,4)
    for(let i=0;i<8;i++) line(base,3,-61+i*17,-59,-54+i*15,-83)
    rect(ink,-78,-62,156,22)
    rect(base,-75,-58,151,13)
    shape(ink,'M-72 -37 Q-36 -46 0 -34 Q33 -44 72 -34 L66 6 Q36 38 0 4 Q-48 36 -70 1Z')
    poly(ink,63,-17,93,-38,76,-12,108,-7,62,0)
  } else if(role!=='twins') {
    shape(ink,'M-72 -6 -87 -62 -70 -53 -71 -86 -50 -79 Q-24 -112 12 -95 L19 -106 47 -93 58 -102 66 -80 89 -72 70 -51 79 -26 60 -3 55 -37 37 -51 5 -42 -21 -50 -50 -46Z')
    shape(mid,'M-67 -69 -42 -82 -48 -73 -4 -87 42 -74 20 -69 36 -61 1 -70 -20 -62Z')
  } else {
    curve(paper,4,'M-51 -51 Q-33 -82 2 -81')
    poly(ink,-71,0,-81,-37,-66,-29,-59,-51,-51,-22)
    poly(ink,69,-4,80,-39,63,-29,57,-51,54,-17)
  }
  for (const s of [-1,1]) group(s*28,-9,s*.11,() => {
    oval(paper,0,0,18,21,0,ink,2.8)
    oval(ink,index?5:-1,1,7.6,12)
    circle(paper,index?6:1,-4,2.3)
    curve(ink,4,'M-17 -27 Q-4 -35 14 -26')
    for(let j=0;j<4;j++) circle(mid,11*s+(j%2)*7,27+5*Math.floor(j/2),1.3)
  })
  if (board) {
    for(const s of [-1,1]) {
      circle(null,28*s,-8,26,ink,5)
      line(ink,5,53*s,-16,69*s,-19)
      line(paper,2,28*s-20,-12,28*s-8,-24)
    }
    line(ink,5,-4,-12,4,-12)
  } else if (role==='tux') {
    for(let i=0;i<2;i++) {
      rect(ink,-55+i*61,-26,53,36)
      poly(lit,-47+i*61,-22,-26+i*61,-22,-44+i*61,-10)
    }
    line(ink,5,-7,-14,12,-14)
  }
  shape(spot,'M-3 -8 -17 18 Q-4 29 14 15Z',ink,2.4)
  if(role==='comic'||role==='clown') {
    circle(spot,0,15,15,ink,2.1)
    circle(paper,-4,11,4)
  }
  if(role==='clown') {
    for(const side of [-1,1]) {
      for(let i=0;i<6;i++) {
        const x=side*(73+Math.sin(i*.66)*24)
        circle(spot,x,-77+i*18,19,ink,2.5)
      }
      poly(paper,side*27,-25,side*39,-57,side*17,-41)
    }
    poly(ink,-40,-83,-14,-145,10,-145,38,-86)
    rect(spot,-36,-99,68,11)
    oval(ink,1,-85,53,7)
  }
  if(board&&index!==1) {
    oval(ink,-1,47,15,18)
    oval(spot,-3,57,9,5)
    curve(ink,3,'M-32 33 -18 28 M19 27 30 31')
  } else if(index===1||role==='tux') {
    shape(ink,'M-5 30 Q-19 20 -30 33 Q-39 38 -47 26 Q-43 57 -2 39 Q38 54 42 27 Q30 44 21 31 Q11 21 -5 30Z')
    oval(ink,-4,54,10,6)
  } else {
    shape(ink,'M-34 34 Q-1 42 33 30 Q19 65 1 63 Q-22 65 -34 34Z')
    shape(paper,'M-26 38 Q0 46 27 35 L17 47 -17 49Z')
    oval(spot,3,56,11,4)
  }
  if(role==='groom') {
    group(0,-78,0,() => {
      rect(ink,-56,-66,112,66)
      rect(dark,-43,-64,29,55)
      rect(spot,-55,-14,109,12)
      oval(ink,0,2,101,11)
    })
  }
  if (!board && !bandit) {
    for(let i=0;i<7;i++) circle(spot,68+10*Math.cos(i*.89),145+9*Math.sin(i*.89),7)
    circle(paper,68,145,8)
  }
}

function entertainer(a,p,kind) {
  const {group,rect,shape,line,oval,circle,word} = a
  const {ink,paper,spot,mid} = p
  if (kind==='funeral') {
    group(235,149,.34,()=> {
      const box='M-41 -133 41 -133 94 -68 48 151 -52 151 -97 -68Z'
      shape(ink,box,paper,3)
      shape(mid,'M-36 -119 36 -119 80 -62 39 139 -40 139 -83 -62Z')
      rect(ink,-10,-82,20,115)
      rect(ink,-40,-49,80,20)
    })
    group(108,183,-.18,()=>tuxedo(a,p,'tux',0),.95)
    group(229,258,.28,()=> {
      rect(ink,-44,-48,88,102)
      oval(paper,0,-46,44,10,0,ink,3)
      rect(spot,-38,-26,76,63)
      word('TIPS',0,-16,64,37,ink,{font:'black'})
      for (let j=0;j<3;j++) circle(spot,-13+j*13,-102+j*19,12,ink,2)
      line(paper,3,-40,-35,-40,38)
    })
    return
  }
  if(kind==='bandits') {
    a.group(91,136,.15,()=>tuxedo(a,p,kind,1),.89)
    a.group(270,152,-.13,()=>tuxedo(a,p,kind,0),.94)
    // Each thief supports one side of the same open storybook.
    for(const s of [-1,1]) a.group(180,251,0,() => {
      a.shape(p.base,'M0 -12 Q71 -53 132 -39 L141 64 Q80 54 0 88Z',p.ink,7)
      a.shape(p.paper,'M0 -18 Q50 -58 123 -49 L124 -36 Q51 -43 0 -7Z',p.ink,3)
      a.star(p.paper,67,11,37,5,.43,.13)
      a.star(p.spot,67,11,21,5,.43,.13)
      for(let i=0;i<3;i++) a.oval(p.lit,134,14+i*12,20,7,0,p.ink,2)
    },s,1)
  } else if(kind==='twins'||kind==='board') {
    const lineup=kind==='board'
      ? [[52,161,-.19,0],[309,160,.23,2],[178,147,-.02,1]]
      : [[75,137,-.19,0],[289,133,.2,2],[180,211,-.03,1]]
    for(const [x,y,t,id] of lineup) {
      a.group(x,y,t,()=>tuxedo(a,p,kind,id),kind==='board'&&id===1?1.12:.8)
    }
  } else {
    a.group(180,kind==='groom'||kind==='clown'?172:144,a.between(-.121,.14),()=>tuxedo(a,p,kind,0))
    if(kind==='comic') {
      a.group(90,251,-.4,() => {
        a.rect(p.ink,-9,14,18,123)
        a.oval(p.ink,0,-6,31,41,0,p.paper,2)
        for(let i=0;i<7;i++) a.rect(p.lit,-18,-31+i*8,36,4)
        a.line(p.spot,4,-18,34,18,34)
      })
    }
  }
}

function fighter(a,p) {
  const {ink,dark,mid,lit,base,paper,spot} = p
  const {group,poly,shape,curve,line,circle,grad,rect,word,flare,between} = a
  for(const i of [0,1,2]) {
    line(ink,9,-15,124+i*58,379,94+i*61)
    line(spot,4,-15,120+i*58,379,90+i*61)
  }
  group(179,175,between(-.13,.145),() => {
    shape(mid,'M-159 164 -144 62 Q-140 22 -83 15 L-41 -23 37 -22 81 21 Q130 32 143 55 L180 160 169 204 -162 204Z',ink,4)
    poly(ink,-130,151,-112,61,-84,21,-47,13,-10,52,39,28,75,30,114,95,121,196,-111,192)
    poly(dark,-47,54,-11,68,34,59,17,130,-51,108)
    const flesh = grad(35,-93,-42,28,lit,base,dark)
    shape(flesh,'M-68 -61 Q-65 -139 -25 -142 Q74 -161 64 -63 L59 -11 26 27 7 39 -25 32 -49 10Z',ink,4)
    shape(ink,'M-65 -50 Q-98 -144 -39 -140 Q-21 -165 21 -149 Q62 -153 65 -123 L63 -68 44 -104 -28 -100 -46 -85 -52 -50Z')
    for(let i=0;i<14;i++) {
      const t=i/13*Math.PI
      circle(ink,60*Math.cos(t),-119-27*Math.sin(t),between(8,16))
    }
    shape(dark,'M-47 -86 -14 -82 3 -65 -4 -29 -30 -20 -9 -6 -22 5 17 26 -20 29 -48 7Z')
    for(const s of [-1,1]) group(s*28,-64,0,() => {
      poly(ink,-23,-8,16,-13,21,9,-11,11)
      poly(paper,-14,0,14,-1,-3,5)
      circle(ink,-3,0,3.7)
      line(mid,2,-6,13,16,8)
    },s,1)
    shape(base,'M0 -60 13 -29 6 -19 -11 -22Z',ink,2)
    poly(ink,-23,-7,14,-8,24,-3,4,1,-8,-2,-21,0)
    line(paper,2,0,12,13,11)
    dots(a,ink+'80',-23,2,51,38,3,1.1)
    for (const [x,y,angle,s] of [[-89,27,.23,.89],[88,53,-.3,1.11]]) {
      group(x,y,angle,() => {
        rect(ink,-42,25,74,130)
        rect(paper,-38,32,67,61)
        for(let j=0;j<7;j++) line(mid,2,-37,39+j*7,29,44+j*7)
        shape(grad(-30,-63,19,46,paper,spot,mid,dark),'M-59 -3 Q-64 -70 -20 -74 Q37 -82 43 -36 L37 -11 Q69 -6 58 16 L30 40 -41 34Z',ink,5)
        shape(ink,'M37 -11 Q-5 -17 -11 15 L23 0 40 -1Z')
        rect(ink,-46,29,82,27)
        word('K.O.',-7,35,37,14,paper,{slant:.12})
        curve(paper,3,'M-46 -46 Q-36 -66 -10 -67')
      },s)
    }
    flare(paper,107,-9,13)
  })
  if(a.item.genre==='Drama') group(95,273,-.125,()=> {
    rect(ink,-78,-32,157,65)
    rect(paper,-74,-28,149,57)
    word('BUS FARE',-12,-16,103,22,ink,{font:'condensed'})
    word('NO. 0181',-13,13,94,8,mid,{font:'mono'})
    for(let i=0;i<7;i++) rect(ink,46,-25+i*8,2,4)
  })
}

function mason(a,p) {
  // A pair of eyes at the only gap in the newly closed wall.
  fighter(a,p)
  const {rect,line,group,poly} = a
  const {ink,dark,base,lit,paper,spot} = p
  for(let j=0;j<7;j++) for(let i=0;i<5;i++) {
    const x=i*93-(j%2?49:3), y=27+j*45
    if(j<2 && x>10 && x<265) continue
    rect(ink,x,y,94,46)
    rect(j%2?base:dark,x+3,y+3,88,39)
    line(lit,2,x+4,y+4,x+90,y+4)
    line(ink,1,x+56,y+36,x+83,y+33)
  }
  group(186,209,.41,()=> {
    poly(ink,-55,46,0,-96,57,46)
    poly(paper,-48,40,0,-84,49,40)
    poly(lit,0,-84,49,40,0,40)
    line(ink,9,0,-1,0,111)
    rect(ink,-14,53,28,72)
    rect(spot,-10,58,20,62)
  })
}

export const people = {
  ...portraits, groom:entertainer, tux:entertainer, comic:entertainer, twins:entertainer,
  clown:entertainer, funeral:entertainer, board:entertainer, bandits:entertainer,
  boxer:fighter, mason,
}
