import {TAU} from './ink.js'
import {witness} from './press.js'

function instruments(a,p,kind) {
  const {ink,dark,mid,base,lit,paper,spot} = p
  const {shape,curve,line,group,oval,rect,poly,circle,grad,flare,between} = a
  if(kind==='tuba') {
    group(181,179,between(-.21,.16),() => {
      const metal=grad(-103,0,99,0,paper,base,lit,paper,mid)
      for(const [color,w] of [[ink,34],[base,27],[lit,17],[paper,4]]) {
        curve(color,w,'M-39 -37 -39 34 C-39 90 46 90 46 41 L46 -16 Q46 -36 86 -34 L120 -36')
        curve(color,w,'M-92 -9 C-121 187 106 188 92 34 L92 -6')
      }
      shape(metal,'M-140 -110 Q-114 -70 -103 10 L-75 13 Q-71 -44 -2 -89Z',ink,3)
      oval(ink,-73,-102,78,36,.18,paper,3)
      oval(dark,-73,-99,67,27,.18,lit,3)
      oval(ink,-80,-91,42,18,.18)
      oval(lit,116,-40,7,21,.07,ink,2.4)
      for(let i=0;i<3;i++) {
        group(-27+i*31,-4,.03,() => {
          rect(ink,-11,-51,22,104)
          rect(paper,-8,-48,16,97)
          rect(base,-4,-46,10,96)
          line(ink,5,0,-68,0,-51)
          line(lit,7,-10,-68,10,-68)
          line(ink,2,-11,-64,10,-64)
          rect(ink,-9,14,18,4)
        })
      }
      flare(paper,-89,-70,13,-.2,2.2)
      flare(paper,105,75,12)
    })
  } else if(kind==='violin') {
    group(172,181,.33,() => {
      for(const s of [-1,1]) group(0,0,0,() => {
        shape(grad(0,0,97,67,lit,base,mid),'M-1 -59 Q75 -73 65 -17 Q43 -6 48 16 C115 45 99 154 -2 144Z',ink,4)
        curve(ink,4,'M29 7 Q49 -7 33 26 Q12 66 35 47')
        circle(ink,31,8,4.2)
        circle(ink,34,45,4.5)
        curve(paper,2,'M75 108 Q98 64 61 42')
      },s,1)
      poly(ink,-11,-164,10,-164,20,24,-19,24)
      for(let i=0;i<4;i++) {
        circle(ink,i%2?15:-16,-156+i*11,8)
        line(paper,1.3,-6+i*4,-155,-9+i*6,103)
      }
      oval(ink,0,-169,14,13)
      line(ink,6,-21,41,21,41)
      poly(ink,-16,91,16,91,6,137,-5,137)
      group(88,-7,.49,() => {
        line(ink,7,0,-161,-6,179)
        line(lit,2,9,-158,2,171)
        line(ink,8,-8,157,3,156)
      })
    })
  } else {
    // Foreshortened keyboard merging into the skyline.
    group(176,158,.21,() => {
      for(let j=0;j<14;j++) {
        const x=(j-7)*14
        const u=(j-7)*35
        const y=81+Math.cos((j-7)*.31)*22
        poly(ink,x,-89,x+16,-89,u+35,y+20,u,y+20)
        poly(paper,x+1,-89,x+13,-89,u+33,y,u+1,y)
        poly(lit,u+1,y,u+33,y,u+33,y+13,u+1,y+13)
        if(j%7===0||j%7===3) continue
        poly(ink,x-5,-91,x+5,-91,u*.58+11,y*.31,u*.58-9,y*.31)
        line(mid,2,x-1,-83,u*.58,y*.25)
      }
    })
    witness(a,178,264,91,ink,spot,true)
    line(spot,1.45,0,280,178,265,370,325)
  }
}

