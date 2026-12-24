import {TAU,dots} from './ink.js'
import {planet} from './places.js'
import {city,witness} from './press.js'

function helmet(a,p,kind) {
  const {group,rect,poly,shape,curve,line,circle,oval,radial,grad,word,flare,glow,between,star,clip} = a
  const {ink,dark,mid,base,lit,paper,spot} = p
  const diver = kind==='diver'||kind==='helmet'||kind==='post'
  const knight=kind==='knight'
  const steel=grad(-133,82,101,193,paper,lit,mid,dark)
  group(180,157,between(-.17,.17),() => {
    const body='M-164 207 Q-178 117 -106 94 L-66 72 63 62 141 104 Q172 119 176 203Z'
    shape(steel,body,ink,5)
    clip(body,() => {
      shape(dark,'M-107 90 -75 99 -83 143 -61 204 -94 207 -116 136Z')
      shape(lit,'M87 86 124 94 77 157 64 206 26 206 48 125Z')
      for(let i=0;i<6;i++) line(ink,2,99+i*6,111+i*4,91+i*4,132+i*4)
      rect(ink,-47,141,97,58)
      rect(mid,-42,146,86,44)
      for(let j=0;j<4;j++) rect(j%2?paper:spot,-36+j*19,152,14,9)
      if (!knight) word(diver?'DEEP SEA':'ORBIT',1,167,64,10,paper,{font:'mono'})
      dots(a,ink+'6a',-171,108,356,85,4,1.33)
    })
    for(let j=0;j<3;j++) oval(ink,0,93+j*9,106-j*3,28,0,j===2?spot:lit,3)
    const shell=radial(-58,-79,176,paper,lit,base,dark)
    if(knight) {
      shape(spot,'M-12 -76 Q-3 -173 -96 -139 Q-141 -119 -156 -57 Q-109 -102 -74 -88 Q-28 -68 -12 -76Z',ink,4)
      curve(paper,2.2,'M-132 -94 Q-48 -168 -27 -92')
    }
    for(const d of [-1,1]) group(99*d,2,0,() => {
      oval(ink,0,0,27,44)
      oval(lit,3,0,20,35,0,ink,3)
      oval(ink,7,0,15,29)
      oval(mid,9,0,11,23)
      line(paper,2,11,-15,11,6)
    },d,1)
    const box='M-106 -8 C-111 -149 95 -153 105 -15 L96 62 Q90 100 10 105 Q-75 106 -93 69Z'
    shape(shell,box,ink,5)
    clip(box,() => {
      dots(a,ink+'75',-111,-104,220,78,4.6,1.44)
      poly(paper+'83',-87,-93,-41,-115,-14,121,-42,121)
      poly(ink+'66',52,-95,97,-93,92,92,42,111,77,24)
    })
    curve(paper,2.5,'M-92 -50 Q-46 -120 38 -91 M-72 82 -56 88')
    if (knight) {
      shape(ink,'M-86 -17 89 -32 86 -2 22 24Z')
      for(let i=0;i<8;i++) line(ink,5,-54+i*15,16,-40+i*13,70+10*Math.sin(i*.47))
      line(lit,3,-83,-21,83,-37)
      for (let i=0;i<2;i++) oval(spot,-24+i*72,-7,10,4,-.3)
      poly(paper,17,-95,21,-40,29,-38)
    } else if(diver) {
      circle(ink,12,6,87)
      circle(spot,12,6,81)
      circle(ink,12,6,66)
      circle(radial(-9,-18,99,base,dark,ink),12,6,58)
      for(let j=0;j<16;j++) group(12,6,TAU*j/16,() => {
        circle(ink,0,-73,4)
        circle(paper,-1,-74,1.7)
      })
      if(kind==='post') {
        group(11,8,-.24,()=> {
          rect(ink,-45,-34,90,65)
          rect(paper,-41,-30,82,57)
          line(base,2,-41,26,0,-13,41,26)
          poly(lit,-41,-30,41,-30,0,7)
          line(dark,2,-41,-30,0,7,41,-30)
          circle(spot,0,7,8,mid,1.5)
          star(paper,0,7,5)
        })
      } else for(let i=-2;i<=2;i++) {
        const len=Math.sqrt(58**2-(22*i)**2)
        line(ink,4,12+i*22,6-len,12+i*22,6+len)
        line(ink,4,12-len,6+i*22,12+len,6+i*22)
      }
      curve(paper,2,'M-34 -23 Q-14 -50 8 -47')
      for(let i=0;i<11;i++) {
        const x=between(-155,-82),y=between(-144,-28),r=between(3,10)
        circle(null,x,y,r,lit,1.2)
        circle(paper,x-r*.3,y-r*.4,r*.18)
      }
    } else {
      const glass='M-65 -49 Q-6 -78 84 -57 Q104 -25 91 28 Q65 69 11 65 Q-63 59 -79 8 Q-86 -22 -65 -49Z'
      shape(radial(42,38,91,base,dark,ink),glass,ink,6)
      clip(glass,() => {
        if(kind==='blink') {
          shape(lit,'M-70 0 Q-4 -57 81 -9 Q12 48 -70 0Z')
          circle(ink,20,-4,28)
          circle(spot,20,-4,19)
          circle(ink,20,-4,11)
          circle(paper,27,-10,5)
          curve(ink,4,'M-74 -27 Q-9 -62 76 -25')
          for(let i=0;i<11;i++) rect(spot,-57+i*12,39,i%3?4:10,3)
        } else {
          circle(spot,33,11,34)
          poly(dark,-89,3,-47,26,-12,18,21,32,58,14,66,18,99,1,112,77,-92,75)
          city(a,61,26,ink,lit,8,-81,96)
        }
        poly(paper+'46',-62,-67,4,-63,-61,72,-128,38)
        poly(paper+'73',10,-78,22,-69,-47,73,-55,67)
        line(paper,1.35,-74,6,-52,-35,-19,-47)
        for(let i=0;i<16;i++) circle(paper,between(-70,91),between(-48,4),between(.45,1.43))
      })
      curve(lit,1.7,'M-77 -25 Q-40 -64 70 -51 M-44 44 Q16 84 72 37')
      glow(43,-18,25,spot+'95')
      flare(paper,43,-18,13,-.06,2.3)
      group(7,80,0,() => {
        rect(ink,-28,-7,56,14)
        for(let i=0;i<6;i++) rect(i===0?spot:mid,-23+i*8,-4,4,8)
      })
    }
    if(!knight) {
      for(const d of [-1,1]) group(72*d,69,0,() => {
        curve(ink,17,'M0 0 C110 28 6 65 51 127')
        curve(mid,11,'M0 0 C110 28 6 65 51 127')
        curve(lit,2,'M0 -3 C106 25 2 59 47 127')
        circle(ink,0,0,15,lit,3)
        circle(base,0,0,8)
      },d,1)
    } else star(spot,0,158,20)
  })
  if (kind==='diver') {
    for(let i=0;i<10;i++) {
      const x=35+Math.sin(i*.45)*12,y=i*36-7
      oval(null,x,y,i%2?6:18,26,-.05,ink,10)
      oval(null,x,y,i%2?6:18,26,-.05,lit,2)
    }
  } else if(kind==='helmet') {
    group(247,247,.21,() => {
      shape(dark,'M-100 -3 Q-92 -78 -53 -68 Q-27 -101 0 -77 Q38 -106 52 -63 Q96 -74 105 -7 L57 71 -58 68Z',ink,4)
      for(let i=0;i<8;i++) line(lit,2,0,54,-85+i*24,-60+Math.abs(i-3.5)*9)
      circle(radial(-21,-42,75,paper,lit,base,dark),2,-14,51,ink,3)
      flare(paper,-20,-49,16)
      shape(mid,'M-109 2 Q0 36 105 1 Q74 94 1 78 Q-86 89 -109 2Z',ink,5)
      curve(paper,3,'M-100 7 Q0 36 97 6')
      for(let j=0;j<7;j++) line(dark,2,-81+j*27,23,-56+j*19,64)
    })
  } else if(kind==='meter') {
    group(194,219,.1,() => {
      shape(ink,'M-26 -31 23 -31 53 9 42 55 -39 60 -57 13Z',lit,4)
      rect(paper,-24,-13,48,56)
      rect(dark,-19,-9,38,48)
      rect(lit,-7,-4,13,37)
      line(ink,4,0,-1,0,26)
      circle(spot,29,13,18,ink,3)
      word('¢',30,2,17,19,ink,{font:'bold'})
      flare(paper,37,-1,10)
    })
    group(91,270,-.22,() => {
      rect(ink,-65,-32,134,65)
      rect(mid,-60,-26,123,52)
      word('OXYGEN',0,-20,105,15,paper,{font:'mono'})
      word('00:09',0,4,83,16,spot,{font:'mono'})
    })
  }
}

