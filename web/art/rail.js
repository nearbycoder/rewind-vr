import {TAU} from './ink.js'

function train(a,p) {
  const flip = a.item.genre==='Action'
  a.group(flip?360:0,0,0,()=>engine(a,p,flip),flip?-1:1,1)
}

function engine(a,p,flip) {
  const {ink,dark,mid,base,lit,spot,paper} = p
  const {group,rect,line,poly,oval,circle,glow,between,flare,word} = a
  const salt = /salt/i.test(a.item.title)
  poly(ink,17,244,245,274,394,359,250,361)
  line(paper,3,17,244,307,353)
  line(spot,3,28,244,388,328)
  for(let i=0;i<8;i++) {
    const x=i**2*5
    line(base,3,12+x*.76,244+x*.34,43+x,244+x*.21)
  }
  // Smoke plume crosses the upper sky and curls back into the composition.
  for(let j=0;j<27;j++) {
    const x=237-j*9
    const y=99-Math.sin(Math.min(1.35,j*.16))*39+Math.cos(j*.54)*12
    const r=between(13,26)+j*.4
    circle(paper,x,y,r)
    circle(j%3?lit:base,x+6,y+8,r)
    circle(mid+'73',x+3,y+11,r*.7)
  }
  group(186,198,-.093,() => {
    for (let i=0;i<4;i++) group(-158+i*42,3+i*9,0,() => {
      rect(ink,-17,-57,66,78)
      rect(dark,-12,-51,56,47)
      for (let j=0;j<3;j++) rect(spot,-8+j*17,-45,12,28)
      line(lit,2,-14,-55,46,-55)
      for(let j=0;j<2;j++) circle(ink,-4+j*38,24,12)
    },.67+i*.12)
    if(salt) {
      line(ink,3,-124,8,-124,-107)
      a.shape(paper,'M-124 -103 Q-163 -78 -161 -44 L-124 -36Z',ink,2)
    }
    rect(ink,-87,-85,82,115)
    rect(mid,-79,-79,66,99)
    rect(ink,-95,-91,99,12)
    rect(lit,-79,-74,54,36)
    rect(ink,-56,-78,5,44)
    for(const x of [-48,-5,44]) {
      circle(ink,x,57,32)
      circle(null,x,57,26,base,4)
      for(let i=0;i<7;i++) group(x,57,TAU*i/7,() => line(spot,2,0,0,0,22))
      circle(ink,x,57,7,lit,2)
    }
    line(base,4,-55,57,52,58)
    rect(ink,-22,-43,112,87)
    oval(dark,-24,1,24,43)
    rect(dark,-23,-42,108,83)
    for(let i=0;i<4;i++) oval(null,-16+i*19,0,14,43,0,ink,3)
    poly(ink,22,-49,19,-83,9,-91,9,-105,63,-105,63,-91,55,-83,54,-40)
    line(lit,2,12,-99,59,-99)
    rect(spot,13,-92,48,5)
    circle(ink,76,6,57,ink,3)
    circle(dark,76,6,49,base,4)
    circle(ink,76,6,43,lit,1.4)
    for(let i=0;i<19;i++) {
      const t=i*TAU/19
      circle(mid,76+37*Math.cos(t),6+37*Math.sin(t),2.6)
    }
    rect(ink,61,-64,30,22)
    circle(paper,76,-57,10,spot,3)
    glow(76,-57,39,spot)
    flare(paper,76,-57,20,0,2.2)
    group(76,-7,0,()=>word(salt?'18':'64',0,0,42,25,spot,{font:'serif'}),flip?-1:1,1)
    if(flip) {
      circle(paper,-49,-12,16)
      for(let i=0;i<3;i++) group(-49,-12,i*TAU/6,()=>rect(mid,-3,-13,6,26))
    }
    poly(ink,15,49,127,47,155,105,35,92)
    for(let i=0;i<7;i++) line(base,6,28+i*15,54,47+i*15,87+i*2)
    line(lit,2,15,50,129,48)
    line(paper,2,-83,30,18,44)
  })
}

