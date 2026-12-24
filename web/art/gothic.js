import {TAU,dots} from './ink.js'
import {witness} from './press.js'

function bite(a,p,kind) {
  const {ink,dark,mid,base,lit,spot,paper} = p
  const {group,shape,poly,circle,oval,curve,rect,line,word,grad,glow,between} = a
  const dryer=/press/i.test(a.item.title)
  const denture=kind==='dentures'
  if(dryer) group(182,179,-.086,() => {
    rect(ink,-142,-147,284,312)
    rect(mid,-136,-141,272,291)
    rect(ink,-129,-134,258,42)
    for(let i=0;i<3;i++) {
      circle(i===2?spot:lit,109-i*34,-113,12)
      line(ink,3,112-i*34,-123,108-i*34,-111)
    }
    rect(base,-119,-125,95,23)
    word('HOT WASH',-72,-121,85,14,paper,{font:'condensed',track:.55})
    circle(ink,0,30,117,lit,4)
    circle(dark,0,30,108,base,7)
    circle(ink,0,30,94)
    glow(0,16,82,spot)
    for(let i=0;i<16;i++) {
      const x=between(-126,126), y=between(-114,124)
      circle(null,x,y,between(3,13),lit+'86',1.3)
    }
  })
  group(180,dryer?207:169,dryer?-.11:a.between(-.21,.15),() => {
    if(!dryer) {
      for (const s of [-1,1]) group(58*s,-86,-.15*s,() => {
        if(denture) {
          oval(paper,0,-3,33,40,0,ink,3)
          oval(ink,-3,-6,12,22)
          circle(paper,2,-14,4)
        } else {
          shape(ink,'M-43 -19 Q-11 4 34 -9 Q-6 23 -43 -19Z')
          oval(spot,-7,-1,7,8)
          circle(ink,-7,-1,3)
        }
      },s,1)
    }
    shape(ink,'M-133 -44 Q-71 -86 -1 -69 Q60 -89 132 -49 L99 48 Q47 133 -45 98 Q-114 72 -133 -44Z',ink,5)
    shape(dark,'M-93 9 Q0 31 103 -1 Q79 85 -11 92 Q-75 68 -93 9Z')
    shape(spot,'M-59 63 Q-8 18 68 65 Q3 102 -59 63Z')
    curve(ink,1.9,'M-9 58 7 65')
    for(let i=0;i<12;i++) {
      const x=-107+i*18
      const y=85-x*x*.0042
      const h=between(15,29)
      poly(paper,x,y,x+5,y-h,x+16,y-h+3,x+21,y+1)
      line(lit,2.3,x+6,y-h+8,x+5,y-3)
    }
    shape(mid,'M-129 -25 Q-55 127 60 69 Q108 46 130 -42 Q118 88 31 112 Q-106 127 -129 -25Z',ink,3)
    for(let i=0;i<10;i++) {
      const x=-110+i*22
      const y=-39-x*x*.0012
      const h=!denture && (i===1 || i===8) ? 99:between(19,37)
      if(h>44) {
        group(x,y,0,() => shape(grad(0,0,22,61,paper,lit),'M-4 -7 Q0 66 16 99 L31 -6Z',ink,2.8))
      } else {
        group(x,y,0,() => {
          shape(paper,'M-3 -9 -1 20 Q8 32 21 21 L24 -9Z',ink,2.3)
          line(lit,2,-1,1,2,18)
        })
      }
    }
    shape(base,'M-136 -42 Q-67 -94 -1 -75 Q54 -97 132 -53 L112 -34 Q65 -37 0 -29 Q-67 -33 -113 -40Z',ink,4)
    curve(lit,3,'M-104 -51 Q-54 -70 -19 -61 M15 -59 61 -64 M-47 94 Q-5 106 23 98')
    if(!denture) {
      shape(spot,'M-71 50 Q-58 74 -66 93 Q-74 99 -78 91 Q-81 82 -71 50Z')
      circle(spot,84,102,4.2)
    }
  },dryer ? .75 : 1.05)
}