function droid(a,p,kind) {
  const {group,shape,poly,rect,oval,circle,line,word,flare,glow,grad,between,curve} = a
  const {ink,dark,mid,lit,base,paper,spot} = p
  const lasso=kind==='lasso', memory=kind==='memory', relay=kind==='relay'
  if (relay) {
    for(const x of [74,285]) group(x,123,x>100 ? .26 : -.26,()=> {
      rect(ink,-56,-61,112,115)
      rect(mid,-53,-56,106,91)
      rect(ink,-52,-26,106,39)
      for(const s of [-1,1]) {
        circle(spot,s*27,-7,11)
        circle(paper,s*27,-8,6)
        rect(ink,s*55-7,-19,15,50)
        line(ink,3,s*43,-53,s*49,-83)
        circle(lit,s*49,-83,5)
      }
      for(let i=0;i<6;i++) rect(lit,-28+10*i,20,6,12)
    })
    for(const s of [-1,1]) group(180,0,0,()=> {
      const bolt='M95 119 34 84 56 126 -11 91 10 132 -15 159'
      curve(ink,12,bolt)
      curve(spot,8,bolt)
      curve(paper,3,bolt)
    },s,1)
    flare(paper,179,111,22)
  }
  const tilt=lasso ? .32 : memory?-.23:between(-.15,.15)
  group(lasso?228:179,relay?226:lasso?147:174,tilt,() => {
    for(const s of [-1,1]) group(86*s,46,s*.13,() => {
      oval(ink,16,37,50,57,0,lit,2.5)
      circle(mid,14,31,40,ink,3)
      for(let i=0;i<5;i++) rect(ink,-4,13+i*8,42,5)
      line(ink,5,-8,-33,16,-153)
      line(paper,1,14,-111,19,-153)
      circle(spot,17,-145,6,ink,3)
    },s,1)
    shape(dark,'M-86 39 81 39 96 129 69 184 -71 184 -91 113Z',ink,5)
    rect(ink,-69,103,137,45)
    for(let i=0;i<4;i++) rect(i===1?spot:base,-59+i*32,112,25,11)
    word('UNIT '+String(a.item.id).padStart(3,'0'),0,133,74,9,lit,{font:'mono'})
    for(let i=0;i<4;i++) oval(ink,0,80-i*12,54,13,0,mid,3)
    shape(grad(-36,-110,52,55,paper,lit,base,dark),'M-102 -77 -65 -112 59 -112 101 -83 101 11 54 66 -47 67 -102 18Z',ink,5)
    poly(ink,-95,-65,90,-59,85,-11,47,16,-60,8,-95,-22)
    poly(dark,-66,-55,25,-53,-18,0,-67,-5)
    const monocle = lasso||memory
    for(let i=0;i<(monocle?1:2);i++) {
      const x=monocle?0:i*84-41
      if(monocle) {
        rect(spot,-65,-38,130,20)
        rect(paper,-55,-31,110,5)
      }
      circle(ink,x,-28,23,mid,4)
      glow(x,-28,32,spot+'94')
      circle(spot,x,-28,14)
      circle(ink,x,-28,9)
      circle(paper,x-3,-30,4.3)
    }
    rect(ink,-43,22,86,28)
    for(let i=0;i<7;i++) rect(lit,-37+i*11,26,7,19)
    line(paper,2.2,-90,-80,-63,-104,44,-104)
    line(mid,4,-87,-71,78,-69)
    flare(paper,-77,-67,12)
    if (memory) {
      // A sunlit, half-remembered garden occupies the torn crown.
      const lid='M-96 -86 -60 -111 61 -111 102 -83 86 -65 56 -69 45 -61 24 -76 -8 -64 -29 -80 -48 -60 -82 -67Z'
      group(-104,-78,-.44,()=>group(104,78,0,()=>shape(dark,lid,ink,4)))
      for (const path of ['M97 -51 Q176 -61 143 -118','M65 -55 Q97 -136 42 -146']) {
        curve(ink,6,path)
        curve(spot,2,path)
      }
      oval(ink,0,-83,101,47,0,lit,2)
      circle(a.radial(-12,-121,71,paper,lit,base),0,-106,56)
      shape(ink,'M-79 -64 Q3 -101 86 -66 L34 -56 -21 -62Z')
      witness(a,-7,-73,63,ink,spot)
      oval(ink,23,-86,14,6)
      for(const x of [15,30]) line(ink,3,x,-84,x+1,-74)
      circle(ink,12,-92,6)
      line(ink,3,34,-86,42,-94)
      line(ink,5,-48,-76,-48,-128)
      for(let i=0;i<5;i++) circle(ink,-47+11*Math.cos(i*1.2),-127+10*Math.sin(i*1.2),11)
      flare(paper,29,-139,11)
    } else if(relay) {
      rect(ink,-67,1,134,64)
      rect(paper,-45,11,87,36)
      rect(ink,-41,15,79,28)
      rect(paper,42,22,8,15)
      rect(spot,-36,19,11,20)
      line(spot,2,-57,-64,-12,-98,-14,-74,21,-87)
    }
  },relay ? .74 : lasso ? .7 : 1)
  if (lasso) {
    for(const [width,color] of [[13,ink],[8,spot],[2,paper]]) {
      oval(null,224,146,124,74,.45,color,width)
      curve(color,width,'M154 182 Q93 201 87 122 Q57 11 140 48 C216 92 60 134 64 188')
    }
    shape(ink,'M54 181 36 197 26 243 33 257 38 253 38 224 42 238 28 293 45 284 40 323 32 333 50 333 62 271 77 333 89 333 80 316 77 262 76 212 82 193 67 183Z')
    circle(ink,59,182,14)
    shape(ink,'M13 174 Q44 179 42 152 L69 149 Q69 177 105 167 Q89 190 27 185Z')
    line(ink,11,74,217,97,184,91,141)
    line(paper,3,45,159,70,157)
    flare(paper,143,81,17)
    flare(paper,326,222,11)
  }
}