function boots(a,p,kind) {
  const {ink,dark,mid,base,lit,paper,spot} = p
  const {group,rect,line,circle,shape,curve,poly,clip,grad,star} = a
  const sock=kind==='sock'
  const rain=/thunder/i.test(a.item.title)
  const tall=sock||rain
  if(kind==='lost') group(123,86,-.24,()=>{
    line(ink,14,-69,1,-62,-36,0,-36,6,1)
    rect(ink,-101,-7,165,113)
    rect(base,-96,-2,155,104)
    for(const x of [-79,27]) rect(dark,x,-3,12,105)
    rect(paper,-64,12,106,36)
    a.word('LOST',-11,16,82,25,ink,{font:'bold'})
  })
  const cut=tall?'M-53 -113 29 -113 24 26 77 41 Q116 44 113 94 Q113 130 50 131 L-48 120 Q-73 107 -66 75Z':'M-66 -37 4 -16 21 -45 69 16 Q138 29 126 70 L115 89 -62 82 Q-82 19 -66 -37Z'
  for(const [x,y,t] of [[114,156,.26],[207,191,-.34]]) group(x,y,t,() => {
    const fill=rain?'#ffe14b':grad(-62,-72,41,114,paper,lit,base,dark)
    shape(fill,cut,ink,4)
    clip(cut,() => {
      if (sock) {
        for(let j=0;j<5;j++) for(let i=0;i<3;i++) {
          const x=-57+i*38+(j%2)*19,y=-78+j*43
          poly(i%2?spot:mid,x-18,y,x,y-26,x+17,y,x,y+26)
          line(paper,1.4,x-24,y-19,x+18,y+28)
        }
        circle(spot,95,107,51)
        circle(paper,-58,86,38)
      } else if(rain) {
        rect(ink,-77,104,202,18)
        star(mid,-28,-46,26)
        for(let i=0;i<5;i++) rect(lit,-58,72+i*5,166,2)
      } else {
        poly(ink,-64,-27,-4,-12,45,17,26,27,-38,29)
        for(let i=0;i<5;i++) {
          circle(ink,8+i*10,-15+i*9,5)
          line(paper,4,6+i*10,-14+i*9,29+i*8,-24+i*10)
        }
        poly(spot,-45,65,21,7,-2,57,19,45,12,69)
        rect(ink,-79,68,214,20)
        line(paper,2,-59,72,127,78)
      }
      if(tall) {
        rect(ink,-56,-112,90,22)
        rect(paper,-56,-108,90,8)
      }
    })
    curve(paper,2,tall?'M-43 -69 -51 46':'M-54 -20 -58 39')
    if(a.item.genre==='Sports') for(let i=0;i<6;i++) {
      rect(ink,-54+i*31,81,14,14)
      rect(spot,-51+i*31,87,9,5)
    }
  },tall ? .877 : .95)
  if(kind==='lost') {
    for(const [x,y,r] of [[86,282,26],[63,305,19],[137,298,24]]) {
      circle(spot,x,y,r,ink,3)
      circle(null,x,y,r-5,paper,1.5)
      star(ink,x,y,r*.6)
    }
  }
}