function rails(a,p,x,y,angle) {
  const {group,poly,line} = a
  group(x,y,angle,() => {
    poly(p.ink,-2,0,2,0,131,210,-131,210)
    for(let i=0;i<12;i++) {
      const v=i*i*1.7
      line(p.mid,1+v*.053,-v*.58,v,v*.58,v)
    }
    for(const s of [-1,1]) {
      poly(p.lit,0,0,s*90,213,s*109,213)
      line(p.paper,1.8,0,0,s*108,213)
    }
  })
}

function signalbox(a,p) {
  const {ink,dark,base,lit,paper,spot} = p
  const {group,shape,rect,line,curve,circle,oval,radial,glow,flare,word} = a
  rails(a,p,37,239,-.44)
  rails(a,p,312,238,.36)
  for (const [x,y,s] of [[58,177,.47],[295,158,.61],[171,141,1.13]]) {
    group(x,y,-.09,() => {
      rect(ink,-10,68,25,124)
      rect(lit,-6,101,4,97)
      for(let j=0;j<7;j++) line(ink,3,-24,99+j*13,24,99+j*13)
      const shell='M-43 -69 Q-44 -113 0 -114 Q43 -113 43 -69 L43 72 Q43 111 0 113 Q-42 112 -43 71Z'
      shape(dark,shell,ink,9)
      shape(null,shell,lit,2)
      for(let i=0;i<3;i++) {
        const y=i*67-68
        const color=i===0?base:i===1?'#eaab4a':'#3a9e8c'
        const on=i===(s>1?0:s<.5?2:1)
        group(0,y,0,() => {
          oval(ink,0,-5,38,35)
          curve(lit,1.6,'M-37 -8 Q-25 -61 26 -34')
          circle(on?radial(-6,-8,32,paper,color,dark):dark,0,2,26,ink,3)
          circle(null,0,2,23,color,1.5)
          for(let j=-2;j<=2;j++) line(ink+'59',1,-18,j*6+2,18,j*6+2)
          if(on) {
            glow(0,0,64,color+'eb')
            flare(paper,-8,-6,18,0,2.75)
          }
        })
      }
      if(s>1) {
        rect(ink,-40,107,80,44)
        rect(paper,-36,111,72,36)
        word('13',0,116,50,25,ink,{font:'bold'})
        for (const side of [-1,1]) circle(ink,31*side,129,2)
      }
    },s)
  }
  for(let j=0;j<5;j++) line(spot,1,18+j*14,149-j*12,52+j*14,131-j*12)
}

function trolley(a,p) {
  const {ink,dark,base,mid,lit,paper,spot} = p
  const {group,shape,circle,curve,oval,line,poly,word,glow,grad,between,flare} = a
  rails(a,p,236,186,.42)
  line(ink,4,-5,21,151,13,365,47)
  line(lit,1.4,-5,18,151,10,365,44)
  group(177,185,-.21,() => {
    // A tilted cab, with the trolley pole still just touching the wire.
    for(let i=0;i<26;i++) {
      const x=between(59,137), y=between(-92,96)
      line(paper,between(.6,2.5),x,y,x+between(38,114),y-22)
    }
    line(ink,9,-32,-100,69,-159)
    line(paper,2,-32,-104,69,-162)
    circle(ink,71,-159,9)
    flare(paper,71,-159,17,0,2)
    poly(ink,-81,58,144,4,131,63,10,128,-92,126)
    for(const x of [-79,27,102]) oval(ink,x,92-x*.27,19,32)
    shape(mid,'M46 -91 132 -56 143 43 38 94Z',ink,5)
    poly(lit,47,-77,127,-47,133,3,45,13)
    for(let j=0;j<6;j++) {
      const x=46+18*j-1.2*j*j
      line(ink,4,x,-81+7*j,x+5,87-j*8)
      if(j<4) {
        circle(dark,x+10,-19,5)
        line(dark,8,x+10,-12,x+12,4)
      }
    }
    line(paper,3,53,30,136,10)
    shape(base,'M-124 -86 Q-28 -129 46 -92 L57 87 Q-31 122 -115 91Z',ink,5)
    shape(ink,'M-139 -82 Q-49 -145 72 -104 L147 -62 127 -47 47 -79 -132 -69Z')
    curve(paper,3,'M-130 -83 Q-43 -126 50 -101 L129 -63')
    word('3000',-34,-103,87,20,paper,{font:'mono',slant:.13})
    poly(ink,-112,-61,36,-69,43,15,-109,22)
    poly(grad(-74,-65,-20,16,lit,base,dark),-105,-54,29,-63,34,10,-103,15)
    poly(paper+'c5',-96,-54,-62,-56,-103,1)
    poly(lit,-54,-57,-41,-59,-91,11,-101,11)
    circle(ink,-16,-31,17)
    shape(ink,'M-47 14 Q-45 -17 -18 -17 Q6 -21 19 11Z')
    line(ink,7,-46,-59,-42,10)
    line(ink,3,-18,-4,24,-4)
    poly(paper,-112,35,46,25,48,58,-111,68)
    line(ink,10,-121,93,-44,96,58,83)
    for(const x of [-89,21]) {
      circle(ink,x,49,19)
      circle(paper,x,49,13)
      glow(x,49,39,spot)
      flare(paper,x,49,17,0,2)
    }
    a.star(ink,-33,48,22)
    a.star(spot,-33,48,13)
    for(let i=0;i<24;i++) {
      const x=between(-107,73),y=between(105,117)
      poly(spot,x,y,x+4,y-2,x+between(6,59),y+between(4,43))
    }
  })
}