function spacecraft(a,p,kind) {
  const {group,line,oval,shape,curve,poly,circle,glow,flare,word,grad,between} = a
  const {ink,dark,mid,base,lit,paper,spot} = p
  if (kind==='saucer') {
    group(185,136,between(-.31,.18),() => {
      poly(lit+'90',-32,35,39,35,116,249,-119,249)
      poly(paper+'79',-15,26,20,26,63,249,-32,249)
      oval(ink,0,20,95,38)
      oval(spot,0,46,60,11)
      oval(ink,0,0,147,38,0,lit,2.3)
      oval(base,0,-7,145,33,0,ink,3)
      shape(grad(-41,-77,37,11,paper,lit,dark),'M-79 -17 C-68 -109 62 -100 77 -17 Q-3 15 -79 -17Z',ink,3)
      curve(paper,2.6,'M-61 -34 Q-38 -80 13 -69')
      for(let i=0;i<9;i++) {
        const x=-119+i*30
        const y=13-x*x*.0011
        circle(ink,x,y,8)
        circle(spot,x,y,5)
      }
      flare(paper,-79,5,11,0,2)
    })
    witness(a,166,318,82,ink,spot)
  } else {
    const jet=kind==='plane'
    group(174,178,jet?-.36:-.7,() => {
      const hull=grad(0,-36,0,34,paper,lit,mid,ink)
      poly(spot,-89,-14,-166,-10,-232,2,-110,15)
      poly(paper,-91,-9,-197,1,-94,9)
      shape(ink,'M-26 -12 -99 -105 -62 -110 57 -22Z')
      poly(base,-12,-27,-93,-99,-65,-101,39,-28)
      shape(hull,'M-124 -20 -89 -16 -64 -32 Q94 -48 156 5 Q100 47 -91 27 L-123 37 -113 4Z',ink,4)
      if(jet) {
        shape(ink,'M12 -24 Q45 -65 91 -19Z')
        shape(lit,'M30 -29 Q53 -48 77 -24Z')
        poly(ink,-121,-13,-152,-80,-126,-81,-62,-19)
        poly(spot,-118,-28,-144,-76,-127,-75,-87,-28)
      } else {
        for(let i=0;i<3;i++) circle(i===2?spot:base,68-i*36,-7,13,ink,3)
        poly(spot,102,-19,147,4,99,21)
      }
      shape(mid,'M62 11 -59 129 -103 122 -52 16Z',ink,4)
      poly(spot,-22,19,37,16,-53,109,-78,112)
      line(paper,2,-94,115,-49,21,52,14)
      word('07',-74,-8,35,17,ink,{slant:.16})
      glow(-120,1,49,spot)
      flare(paper,-120,1,17,0,2)
    })
  }
}