function horrorFace(a,p,kind) {
  const {group,shape,curve,poly,line,oval,circle,grad,clip,glow,between,rect} = a
  const {ink,dark,mid,lit,spot,paper,base} = p
  const theatrical=kind==='mask', skeletal=kind==='skull', bandages=kind==='mummy'
  const cloak=kind==='phantom'||kind==='ghost'
  if(cloak) {
    const fill=kind==='ghost'?lit:ink
    shape(fill,'M-14 348 Q-2 289 57 254 Q31 94 176 20 Q314 48 309 229 Q357 274 375 365Z',ink,4)
    shape(kind==='ghost'?base:dark,'M61 222 82 136 Q121 57 180 43 L129 102 91 252 30 303Z')
    shape(mid,'M224 63 Q304 119 300 219 L258 187 272 134Z')
    curve(lit,1.6,'M71 153 Q89 92 166 41 M272 92 298 140 305 241 345 294')
  }
  group(179,163,between(-.14,.14),() => {
    const mask = skeletal ? 'M-97 -15 Q-121 -98 -36 -114 Q62 -143 96 -65 L98 -8 78 27 75 52 55 57 54 99 22 119 -32 113 -56 93 -60 51 -83 40 -92 14Z':'M-93 -74 Q-74 -119 -12 -119 Q59 -117 96 -87 L88 10 Q68 97 13 113 Q-46 114 -84 26Z'
    const color=cloak?ink:grad(-42,-91,74,99,paper,lit,mid)
    shape(color,mask,ink,4)
    clip(mask,() => {
      if(!cloak) {
        shape(base,'M-88 -93 -67 -79 -70 -39 -52 -57 -56 8 -19 24 -47 27 -23 67 21 88 -20 118 -88 114Z')
        shape(dark,'M-103 -101 -78 -56 -76 4 -33 30 -64 24 -31 87 -19 117 -93 87Z')
        poly(lit,4,-30,18,15,2,32,-12,19)
        dots(a,dark+'77',-94,-106,198,67,4.1,1.4)
      } else {
        shape(dark,'M-96 -63 -58 -49 0 -93 -27 -35 -66 0 -28 54 -67 43 -56 86 -98 72Z')
        shape(dark,'M15 -87 74 -61 86 -17 78 -28 38 -17 72 -48Z')
      }
      if (bandages) {
        for(let i=0;i<12;i++) group(0,17*i-94,between(-.2,.2),() => {
          rect(paper,-155,0,310,26)
          line(mid,2,-133,2,137,1)
        })
      }
      if(theatrical) {
        shape(dark,'M7 -135 7 111 101 85 111 -104Z')
        for(let i=0;i<12;i++) circle(spot,between(18,69),between(-106,-56),between(1.7,4.3))
      }
      for (const d of [-1,1]) group(44*d,-13,-.2*d,() => {
        if (skeletal) oval(ink,0,0,29,34,-.17)
        else shape(ink,'M-34 -6 Q-6 -27 37 -11 Q11 24 -23 10Z',cloak?mid:dark,2)
        if(!theatrical) {
          glow(0,0,28,spot+'68')
          oval(spot,0,0,cloak?13:4,cloak?4:7)
          circle(paper,0,0,2.6)
        }
        if(!cloak) curve(dark,2,'M-34 -22 Q0 -46 35 -28')
      },d,1)
      if(skeletal) {
        shape(ink,'M0 0 Q-35 45 -8 34 L0 29 9 35 Q29 35 0 0Z')
        rect(ink,-50,51,100,30)
        for(let j=0;j<8;j++) rect(j%3?paper:lit,-46+j*12,53,10,26)
        line(ink,2,-53,64,48,67)
      } else if (theatrical) {
        curve(ink,6,'M-42 46 Q-23 76 1 60')
        curve(lit,6,'M2 60 Q27 36 46 58')
        shape(spot,'M47 4 Q31 33 49 31 Q60 29 47 4Z')
        line(ink,3,4,-114,0,-63,15,-40,3,4,12,24,-1,57,-5,117)
      } else if(bandages) {
        line(ink,6,-32,55,29,45)
      } else {
        curve(mid,2,'M-20 38 Q7 52 25 34 M25 22 36 33 46 26')
      }
    })
    if (bandages) {
      shape(paper,'M61 -26 Q108 -39 147 -111 Q182 -151 201 -127 L197 -84 Q136 -5 69 3Z',ink,3)
    }
  },cloak ? .84 : 1.11)
  if(cloak) {
    glow(182,262,76,spot+'92')
    witness(a,182,327,97,ink,paper,true)
  } else if(skeletal) {
    for(let i=0;i<10;i++) {
      const x=between(78,264)
      line(ink,between(1,3),x,257,x,between(268,320))
    }
  }
}

function flame(a,p) {
  const {ink,dark,base,lit,spot,paper} = p
  const {group,glow,oval,shape,rect,line,circle,grad,between} = a
  group(172,190,a.between(-.17,.13),() => {
    oval(ink,0,101,131,29)
    oval(dark,0,94,112,21,0,lit,3)
    rect(grad(-45,0,57,30,paper,lit,base,dark),-50,-42,104,140)
    oval(paper,0,-43,52,14)
    shape(lit,'M-47 -44 Q-25 -39 -26 8 Q-17 24 -13 1 L-13 -27 Q3 -44 14 -22 Q15 32 22 23 L24 -34Z')
    line(ink,4,-3,-66,-1,-41)
    glow(0,-91,115,spot+'c8')
    shape(spot,'M-2 -51 C-56 -63 4 -101 -17 -155 Q36 -115 22 -73 Q18 -49 -2 -51Z')
    shape(paper,'M0 -52 Q-21 -66 1 -99 Q24 -62 0 -52Z')
    for(let i=0;i<17;i++) circle(paper,between(-83,88),between(-158,-35),between(.4,1.5))
  })
}