function botanical(a,p,kind) {
  const {group,shape,line,curve,oval,circle,poly,grad,between,pick,flare} = a
  const {ink,dark,mid,base,lit,paper,spot} = p
  const eerie=a.item.genre==='Horror'
  if (kind==='tree'||kind==='ramparts') {
    shape(ink,'M93 311 147 280 167 228 142 185 87 141 108 145 89 112 146 153 167 149 132 98 182 129 191 174 249 107 269 89 259 122 225 174 309 152 288 168 202 214 196 265 244 313Z')
    for(let i=0;i<78;i++) {
      const angle=between(0,TAU), r=between(23,118)
      circle(pick([lit,mid,dark,base]),183+r*Math.cos(angle),125+r*.65*Math.sin(angle),between(14,35),ink,1.3)
    }
    for(let j=0;j<18;j++) {
      const x=between(71,279),y=between(83,199)
      circle(spot,x,y,9,ink,2)
      line(ink,2,x,y-6,x+2,y-15)
      circle(paper,x-2,y-3,2)
    }
    if(kind==='ramparts') {
      a.rect(ink,0,219,360,81)
      for(let i=0;i<14;i++) a.rect(ink,i*28,204,18,29)
      for(let j=0;j<4;j++) for(let i=0;i<12;i++) {
        a.rect(dark,i*34-j%2*17,225+j*18,32,15)
      }
      for(const x of [43,104,238,292]) group(x,212,-.16,()=> {
        oval(ink,0,-13,14,9,-.48)
        circle(ink,9,-23,7)
        poly(ink,15,-24,24,-21,14,-19,-5,-8,-24,-7,-9,-17)
        circle(paper,10,-24,1.5)
      })
      for(let i=0;i<5;i++) curve(lit,3,'M180 296 Q'+(i*92)+' 292 '+(i*91)+' 348')
    } else witness(a,99,310,78,ink,spot)
    return
  }
  if(kind==='dandelion') {
    curve(ink,8,'M122 133 Q210 232 141 356')
    curve(lit,2,'M133 157 Q210 232 145 354')
    for(let i=0;i<82;i++) {
      const t=TAU*i/82,r=between(63,115)
      const x=125+Math.cos(t)*r, y=137+Math.sin(t)*r
      const loose=i<12 || i>73
      const dx=loose?between(42,149):0,dy=loose?between(-81,30):0
      group(x+dx,y+dy,t,()=> {
        line(lit,1.4,loose?-30:-r,0,0,0)
        for(let j=-2;j<=2;j++) line(paper,1.4,0,0,11-Math.abs(j)*3,j*5)
      })
    }
    circle(spot,125,137,22,ink,4)
    witness(a,243,320,90,ink,paper,true)
    return
  }
  const count=a.item.id%3===1?3:1
  for(let i=0;i<count;i++) {
    const x=count>1?[64,285,177][i]:between(135,205)
    const y=count>1?[193,141,109][i]:between(125,173)
    const r=count>1?[.61,.55,.82][i]:1.02
    curve(ink,9,'M'+x+' '+y+' Q'+(x+14)+' 222 149 353')
    curve(lit,2,'M'+x+' '+y+' Q'+(x+10)+' 222 146 353')
    group(x,y,between(-.36,.31),() => {
      for(const s of [-1,1]) group(0,0,0,() => {
        shape(mid,'M0 152 Q30 76 112 85 Q89 154 0 152Z',ink,3)
        curve(lit,2,'M14 141 Q51 112 85 99')
      },s,1)
      const petals=8+a.item.id%10
      for(let k=0;k<petals;k++) group(0,0,k*TAU/petals,() => {
        shape(grad(0,-103,0,0,k%2?lit:paper,spot,mid),'M-12 0 Q-59 -114 0 -105 Q63 -99 13 4Z',ink,2.3)
        line(paper,1.2,1,-71,0,-34)
      })
      circle(ink,0,0,41)
      if(eerie) {
        oval(paper,0,-1,32,18)
        circle(spot,0,0,18)
        circle(ink,0,0,11)
        circle(paper,9,-7,4)
      } else if (/button/i.test(a.item.title)) {
        circle(spot,0,0,36)
        circle(null,0,0,29,paper,2)
        for (const x of [-11,11]) for (const y of [-11,11]) circle(ink,x,y,5)
        line(paper,3,-11,-11,11,11)
        line(paper,3,11,-11,-11,11)
      } else if (/rose|lilacs/i.test(a.item.title)) {
        circle(lit,0,0,39)
        for (let j=0;j<6;j++) group(0,0,TAU*j/6,() => {
          shape(mid,'M0 0 Q-36 -34 -4 -38 L16 -22Z',ink,1.5)
        })
        circle(spot,0,0,14,ink,1.7)
        flare(paper,4,-9,7)
      } else for(let j=0;j<120;j++) {
        const t=j*2.4,r=Math.sqrt(j)*3.34
        circle(j%5?lit:spot,Math.cos(t)*r,Math.sin(t)*r,2.35)
      }
    },r)
  }
}

function weather(a,p,kind) {
  const {ink,mid,lit,paper,spot} = p
  const {group,line,poly,curve,circle,oval,star,flare,between} = a
  if(kind==='kite') {
    curve(ink,2.1,'M175 179 Q247 312 63 320')
    curve(spot,4,'M136 157 Q166 300 301 227 Q344 199 376 242')
    group(164,135,-.41,() => {
      poly(ink,0,-119,131,-26,0,130,-131,-26)
      poly(spot,0,-114,125,-26,0,-26)
      poly(lit,0,-23,125,-23,0,124)
      poly(paper,0,-113,-125,-26,0,-26)
      poly(mid,0,-23,-125,-23,0,124)
      line(ink,3,0,-117,0,123)
      star(ink,0,-26,32)
      star(paper,0,-26,23)
    })
    witness(a,91,313,66,ink,paper)
  } else {
    for(let i=0;i<35;i++) {
      const x=between(66,284),y=between(148,307)
      line(lit,1.3,x,y,x-10,y+20)
    }
    for(const [x,y,r] of [[78,151,47],[132,116,64],[194,89,69],[250,124,59],[279,155,46]]) {
      circle(paper,x,y,r,ink,4)
    }
    oval(paper,184,144,127,56)
    oval(lit,186,169,96,32)
    poly(ink,177,138,249,138,212,209,257,209,137,327,166,234,124,234)
    poly(spot,181,142,242,142,203,214,246,214,147,310,173,230,131,230)
    flare(paper,198,210,13)
  }
}