function signal(a,p,kind) {
  const {group,line,rect,shape,oval,circle,curve,glow,flare} = a
  const {ink,dark,mid,lit,paper,spot} = p
  const sat=kind==='satellite'
  group(181,sat?174:204,sat?-.24:.52,() => {
    if(sat) {
      rect(ink,-110,-80,220,15)
      for(const side of [-1,1]) group(0,0,0,() => {
        rect(ink,54,-127,109,127)
        for(let i=0;i<4;i++) for(let j=0;j<6;j++) rect(i%2?lit:mid,58+26*i,-123+j*20,23,18)
      },side,1)
      rect(ink,-39,-133,78,158)
      rect(lit,-34,-123,24,119)
      rect(spot,-30,-115,56,9)
      oval(paper,0,-132,38,13,0,ink,3)
    }
    group(0,0,sat?Math.PI:0,() => {
      if(!sat) {
        line(ink,14,4,28,-81,165)
        line(ink,6,0,33,2,184)
        line(ink,6,-3,49,-124,120)
      }
      shape(dark,'M-117 -3 Q-85 68 3 71 Q93 68 116 -4Z',ink,3)
      for(let i=0;i<7;i++) curve(lit,1,'M'+(-105+i*35)+' 0 Q'+(-74+i*26)+' 32 0 70')
      oval(ink,0,-5,119,38,0,paper,3)
      oval(mid,0,-3,97,25)
      line(lit,3,-91,-7,0,-89,89,-8)
      line(lit,2,0,-89,0,24)
      circle(spot,0,-88,10,paper,2)
      glow(0,-88,41,spot)
      flare(paper,0,-88,15)
      for(let i=0;i<4;i++) {
        const w=24+i*21,y=-109-i*13
        curve(lit,1.6,'M-'+w+' '+y+' Q0 '+(y-11-i*7)+' '+w+' '+y)
      }
    },sat ? .64 : 1)
  })
}