function terror(a,p,kind) {
  const {group,shape,line,poly,circle,rect,grad,curve,glow,between} = a
  const {ink,dark,mid,base,lit,spot} = p
  if(kind==='coffin') {
    group(180,175,-.23,() => {
      shape(dark,'M-41 -132 37 -132 89 -75 43 137 -40 137 -91 -75Z',ink,6)
      shape(ink,'M-37 -121 33 -121 76 -73 38 124 -35 124 -77 -73Z',lit,2)
      glow(0,-42,77,spot)
      rect(ink,-9,-91,18,124)
      rect(ink,-41,-65,82,18)
      for(let j=0;j<9;j++) line(mid,1,-43+j*10,-74,-31+j*7,109)
    })
  } else if(kind==='hook') {
    for (let i=0;i<3;i++) group(62+i*117,i===1?141:89,between(-.21,.17),() => {
      line(ink,5,0,-212,0,0)
      circle(null,0,0,11,ink,5)
      const hook='M0 11 0 68 C0 153 -101 123 -73 44 L-54 77 -65 70 Q-49 118 -15 80 L-6 15Z'
      shape(ink,hook,lit,2)
      circle(spot,-69,99,5)
    },i===1?1.26:.83)
  } else {
    group(176,199,-.19,() => {
      const hand='M-74 169 -67 86 -99 23 -144 -22 -136 -50 -118 -43 -87 -8 -75 -16 -103 -95 -92 -118 -77 -111 -42 -38 -49 -142 -34 -159 -16 -143 -6 -38 7 -128 29 -147 38 -121 27 -26 56 -91 76 -97 85 -74 55 44 18 89 22 163Z'
      shape(grad(-50,-80,37,92,mid,dark,ink),hand,ink,5)
      for(const [x,y,r] of [[-138,-44,-.69],[-92,-112,-.35],[-33,-149,-.07],[22,-138,.05],[72,-88,.24]]) {
        group(x,y,r,() => {
          poly(spot,-7,4,1,-25,11,6,4,22)
          line(lit,1.7,4,33,6,49)
        })
      }
      curve(base,3,'M-64 -12 Q-29 -5 6 -18 L44 -9 M-63 7 -43 38 -29 84 M-47 24 Q5 9 34 21 M11 39 0 72 -1 139')
      curve(lit,2,'M-65 158 -58 87 -91 21 M-35 -105 -26 -61 M49 15 66 -42')
    })
  }
}

function eye(a,p) {
  const {ink,dark,mid,base,lit,paper,spot} = p
  const {group,shape,clip,circle,line,poly,radial,flare,between,curve} = a
  group(180,163,-.09,() => {
    const eye='M-169 4 Q0 -168 170 -8 Q5 153 -169 4Z'
    shape(paper,eye,ink,9)
    clip(eye,() => {
      circle(radial(0,0,78,spot,base,ink),0,0,78)
      for(let j=0;j<126;j++) {
        const t=j*TAU/126
        const r=between(28,53),s=between(51,77)
        line(j%3?mid:lit,between(.7,2.2),r*Math.cos(t),r*Math.sin(t),s*Math.cos(t),s*Math.sin(t))
      }
      circle(ink,0,0,35,spot,1.2)
      circle('#2479de',-7,7,15,lit,1.5)
      poly(lit,-21,4,-11,-4,-6,2,4,-1,-3,9,-10,15,-13,5)
      poly(paper,-15,15,-10,15,-6,20,-10,20)
      circle(paper,28,-32,11)
      flare(paper,24,-29,17)
    })
    shape(ink,'M-195 -31 -159 -19 Q-3 -171 163 -27 L190 -47 168 -4 Q-5 -140 -155 10Z')
    curve(dark,5,'M-155 32 Q-39 123 80 70')
    for(let i=0;i<19;i++) {
      const x=between(-168,156)
      const y=-79+x*x*.00265
      poly(ink,x-4,y,x+4,y,x*1.16,y-between(6,47))
    }
  })
  witness(a,182,323,65,ink,paper,true)
}