function fair(a,p,kind) {
  const {ink,dark,mid,base,lit,paper,spot} = p
  const {circle,line,group,rect,oval,shape,word,grad,star,flare} = a
  if(kind==='maze') {
    group(179,165,-.14,() => {
      rect(ink,-139,-132,278,269)
      for(let i=0;i<6;i++) {
        const d=129-i*21
        line(i%2?base:lit,12,-d,-d,d,-d,d,d,-d,d,-d,-d+29)
        if(i>0)line(i%2?base:lit,12,-d,-d,-d-21,-d)
      }
      rect(ink,55,22,15,110)
      rect(ink,-45,-37,165,13)
      circle(spot,0,0,27,paper,2)
      star(ink,0,0,18)
    })
  } else if (kind==='ferris') {
    circle(null,178,158,126,ink,6)
    circle(null,178,158,97,lit,5)
    for(let i=0;i<14;i++) {
      const x=178+126*Math.cos(i*TAU/14),y=158+126*Math.sin(i*TAU/14)
      line(ink,3,178,158,x,y)
      line(ink,2,x-14,y+18,x,y,x+14,y+18)
      rect(ink,x-17,y+15,34,24)
      rect(i%2 ? spot:paper,x-14,y+18,28,16)
      circle(lit,x,y,5)
    }
    line(ink,15,103,332,178,158,250,330)
    line(paper,3,103,332,178,158,250,330)
    circle(spot,178,158,38,ink,5)
    star(paper,178,158,30)
  } else if(kind==='chair') {
    group(173,169,-.13,() => {
      for(const x of [-80,50]) {
        line(ink,13,x,49,x-8,158)
        line(ink,11,x+30,-2,x+42,124)
        line(lit,3,x-2,49,x-11,158)
        line(mid,2,x+32,-2,x+45,124)
      }
      shape(mid,'M-57 -92 Q-11 -138 69 -104 L96 19 -40 21Z',ink,5)
      shape(grad(0,-90,1,18,lit,mid),'M-46 -87 Q-11 -121 59 -96 L70 -6 -29 -1Z')
      for(let i=0;i<3;i++) for(let j=0;j<3;j++) circle(ink,-19+i*29+j*2,-76+j*26,3)
      shape(dark,'M-103 53 -57 3 94 -4 62 62 57 81 -101 77Z',ink,4)
      shape(lit,'M-100 49 -52 1 94 1 57 54Z',ink,3)
    })
  } else if(kind==='wreck') {
    for(const [x,y,s] of [[254,123,.74],[111,212,1]]) {
      line(ink,12,190,-15,x,y)
      line(lit,3,189,-16,x,y)
      circle(ink,x,y,94*s)
      circle(a.radial(x-25,y-35,116*s,lit,mid,dark,ink),x,y,89*s)
      flare(paper,x-46*s,y-54*s,14)
    }
  } else if(kind==='crayon') {
    for (let i=0;i<3;i++) group(96+i*83,191+(i-1)**2*7,(i-1)*.39,() => {
      const col=[mid,spot,lit][i]
      shape(col,'M-32 113 -32 -85 -11 -142 11 -142 32 -85 32 113Z',ink,4)
      for(const y of [-81,-70,81,92]) rect(ink,-31,y,62,6)
      if (/pencil/i.test(a.item.title)) {
        a.poly(paper,-30,-89,-10,-141,10,-141,31,-89)
        a.poly(ink,-16,-126,-8,-147,8,-147,16,-126)
        rect(mid,9,-80,9,160)
        rect(spot,-31,98,62,14)
        group(-6,19,-Math.PI*.5,()=>word('NO. 2',0,-8,53,16,ink))
      } else {
        oval(ink,0,3,22,53)
        group(0,4,-Math.PI*.5,()=>word('COLOR',0,-11,84,22,paper))
      }
      line(paper,2,-24,-91,-9,-131)
    })
  } else if(kind==='bullet') {
    group(179,174,-.32,() => {
      for(let j=0;j<16;j++) rect(j%2?lit:spot,-210,-57+j*8,132+j*7,.8)
      shape(grad(0,-55,0,57,lit,paper,base,mid,ink),'M-116 -55 39 -55 Q131 -46 165 0 Q130 43 32 55 L-116 55Z',ink,4)
      rect(ink,-107,-58,13,116)
      rect(ink,33,-55,4,110)
      oval(dark,-115,0,23,56,0,paper,2)
      oval(ink,-115,0,12,34)
      line(paper,2,-82,-18,124,-18)
      flare(paper,129,-20,17)
    })
  } else {
    for(let j=0;j<8;j++) {
      group(180,172,j*TAU/8,() => {
        line(ink,16,-24,-145,21,-108)
        line(lit,9,-24,-145,21,-108)
        circle(spot,26,-109,17,ink,3)
      })
    }
    circle(ink,180,171,92)
    circle(a.radial(143,126,130,paper,lit,mid,ink),180,171,85)
    flare(paper,145,116,19)
  }
}

export const curios = {
  keyboard:instruments, violin:instruments, tuba:instruments,
  boots, lost:boots, sock:boots, tree:botanical, ramparts:botanical, flower:botanical,
  dandelion:botanical, cloud:weather, kite:weather,
  bullet:fair, pinball:fair, chair:fair, maze:fair, ferris:fair, crayon:fair, wreck:fair,
}