function skyDoor(a,p,kind) {
  const {rect,curve,star,glow,circle,group,poly,between} = a
  const {ink,mid,lit,paper,spot} = p
  if (kind==='portal') {
    rect(ink,101,34,156,232)
    rect(lit,109,42,140,216)
    poly(mid,109,42,175,68,175,239,109,258)
    circle(ink,162,150,5)
    poly(paper,175,239,247,256,282,322,58,322)
    witness(a,206,258,103,ink,spot,true)
  } else if(kind==='comet') {
    for(let j=0;j<18;j++) {
      const y=between(132,320)
      curve(j%3?p.base:p.spot,between(1,7),'M-30 '+y+' Q54 '+(y-62)+' 201 139')
    }
    glow(203,143,139,spot)
    star(paper,203,143,92,5,.63,.24)
    circle(ink,188,142,6)
    circle(ink,232,137,6)
    curve(ink,3,'M195 155 Q210 174 226 153')
    witness(a,125,310,80,ink,lit)
  } else {
    planet(a,p,179,153,108,kind==='planet')
    if(kind==='planet') for(let j=0;j<11;j++) {
      group(179,153,TAU*j/11,() => {
        rect(ink,-14,-138,28,32)
        rect(lit,-8,-130,6,14)
        rect(spot,1,-130,6,11)
        poly(ink,-18,-136,0,-148,18,-136)
      })
    }
    else witness(a,116,313,112,ink,lit,true)
  }
}

export const cosmos = {
  knight:helmet, helmet, diver:helmet, post:helmet, astronaut:helmet, blink:helmet, meter:helmet,
  droid, lasso:droid, memory:droid, relay:droid,
  plane:spacecraft, rocket:spacecraft, saucer:spacecraft,
  portal:skyDoor, planet:skyDoor, comet:skyDoor, moon:skyDoor,
  dish:signal, satellite:signal,
}
