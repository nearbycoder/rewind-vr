import {dots} from './ink.js'
import {billing,rays} from './press.js'

const ink = '#291335'
const deep = '#932534'
const red = '#f33422'
const tangerine = '#ff7b10'
const gold = '#ffca25'
const cream = '#fff7db'
const peach = '#ffab60'
const aqua = '#51e8d1'
const teal = '#0d697e'

function aisle(a) {
  const {rect,poly,vertical,line,group,between,pick,flare} = a
  rect(vertical(0,540,'#f05f11',gold,tangerine,deep),0,0,360,540)
  rays(a,'#fa482b85',144,283,39,.42)
  dots(a,'#b8212970',0,0,360,124,5.25,2.24)
  for (const s of [-1,1]) group(180,0,0,() => {
    for (let i=0;i<3;i++) {
      const y=136+i*104
      const end=288+i*13
      poly(deep,195,y,83,end,83,end+7,195,y+29)
      poly(cream,195,y+3,83,end,83,end+2,195,y+8)
      for (let j=0;j<9;j++) {
        const x = 85+j*13
        const ty = end+(y-end)*(x-83)/112
        const h = between(.8,1.3)*((x-83)*.45+9)
        poly(pick([tangerine,red,deep]),x,ty-h,x+10,ty-h+(y-end)*.09,x+10,ty+(y-end)*.09,x,ty)
        line(gold,2,x+3,ty-h*.7,x+6,ty-h*.7+(y-end)*.04)
      }
    }
  },s,1)
  poly(tangerine,-13,398,167,321,381,382,380,540,-21,540)
  for (let j=0;j<4;j++) {
    const y=329+10*2**j
    const y2=329+20*2**j
    const dx=(y-325)*.78
    const dx2=(y2-325)*.78
    for (let i=-19;i<19;i++) {
      if ((i+j)%2) continue
      poly('#ffbc30',166+dx*i,y,166+dx*(i+1),y,166+dx2*(i+1),y2,166+dx2*i,y2)
    }
  }
  for (let i=0;i<45;i++) {
    const x=between(-10,380)
    const y=between(183,503)
    line(i%3 ? cream : gold,between(.4,2.1),x,y,x+(x-144)*.58,y+(y-283)*.58)
  }
  flare(cream,24,278,12,0,1.6)
}

function soda(a) {
  const {rect,oval,poly,word,line} = a
  rect(red,-12,-19,24,39)
  oval(ink,0,20,12,3)
  oval(cream,0,18,12,3)
  oval(ink,0,-19,12,3.4)
  oval(cream,0,-20,10,2.6)
  line(ink,2,-3,-20,5,-21)
  poly(gold,11,-17,-12,-1,0,0,-9,15,12,-5,3,-6)
  word('ZAP',0,-5,20,9,cream,{slant:.19,edges:[[ink,1.8]]})
}

function rider(a) {
  const {group,shape,poly,line,curve,oval,star,flare} = a
  // Both feet up, leaning out to balance a sharp turn.
  shape(teal,'M120 277 Q180 243 210 232 Q253 217 257 248 L285 307 214 348 139 336Z',ink,5)
  shape(ink,'M204 288 Q189 246 200 233 L235 226 210 245 235 276 213 289Z')
  line(aqua,4,172,268,212,238,229,236)
  shape(red,'M86 238 Q96 222 117 216 L155 218 206 281 165 335 78 321 67 273Z',ink,4)
  shape(gold,'M86 251 117 241 154 264 118 264 135 316 84 298Z')
  star(cream,147,279,20,5,.4,.25)
  shape(peach,'M82 247 Q59 257 54 281 L41 303 55 320 83 302 105 270Z',ink,4)
  shape(red,'M99 234 Q72 231 61 263 L91 284 120 256Z',ink,3)
  curve(gold,3,'M67 255 96 275')
  shape(peach,'M148 246 193 236 236 210 246 188 263 189 274 209 253 222 Q221 263 167 271Z',ink,3.5)
  group(263,192,.44,() => soda(a),.86)
  shape(peach,'M235 209 235 195 Q237 182 244 182 L251 193 264 199 265 206 253 213Z',ink,2.6)
  line(deep,1.5,243,196,257,203)
  line(deep,1.5,242,202,253,208)
  shape(red,'M147 215 187 227 202 248 181 277 155 265Z',ink,3.5)
  line(gold,3,178,227,191,244,178,269)
  group(132,201,-.28,() => {
    shape(ink,'M-37 25 -70 11 -53 10 -75 -12 -44 -10 -71 -39 -39 -31 -49 -54 -22 -43 -17 -61 3 -42 34 -53 28 -34 52 -23 37 -8Z')
    shape(peach,'M-31 -13 -15 -33 34 -29 40 -16 39 4 49 9 44 14 45 29 Q42 48 16 51 L-8 40 -25 25 -33 13Z',ink,3.4)
    shape(deep,'M-19 16 0 37 24 45 16 50 -11 41 -25 26Z')
    shape(ink,'M-48 -29 -28 -40 35 -35 50 -24 27 -19 2 -17 15 -9 -13 -14 -22 10 -33 0Z')
    poly(teal,-53,-32,-23,-23,-30,-41,0,-30,23,-38,15,-29,27,-27,-28,-19)
    oval(peach,-27,9,10,13,-.45,ink,3)
    curve(deep,2,'M-33 9 Q-29 1 -24 11 L-29 13')
    for (const [x,y,r] of [[6,0,16],[34,0,13]]) {
      oval(ink,x,y,r,r*.87,.25)
      poly(aqua,x-r+3,y-7,x+r*.7,y-7,x-r*.45,y+8)
      line(cream,1.2,x-7,y+7,x+5,y-7)
    }
    line(ink,4,-24,-5,0,-3,25,0)
    flare(cream,29,-10,8,0,1.5)
    shape(ink,'M-3 16 Q15 25 42 17 Q42 39 24 39 Q7 37 -3 16Z')
    shape(cream,'M4 21 Q21 26 38 20 L35 26 10 27Z')
    oval(red,25,34,8,2.6)
    line(ink,1.2,18,23,19,26)
    line(ink,1.2,27,23,27,26)
  })
  for (const [x,y,r,s] of [[224,257,.26,.79],[281,267,.57,1]]) group(x,y,r,() => {
    shape(cream,'M-21 34 -28 -6 4 -25 20 14Z',ink,4)
    for (let i=0;i<2;i++) line(red,3,-24,6+i*6,-16,1+i*6)
    shape(red,'M-18 32 -16 -9 Q-22 -57 13 -60 Q38 -62 43 -36 L43 33Z',ink,4)
    shape(gold,'M-5 -42 Q7 -62 33 -51 Q53 -39 42 -6 L38 32 Q23 47 -1 35 Q-9 27 -4 8Z',ink,4)
    for (let i=0;i<8;i++) {
      line(ink,2.4,3,-36+i*9,16,-31+i*9,34,-39+i*9)
    }
    line(cream,2,-11,-20,-10,0)
  },s)
}

