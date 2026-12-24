import {TAU} from './ink.js'
import {witness} from './press.js'

function grin(a,p,x,y,s) {
  a.group(x,y,0,() => {
    for(const d of [-1,1]) {
      a.oval(p.paper,d*26,-11,19,26,0,p.ink,3)
      a.oval(p.ink,d*26+3,-10,10,16)
      a.circle(p.paper,d*26+6,-15,4)
      a.oval(p.spot,d*44,15,10,5,.05)
    }
    a.shape(p.ink,'M-30 17 Q2 29 33 17 Q6 62 -30 17Z')
    a.oval(p.paper,2,26,15,2)
    a.oval(p.spot,4,35,8,3)
  },s)
}

function cake(a,p) {
  const {group,oval,rect,line,grad,circle,star,flare,between,curve} = a
  const {ink,mid,base,lit,paper,spot} = p
  group(181,181,-.1,() => {
    oval(ink,0,111,158,32)
    oval(lit,0,106,155,30,0,ink,4)
    for(let layer=0;layer<3;layer++) group(layer===1?6:-4,104-layer*70,layer===1 ? .107 : -.015,() => {
      const w=131-layer*30
      oval(mid,0,0,w,18,0,ink,3)
      rect(ink,-w,-67,w*2,70)
      rect(grad(-w,0,w,0,mid,paper,lit,base),-w+2,-62,w*2-4,62)
      for(let i=0;i<14;i++) {
        const x=(i+.5)*w/7-w
        const y=Math.sqrt(1-(x/w)**2)
        oval(spot,x-1,-50+y*10,w/12,between(7,21))
        circle(ink,x,7*y,w*.077)
        circle(paper,x,7*y,w*.062)
      }
      oval(spot,0,-65,w,21,0,ink,3)
      oval(paper,0,-69,w-6,15)
      for(let i=0;i<9;i++) {
        const x=(i-4)*w/5
        const y=-67+19*Math.sqrt(1-(x/w)**2)
        circle(base,x,y,w*.067,ink,1.25)
        circle(paper,x-1,y-1,w*.03)
      }
    })
    if (/wedding/i.test(a.item.title)) {
      witness(a,-13,-108,55,ink,lit)
      witness(a,6,-107,52,ink,spot)
      a.poly(paper,5,-149,-10,-109,25,-109)
      line(ink,4,-20,-159,-5,-159)
      rect(ink,-18,-166,11,6)
    } else {
      circle(spot,2,-125,20,ink,3)
      curve(ink,3,'M3 -143 Q5 -159 34 -162')
      circle(paper,-7,-133,4)
    }
    flare(paper,-113,34,13)
    star(spot,111,-53,10)
  })
  for(let j=0;j<26;j++) {
    const x=between(16,351),y=between(25,315)
    line(j%3?paper:spot,2.3,x,y,x+between(1,6),y+between(-9,7))
  }
}

function coffee(a,p,kind) {
  const {ink,dark,mid,base,lit,paper,spot} = p
  const {oval,line,shape,curve,group,grad,word,between,star} = a
  const soup=kind==='soup'
  group(168,186,between(-.18,.13),() => {
    oval(ink,0,99,146,39)
    oval(paper,0,95,146,35,0,ink,3)
    oval(null,0,93,130,29,0,base,4)
    if (!soup) {
      curve(ink,25,'M101 -36 Q169 -67 163 -8 Q150 56 60 52')
      curve(lit,18,'M101 -36 Q169 -67 163 -8 Q150 56 60 52')
    }
    for(let j=0;j<3;j++) group(-52+48*j,-49,0,() => {
      shape(paper+'91','M-12 0 Q35 -22 5 -52 Q-16 -72 17 -109 Q2 -81 30 -53 Q50 -25 13 0Z')
    })
    shape(grad(-96,0,95,32,mid,lit,paper,base),'M-121 -44 Q-101 105 -15 99 Q89 110 121 -44Z',ink,4)
    oval(paper,0,-44,121,36,0,ink,3)
    oval(soup?spot:dark,0,-39,105,24,0,base,3)
    if(soup) {
      for(const [i,ch] of [...'ALPHABET'].entries()) {
        word(ch,-81+i*22,-49+Math.cos(i*2)*4,15,14,ink)
      }
      grin(a,p,0,33,.77)
    } else if (a.item.genre==='Drama') {
      star(spot,0,31,31)
      star(ink,0,31,22)
    } else {
      grin(a,p,0,34,.8)
      if (/lifeguard/i.test(a.item.title)) {
        line(ink,4,33,-36,33,-132)
        a.poly(paper,29,-121,-72,-74,28,-57)
        a.poly(spot,36,-123,86,-100,37,-100)
      }
    }
  })
}