function boxcar(a,p) {
  const {ink,dark,mid,base,lit,paper,spot} = p
  const {group,rect,poly,line,circle,shape,word,glow,flare,between} = a
  circle(lit,243,88,72)
  group(177,190,-.12,() => {
    for(const x of [-104,-63,69,110]) {
      circle(ink,x,87,29)
      circle(dark,x,87,21,base,2)
      circle(ink,x,87,9)
    }
    line(ink,12,-230,118,230,118)
    line(lit,1.7,-230,113,230,113)
    rect(ink,-152,-121,306,198)
    for (let j=0;j<19;j++) {
      rect(j%2?mid:dark,-148+j*15.7,-112,14.5,176)
      for(const y of [-105,52]) circle(lit,-141+j*15.7,y,1.8)
    }
    rect(ink,-163,-130,326,14)
    rect(lit,-158,-128,317,3)
    rect(ink,-142,-103,62,47)
    word('10',-111,-99,45,34,paper,{font:'serif'})
    for(let i=0;i<5;i++) rect(ink,-139,-44+i*8,43,3)
    rect(ink,-68,-112,141,177)
    rect(base,-62,-105,129,165)
    rect(dark,-58,-102,117,160)
    glow(0,-19,87,base)
    group(0,-11,.11,() => {
      const coffin='M-22 -68 21 -68 41 -34 20 74 -22 74 -40 -34Z'
      shape(ink,coffin,lit,2)
      poly(mid,-17,-57,17,-57,32,-32,16,62,-17,62,-33,-32)
      rect(ink,-3,-43,6,49)
      rect(ink,-18,-29,36,6)
      line(paper,2,-22,-68,-40,-34,-22,72)
      flare(paper,21,-68,10)
    })
    for(const s of [-1,1]) {
      for(let j=0;j<3;j++) {
        const x=s*(47+j*8),y=between(19,61)
        line(ink,6,x,65,x-4*s,y,x-10*s,y-12)
      }
      rect(ink,59*s-11,52,23,11)
    }
    rect(ink,84,-90,57,127)
    for(let j=0;j<8;j++) line(base,3,93,-80+j*14,132,-80+j*14)
    for(let i=0;i<11;i++) {
      const x=between(66,169),y=between(-175,-112)
      a.curve(ink,2,'M'+x+' '+y+' Q'+(x+7)+' '+(y-3)+' '+(x+10)+' '+(y+5)+' Q'+(x+16)+' '+(y-3)+' '+(x+22)+' '+y)
    }
    circle(spot,131,57,4)
  })
}

