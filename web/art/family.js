import {TAU,dots} from './ink.js'
import {billing,rays} from './press.js'

const ink = '#073940'
const deep = '#056653'
const sea = '#32a681'
const mint = '#8be9ae'
const sun = '#ffcd52'
const glow = '#fff7d5'
const orange = '#ff622d'
const hair = '#632130'

function antenna(a, x, y, angle, scale) {
  const {group, rect, circle, line, oval} = a
  group(x,y,angle,() => {
    line(ink,6,0,0,0,-37)
    line(glow,1.8,-1,0,-1,-37)
    for (let i=0;i<4;i++) {
      oval(null,0,-12-i*5,6.4,2.7,-.1,ink,1.6)
    }
    rect(ink,-8,-7,16,9)
    rect(mint,-5,-5,7,5)
    circle(orange,0,-45,9.6,ink,2.6)
    circle(sun,-2,-48,5.8)
    circle(glow,-4,-49,2.4)
  },scale)
}

function fastener(a,x,y,r) {
  a.circle(ink,x,y,r)
  a.circle(glow,x-r*.09,y-r*.12,r*.75)
  a.line(ink,r*.3,x-r*.54,y+r*.56,x+r*.49,y-r*.52)
}

function dad(a) {
  const {rect,group,oval,shape,grad,curve,line,circle,poly,clip,flare} = a
  const steel = grad(12,296,306,334,sea,mint,glow,mint,deep)
  shape(steel,'M-23 357 Q-12 281 63 269 L178 250 258 252 Q335 257 342 338 L325 439 -20 430Z',ink,4)
  shape(ink,'M-9 371 15 304 80 275 177 278 232 258 293 290 342 355 304 421 34 407Z')
  shape(sea,'M-11 372 19 309 75 287 96 306 64 339 31 399Z')
  curve(glow,3,'M-4 368 Q13 322 21 307 M45 290 Q54 284 68 283')
  for (let i=0;i<4;i++) oval(ink,138,278-i*10,51,14,-.12,sea,4)
  shape(glow,'M54 281 86 259 Q97 288 141 296 L89 334Z',ink,3)
  shape(glow,'M172 293 Q201 263 203 245 L245 265 227 317Z',ink,3)
  poly(orange,139,294,174,287,192,304,176,327,196,364,128,374,151,328,126,314)
  line(sun,4,135,314,178,296)
  line(sun,7,147,346,179,328)
  group(135,182,-.131,() => {
    antenna(a,-27,-84,-.09,.98)
    // Ringed speaker ears.
    for (const s of [-1,1]) group(97*s,4,0,() => {
      rect(ink,-10,-21,24,45)
      oval(orange,10,0,14,34,0,ink,3)
      oval(sun,16,0,11,30,0,ink,3)
      oval(ink,17,0,6,18)
      oval(glow,17,0,2.5,12)
    },s,1)
    const box = 'M-100 -57 Q-100 -81 -78 -85 Q2 -99 78 -84 Q100 -81 100 -57 L96 51 Q95 70 70 78 Q-3 91 -71 77 Q-96 75 -97 51Z'
    shape(grad(-63,-86,28,83,glow,mint,sea,deep),box,ink,4.6)
    clip(box,() => {
      dots(a, '#06626865',-100,-90,200,80,4,1.36)
      shape('#b1ffc9','M-87 76 -86 -74 -76 -82 -63 85Z')
      poly(glow,-28,-93,-2,-92,-40,86,-65,85)
      poly(glow,1,-93,9,-92,-22,86,-31,85)
      poly(ink,85,-83,104,-80,104,82,56,82,85,67)
      curve(ink,1.4,'M-98 -59 Q-9 -79 104 -58 M-104 58 Q-23 82 100 55')
      curve(glow,2.6,'M-98 -61 Q-9 -81 104 -60 M-104 56 Q-23 80 100 53')
    })
    const mask = 'M-82 -25 Q-81 -52 -53 -53 Q18 -58 61 -50 Q81 -47 81 -26 L81 1 Q77 20 58 21 L-56 21 Q-82 19 -82 1Z'
    shape(grad(0,-53,0,22,ink,deep),mask,ink,3)
    curve(glow,3,'M-83 6 Q-78 23 -59 24 L60 24 Q78 23 82 6')
    for (const s of [-1,1]) group(s*40,-16,0,() => {
      circle(ink,0,0,31)
      circle(deep,0,0,27,mint,1)
      circle(glow,0,0,22,sun,3)
      oval(ink,5,-2,11,15)
      circle(glow,9,-9,4)
      circle(glow,2,4,2.2)
      group(-1,-34,s*.18,() => {
        rect(ink,-19,-4,38,10)
        rect(sun,-17,-2,34,6)
        fastener(a,-13,1,2.4)
      })
      for (let j=0;j<3;j++) circle(orange,18*s+j*s*5,24,1.8)
      fastener(a,s*43,46,4.3)
      fastener(a,s*43,-52,3.9)
    })
    shape(orange,'M-9 4 -6 -11 7 -12 13 7 5 12 -6 11Z',ink,2.8)
    line(sun,2,-4,-6,-5,4)
    const grin = 'M-47 30 Q-5 40 48 28 Q39 56 1 57 Q-31 58 -47 30Z'
    shape(glow,grin,ink,3)
    clip(grin,() => {
      for(let i=0;i<7;i++) line(ink,1.7,-35+i*12,29,-32+i*11,59)
    })
    curve(ink,2,'M-50 34 -45 26 M45 25 51 32')
    flare(glow,-77,-66,11,0,1.25)
  })
}