function diner(a,p,kind) {
  const {ink,mid,base,lit,paper,spot} = p
  const {rect,group,line,shape,circle,oval,poly,between,flare,grad} = a
  const toast=kind==='toast'
  const sandwich=kind==='sandwich'
  const bread=grad(-63,-104,93,107,paper,lit,base,mid)
  group(181,175,between(-.22,.14),() => {
    if (kind==='popcorn') {
      poly(ink,-111,-31,113,-31,76,140,-76,140)
      poly(paper,-106,-29,108,-29,72,136,-72,136)
      for(let j=0;j<5;j++) {
        poly(mid,-103+j*43,-28,-82+j*43,-28,-58+j*29,136,-72+j*29,136)
      }
      for(let j=0;j<26;j++) {
        const x=between(-94,99),y=between(-109,-27)
        circle(paper,x,y,between(17,29),ink,2)
        circle(lit,x+5,y+6,9)
      }
      oval(spot,0,47,67,59,0,ink,4)
      grin(a,p,0,44,.84)
    } else if(sandwich) {
      for(let j=0;j<6;j++) group(0,129-j*40,between(-.12,.12),() => {
        if(j===0||j===5) {
          shape(bread,'M-125 -34 Q-131 -67 -88 -65 L88 -65 Q132 -67 123 -28 L113 -2 -119 -2Z',ink,4)
          for(let k=0;k<17;k++) oval(paper,between(-108,107),between(-58,-19),5,2,.35)
        } else if(j%2===0) {
          poly(ink,-136,-38,142,-48,112,-6,1,31,-57,-7,-112,0)
          poly(spot,-128,-35,136,-45,108,-10,1,26,-57,-13,-109,-5)
        } else {
          for(let k=0;k<7;k++) circle(k%2?base:lit,-108+k*36,-21,29,ink,3)
        }
      })
      grin(a,p,0,-103,.67)
    } else if(toast||kind==='waffle') {
      const d=toast?'M-108 -49 Q-165 -85 -110 -124 Q-2 -167 108 -124 Q171 -84 106 -49 L114 99 Q118 129 85 129 L-92 129 Q-121 122 -112 89Z':'M-119 -106 Q-119 -127 -98 -127 L101 -127 Q123 -127 123 -101 L123 107 Q121 124 99 124 L-96 124 Q-119 124 -119 103Z'
      shape(bread,d,ink,5)
      if(!toast) {
        for(let j=0;j<6;j++)for(let i=0;i<6;i++) {
          rect(mid,-103+i*36,-108+j*37,30,30)
          rect(lit,-96+i*36,-101+j*37,23,23)
        }
        rect(ink,-43,-44,100,99)
        rect(paper,-38,-39,91,90)
        shape(spot,'M7 -14 Q-5 -36 -25 -11 Q-42 8 7 36 Q57 7 41 -10 Q20 -34 7 -14Z')
      } else {
        rect(paper,-32,-101,69,46)
        grin(a,p,0,15,1.55)
      }
    } else if(kind==='pickle') {
      shape(bread,'M-79 -79 Q-92 -149 -23 -141 Q16 -130 19 -64 C17 38 150 51 95 121 Q54 164 -24 81 Q-98 5 -79 -79Z',ink,4)
      for(let j=0;j<16;j++) circle(mid,between(-64,-3),between(-107,-43),between(2,5))
      grin(a,p,-17,3,.81)
    } else if(kind==='turnip') {
      shape(mid,'M-4 -45 Q-76 -35 -98 -121 Q-45 -135 -22 -89 Q-29 -169 0 -166 Q43 -153 21 -92 Q69 -138 113 -129 Q94 -43 -4 -45Z',ink,4)
      shape(bread,'M-101 22 Q-102 -81 0 -65 Q107 -75 101 22 Q85 80 -14 151 L-21 98 Q-89 67 -101 22Z',ink,4)
      grin(a,p,0,0,1.2)
    } else {
      for(const side of [-1,1]) group(0,0,0,() => {
        poly(ink,66,0,147,-79,137,-22,161,13,146,84)
        poly(spot,78,0,142,-66,132,-19,154,11,139,68)
        for(let i=0;i<4;i++) line(paper,2,93,0,132,-38+i*23)
      },side,1)
      circle(bread,0,0,87,ink,4)
      for(let i=0;i<10;i++) group(0,0,i*TAU/10,()=>shape(paper,'M0 0 Q-43 -42 0 -84 L25 -80 Q-31 -53 0 0Z'))
      grin(a,p,0,3,1.04)
      flare(paper,-57,-52,13)
    }
  })
}
function coupon(a,p) {
  const {group,rect,line,word,circle,oval,shape,poly,flare} = a
  const {ink,dark,mid,lit,paper,spot} = p
  group(173,166,.15,()=> {
    rect(ink,-129,-111,264,232)
    rect(lit,-124,-107,255,224)
    rect(mid,-107,-92,221,196)
    for(let j=0;j<10;j++) rect(dark,-103,44+j*5,209,3)
  })
  group(183,154,-.16,()=> {
    rect(ink,-149,-94,298,188)
    rect(paper,-144,-89,288,178)
    for(let j=0;j<19;j++) {
      for(const s of [-1,1]) rect(ink,-141+j*15,s*79,10,2)
    }
    for (const s of [-1,1]) circle(dark,146*s,0,17,ink,3)
    shape(mid,'M0 46 C-122 -25 -35 -93 0 -48 C52 -107 111 -25 0 46Z')
    word('2 FOR 1',0,-26,234,54,ink,{font:'black',edges:[[paper,5]]})
    word('DINNER SPECIAL',0,49,184,14,ink,{font:'mono',track:1})
  })
  group(251,261,-.36,()=> {
    for(const s of [-1,1]) {
      poly(ink,3*s,0,119*s,-74,63*s,-52,-24*s,0)
      line(lit,3,7*s,-9,94*s,-59)
      oval(null,-33*s,20,21,28,s*.46,ink,9)
      oval(null,-33*s,20,21,28,s*.46,spot,4)
    }
    circle(paper,0,-5,6,ink,2)
    flare(paper,37,-28,11)
  })
}

function shop(a,p) {
  const {rect,line,poly,group,word,circle} = a
  const {ink,base,spot,lit,paper} = p
  rect(ink,44,51,272,251)
  rect(base,54,109,252,148)
  group(51,93,0,()=>diner(a,p,'sandwich'),.506)
  poly(ink,43,27,319,27,352,101,7,101)
  for(let i=0;i<9;i++) {
    const c=i%2?base:paper
    const x=12+i*37
    poly(c,47+i*30,31,77+i*30,31,x+37,98,x,98)
    circle(c,x+18,98,18,ink,1.4)
  }
  rect(ink,16,239,329,73)
  rect(lit,23,246,314,58)
  word('LUNCH',182,254,212,39,ink,{track:1.1})
  rect(ink,242,188,72,51)
  rect(spot,247,194,61,14)
  for(let i=0;i<5;i++) line(paper,4,251+12*i,215,251+12*i,231)
}

export const treats = {
  cake, soup:coffee, teacup:coffee, candy:diner, turnip:diner, pickle:diner,
  toast:diner, popcorn:diner, waffle:diner, sandwich:diner, coupon, shop,
}