function platform(a,p) {
  const {ink,dark,mid,base,lit,paper,spot} = p
  const {rect,poly,group,line,circle,word,oval,flare} = a
  poly(ink,0,278,260,221,360,225,360,400,0,400)
  poly(mid,-30,328,253,225,-6,244)
  line(paper,2,26,326,262,225)
  for(let j=0;j<9;j++) {
    const f=.77**j,x=-95+350*(1-f)
    group(x,225,0,() => {
      poly(ink,0,-238,91,-183,91,6,0,18)
      poly(dark,0,-221,89,-172,89,-14,0,-4)
      poly(lit,8,-179,83,-147,83,-73,8,-91)
      const h = j%3===2 ? 16 : 0
      circle(ink,49,-134+h,12)
      oval(ink,48,-95+h*.5,22,31-h*.5)
      if(j%2) line(ink,7,55,-103,65,-135,63,-150)
      if(j%3===0) oval(ink,48,-139,23,5)
      line(paper,3,0,-76,89,-58)
      line(spot,10,0,-51,89,-40)
      line(base,1,5,-224,5,-10)
    },f)
  }
  rect(ink,0,0,360,12)
  poly(ink,153,-7,362,-7,362,58,282,38)
  rect(ink,316,14,14,319)
  rect(lit,316,30,2,283)
  rect(ink,269,9,5,78)
  circle(ink,272,98,54)
  circle(null,272,98,49,paper,2.8)
  word('0',272,65,47,61,paper,{font:'serif'})
  flare(paper,244,57,10)
  circle(ink,201,151,15)
  a.shape(ink,'M189 157 182 170 156 149 154 124 145 127 148 159 177 194 174 225 169 249 181 249 178 311 171 322 191 322 202 248 214 321 232 321 224 313 218 245 224 244 223 194 229 218 230 240 239 237 240 215 231 173 211 162 209 154Z')
  line(lit,2,211,162,231,173,240,215,239,237,231,239)
  oval(ink,201,139,23,8)
  circle(ink,150,122,7)
  line(lit,1.6,143,125,147,159,174,192)
  for(let j=0;j<16;j++) rect(dark,254+j*3,221+j*7,72,2)
}

function easel(a,p) {
  const {ink,dark,mid,base,lit,paper,spot} = p
  const {group,line,rect,poly,circle,curve,between} = a
  rect(ink,0,147,360,86)
  for(let i=0;i<14;i++) {
    rect(i%3?lit:spot,i*28,153,22,46)
    circle(ink,i*28+10,177,6)
    rect(ink,i*28+4,184,14,18)
    line(base,1,i*28-47,188,i*28+23,188)
  }
  rect(spot,0,210,360,3)
  group(148,152,-.07,() => {
    line(ink,14,-97,216,-7,-133,102,212)
    line(lit,2,-101,216,-11,-132,98,212)
    rect(ink,-119,-112,239,213)
    rect(paper,-113,-106,227,197)
    circle(spot,25,-36,52)
    for(let j=0;j<32;j++) {
      const x=between(-93,20),y=between(-78,50)
      line(j%2?mid:base,between(1,6),x,y,x+between(46,83),y-12)
    }
    poly(ink,-92,12,78,-32,92,57,-95,63)
    for(let j=0;j<4;j++) {
      const x=-80+j*42,y=16-j*8
      rect(lit,x,y,30,37)
      circle(ink,x+15,y+13,7)
      rect(dark,x+9,y+21,12,18)
    }
    line(spot,4,-96,61,71,47)
    line(dark,9,-134,99,134,99)
  })
  a.shape(ink,'M210 353 217 266 Q212 232 258 212 L273 164 323 192 330 223 366 253 369 361Z')
  circle(ink,292,167,43)
  a.oval(ink,293,142,75,12,-.15)
  poly(ink,247,146,256,102,299,97,322,134)
  curve(lit,2.4,'M220 320 226 257 Q231 232 264 222 M243 144 322 132')
  line(ink,13,254,251,225,237,178,186)
  circle(ink,178,186,12)
  line(dark,6,149,152,202,212)
  line(paper,1.6,152,152,205,212)
  poly(spot,148,158,135,136,155,152)
}

export const rail = {train, platform, easel, signalbox, trolley, boxcar}