function trolley(a) {
  const {group,shape,curve,poly,line,circle,oval,rect,word,star} = a
  group(174,358,-.11,() => {
    oval('#872332bd',9,96,145,14)
    // Swivel castors, axle, tubular base and wire basket.
    for (const [x,y,r] of [[-71,70,13],[98,73,16],[-94,93,18],[112,96,22]]) {
      oval(ink,x,y,r*.84,r,.12)
      oval(teal,x+4,y,r*.56,r*.79,.13)
      circle(aqua,x+7,y,5)
      poly(ink,x-8,y-23,x+14,y-21,x+8,y+1,x,y-3)
      line(cream,2,x+7,y-20,x+4,y-7)
    }
    for (const [col,w] of [[ink,11],[aqua,5]]) {
      line(col,w,-87,10,-103,66,107,75,77,51,-91,49)
    }
    poly('#113659bd',-107,-64,62,-42,126,-65,106,43,-78,24)
    for (let i=0;i<9;i++) line(aqua,2.1,-105+i*19,-59+i*2.3,-78+i*16,24+i*2)
    for (let i=0;i<5;i++) line(aqua,2.3,61+i*16,-42-i*6,52+i*14,45-i*1.2)
    for (let i=0;i<5;i++) line(aqua,2,-100+i*5,-41+i*15,61-i*2,-25+i*14,123-i*3,-48+i*18)
    for (const [col,w] of [[ink,10],[cream,4]]) {
      line(col,w,-132,-83,-106,-65,-78,25,53,45,108,39,128,-67,62,-43,-106,-65)
      line(col,w,62,-43,53,45)
    }
    line(ink,14,-150,-85,-117,-85)
    line(red,8,-150,-85,-117,-85)
    group(-13,-5,.14,() => {
      rect(ink,-43,-23,86,46)
      rect(red,-40,-20,80,40)
      word('SALE!',0,-14,71,27,cream,{slant:.17})
    })
    star(gold,89,-11,21,9,.7)
    word('$',89,-23,18,24,ink)
    shape(peach,'M-133 -71 -141 -81 Q-140 -97 -128 -96 L-115 -96 Q-102 -95 -103 -79 L-112 -70Z',ink,3)
    curve(deep,1.6,'M-131 -90 -130 -80 M-122 -90 -121 -80 M-113 -88 -114 -80')
  })
}

export function shoppingCart(a) {
  const {word,rect,group,vertical,poly,line,star,flare} = a
  aisle(a)
  rider(a)
  trolley(a)
  for (const [x,y,r] of [[25,359,12],[326,389,12],[309,458,10],[52,215,10],[306,207,10]]) {
    star(gold,x,y,r,4,.46,.3)
    flare(cream,x,y,r*.71,.27)
  }
  group(181,74,-.09,() => {
    const depth = [ink,2,6,7]
    word('GRAND THEFT',-16,-54,273,38,cream,{slant:.12,depth,edges:[[ink,7]]})
    word('SHOPPING',-1,-10,318,60,vertical(-10,50,cream,gold),{slant:.15,depth,edges:[[ink,8]]})
    group(74,67,.13,() => {
      word('CART',0,-21,171,46,aqua,{slant:.18,depth,edges:[[ink,7]]})
      for (let i=0;i<3;i++) line(ink,3,-114+i*5,-8+i*8,-86,-8+i*8)
    })
  })
  rect(vertical(443,495,'#29133500',ink),0,443,360,100)
  word('ARCADE EDITION',180,481,186,11,gold,{font:'bold',track:2.4,slant:.16})
  for (const x of [37,284]) for (let i=0;i<3;i++) poly(red,x+i*12,493,x+7+i*12,480,x+14+i*12,480,x+7+i*12,493)
  billing(a,cream,aqua)
}