function pictures(a,p) {
  const {ink,dark,mid,base,lit,paper,spot} = p
  const {rect,oval,shape,circle,line,curve,poly,word,group,clip,between} = a
  group(176,162,.19,() => {
    rect(ink,-121,-123,247,253)
    rect(lit,-114,-117,236,244)
    rect(dark,-104,-104,217,194)
  })
  group(180,164,-.109,() => {
    rect(ink,-132,-137,266,276)
    rect(paper,-128,-132,256,267)
    rect(ink,-117,-118,234,207)
    clip('M-116 -117 116 -117 116 88 -116 88Z',()=> {
      // A hand reaches over the pillow in the last of the printed photos.
      oval(lit,3,69,153,72,-.09)
      shape(ink,'M-131 71 Q-92 -20 -32 -8 Q75 -19 89 28 L111 71 72 54 104 82 -147 87Z')
      shape(base,'M-91 44 Q-53 -22 17 11 L36 22 63 23 62 34 79 47 73 63 Q31 79 -9 75 L-113 55Z',ink,3)
      shape(lit,'M-61 30 Q-20 -1 14 11 L25 24 11 32 -5 28 -2 56 -42 66Z')
      curve(ink,4,'M-6 13 Q12 29 29 12 M39 34 51 33 M18 45 52 44')
      shape(ink,'M-114 -15 Q-51 -54 6 -6 Q-61 -19 -63 55 L-95 93 -121 52Z')
      const hand='M141 -112 51 -116 -39 -78 -84 -39 -70 -36 -26 -58 -3 -64 -42 -24 -33 -19 7 -43 18 -41 -3 -14 1 -8 37 -29 69 -49 44 -3 55 3 88 -39 96 -77 136 -73Z'
      shape(ink,hand,spot,2.5)
      curve(mid,2,'M-31 -71 -4 -78 26 -95 M-12 -47 13 -61 25 -72 M33 -43 47 -56 56 -74 M70 -48 74 -64')
      for(let j=0;j<12;j++) rect(paper+'64',between(-143,11),between(-96,70),between(72,147),between(.5,1.8))
      poly(spot+'44',-107,-118,-57,-118,69,86,14,86)
    })
    word('TAGGED',-24,101,147,19,ink,{font:'mono',track:1.5})
    circle(spot,85,109,13,ink,1.3)
    line(ink,2,80,104,90,114)
    line(ink,2,80,114,90,104)
  })
}

function macabre(a,p,kind) {
  const {ink,dark,mid,base,lit,paper,spot} = p
  const {rect,group,shape,clip,circle,line,curve,poly,word,between} = a
  if(kind==='vacancy') {
    group(117,190,-.65,() => {
      circle(ink,0,-96,39,lit,2)
      circle(mid,0,-96,21,ink,4)
      rect(ink,-14,-65,28,185)
      rect(lit,-9,-65,15,178)
      poly(ink,3,121,39,121,39,105,32,103,37,91,20,84,20,77,3,77)
    })
    group(212,172,.25,() => {
      const key='M-24 -133 29 -133 104 -16 103 27 24 149 -24 149 -102 31 -103 -17Z'
      shape(ink,key,lit,3)
      shape(dark,'M-18 -124 20 -124 96 -13 94 26 19 141 -18 141 -94 25 -94 -15Z',base,2)
      circle(ink,0,-104,14,lit,4)
      group(-99,-77,0,()=>horrorFace(a,p,'skull'),.55)
      word('MOTEL',0,72,88,18,paper,{font:'bold',track:1.2})
      word('19',0,101,38,24,spot,{font:'mono'})
      curve(paper,3,'M-4 -106 C-55 -192 -175 -118 -157 -22')
    })
  } else {
    // Splintered lath and plaster in front of the backstage ghost.
    const breakage='M77 2 120 28 174 15 166 46 243 22 233 54 277 45 267 94 317 116 266 142 298 176 267 178 306 242 253 224 257 302 211 275 149 335 133 296 58 302 87 259 39 227 82 199 37 168 75 153 57 88 100 97Z'
    shape(ink,breakage,paper,5)
    clip(breakage,()=>{
      rect(ink,0,0,360,347)
      group(27,40,.04,()=>horrorFace(a,p,'skull'),.88)
      for(let j=0;j<6;j++) {
        const y=46+j*51
        const x=between(28,116)
        line(dark,18,2,y,x,y)
        line(lit,2,2,y-7,x,y-7)
        line(dark,18,358,y,360-x*.85,y)
        line(lit,2,357,y-7,360-x*.85,y-7)
      }
    })
    curve(ink,3,'M61 81 23 62 32 33 -8 17 M275 56 295 32 323 48 363 9 M293 236 312 265 309 300 350 342 M69 276 36 298 17 285 -6 330')
    witness(a,169,327,83,ink,lit,true)
    witness(a,199,329,76,ink,spot)
  }
}

export const gothic = {
  claw:terror, hook:terror, coffin:terror, candle:flame, eye,
  fangs:bite, dentures:bite, ghost:horrorFace, phantom:horrorFace, mask:horrorFace,
  skull:horrorFace, mummy:horrorFace, pictures, vacancy:macabre, plaster:macabre,
}