function nina(a) {
  const {shape, curve, circle, oval, rect, line, star, group, poly} = a
  const cheek = '#ffab69'
  // Small mechanic in a hand-painted carton helmet.
  group(279,182,.09, () => {
    shape(orange,'M-20 14 Q-44 35 -43 85 L-6 91 27 70 21 16Z',ink,3)
    poly(sun,-30,42,24,40,25,53,-34,54)
    star(glow,-6,43,11)
    shape(cheek,'M-26 28 Q-37 38 -41 61 L-55 54 Q-70 48 -69 59 L-60 67 -43 78 Q-29 79 -17 51Z',ink,2.5)
    shape(orange,'M-30 25 -42 40 -21 56 -13 37Z',ink,2.4)
    shape(cheek,'M14 28 Q40 36 53 -2 L47 -16 48 -27 56 -28 66 -21 68 -9 Q63 33 36 46 L14 47Z',ink,2.7)
    shape(orange,'M17 21 39 24 36 49 15 52Z',ink,2.4)
    group(57,-21,-.08,() => {
      shape(mint,'M-4 -22 Q-17 -31 -9 -42 L-5 -33 4 -34 8 -44 Q19 -32 5 -22 L5 10 Q1 18 -4 11Z',ink,2.5)
      oval(cheek,-2,0,7,9,0,ink,2)
      line(hair,1,-8,-1,1,-1)
      line(hair,1,-8,3,-1,3)
    })
    for (const s of [-1,1]) {
      group(s*33,-13,s*.18,() => {
        for (let i = 0; i < 6; i++) circle(hair,11*Math.cos(i*TAU/6),10*Math.sin(i*TAU/6),12)
        circle(orange,-s*8,-12,5.5)
        circle(orange,-s*12,-6,5.5)
      })
    }
    circle(hair,0,-17,38,ink,2)
    oval(cheek,0,-7,33,34,0,ink,2.2)
    shape(hair,'M-37 -24 Q-11 -15 7 -29 Q17 -13 39 -18 L32 -43 -29 -42Z')
    for (const s of [-1,1]) {
      oval(ink,s*13,-6,3.6,6)
      circle(glow,s*13+1,-9,1.2)
      oval('#ff7351',s*23,2,6,3.5)
      group(s*13,0,0,() => curve(hair,1.7,'M-5 -15 Q0 -20 5 -16'))
    }
    shape(hair,'M-11 6 Q2 11 12 4 Q9 19 1 19 Q-8 18 -11 6Z')
    oval(orange,2,15,5,2.4)
    group(-1,-34,.06,() => {
      antenna(a,5,-20,.16,.7)
      shape(sun,'M-37 9 -36 -22 28 -25 38 -18 38 9 30 5 -25 6Z',ink,2.6)
      poly('#d78142',27,-23,37,-18,36,8,29,4)
      rect('#ffe890',-32,-15,48,11)
      star(orange,-1,-8,13,5,.37)
      line(hair,1.5,-28,2,24,1)
    })
    shape(ink,'M-42 72 Q-56 100 -30 110 L-15 114 -8 138 8 134 2 96 22 84 29 69 -3 76Z')
    shape(sea,'M-39 73 -25 89 7 81 26 73 Q24 101 1 98 L-4 116 -19 113 -18 99 -37 95Z')
    shape(orange,'M-23 117 -8 113 10 122 13 130 -29 137Z',ink,2.7)
    line(glow,3,-28,133,11,127)
  })
}

export function myDad(a) {
  const {rect,vertical,circle,group,word,flare,star,curve} = a
  rect(vertical(0,540,'#058149','#35ca69','#0a8c59',deep),0,0,360,540)
  rays(a,'#d2ff7f32',165,201,26,.38)
  circle('#cefa85',164,221,163)
  for (const [x,y,r] of [[27,101,8],[210,79,12],[319,68,14],[351,260,11],[22,274,8]]) {
    star(sun,x,y,r,4,.32,.25)
    flare(glow,x,y,r*.73,.25)
  }
  word('SOME ASSEMBLY REQUIRED.',180,16,247,9.3,glow,{font:'bold',track:.8})
  dad(a)
  nina(a)
  rect(vertical(347,467,'#05665300',deep),0,347,360,194)
  group(178,390,-.07,() => {
    const opt = {edges:[[ink,9],[glow,3.6]],depth:[ink,2,8,9]}
    word('MY DAD',-29,-55,219,47,glow,{track:1.6,edges:[[ink,6]],depth:[ink,2,7,6]})
    group(107,-32,.14,() => {
      circle(ink,0,0,35)
      circle(orange,0,0,30,glow,2)
      word('IS A',0,-10,48,20,glow,{font:'black'})
    })
    word('ROBOT',0,3,316,78,vertical(3,79,'#ffe87f',sun,orange),opt)
    for(const [x,y] of [[-142,14],[-142,70],[-8,13],[-8,69],[118,14],[118,69]]) fastener(a,x,y,3.3)
    flare(glow,-86,3,13)
    flare(glow,140,73,12)
    curve(mint,2,'M-66 97 Q0 100 64 97')
  })
  billing(a,glow,sun)
}
