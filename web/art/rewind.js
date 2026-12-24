import {TAU} from './ink.js'
import {billing, stars, witness} from './press.js'

const abyss = '#100922'
const shade = '#2e134c'
const plum = '#592078'
const purple = '#8a42eb'
const violet = '#ba79ff'
const rose = '#ff368e'
const ivory = '#ffe7eb'

// In the broken cloud cover, a single eye watching the viewer.
function storm(a) {
  const {shape, curve, clip, grad, poly, oval, line, circle, radial, flare, rand, between, glow} = a
  const lid = 'M20 128 C73 120 98 59 178 60 C243 53 277 104 345 103 C302 119 229 170 170 167 Q102 162 20 128Z'
  glow(178, 114, 190, purple)
  for (let i = 0; i < 63; i++) {
    const x = between(-49, 382)
    const y = between(-10, 190)
    const rx = between(17, 70)
    oval(i % 2 ? '#8c41cf38' : '#280e4638', x, y, rx, rx * .21, i % 3 ? .21 : -.25)
  }
  shape(abyss, 'M-38 80 Q42 121 109 59 Q164 12 259 58 L239 39 296 74 329 84 322 71 391 78 387 113 339 126 248 156 183 174 70 159 -10 127Z')
  shape(grad(160, 78, 168, 151, plum, violet, ivory, '#ff658d'), lid)
  clip(lid, () => {
    for (let i = 0; i < 37; i++) {
      const x = (i % 2 ? -1 : 1) * between(90, 161)
      const y = between(70, 159)
      line('#c83c809c',between(.27, .92),182+x,y,182+.85*x,y+5,182+.83*x,y+3,182+.62*x,y+between(-4, 11))
    }
    circle(radial(181, 106, 64, ivory, '#ff99bb', rose, shade, abyss), 181, 105, 63, abyss, 4)
    for (let i = 0; i < 150; i++) {
      const angle = i * TAU / 150
      const x = Math.cos(angle)
      const y = Math.sin(angle)
      const r0 = between(19, 38)
      const r1 = between(46, 67)
      poly(rand() > .5 ? '#37043699' : '#ffc7db94', 181+x*r0,105+y*r0,181+x*r1+y*1.6,105+y*r1-x*1.6,181+x*r1,105+y*r1)
    }
    circle(abyss,181,105,27,rose,2)
    circle(null,181,105,33,'#ffc9c0a8',1.5)
    circle(null,181,105,52,'#f846af60',1.1)
    oval(ivory,204,88,12,7,-.32)
    circle(ivory,218,93,3.1)
    circle(ivory,153,122,3.7)
    flare('#ffffff',197,93,11)
    shape('#210d3b85','M4 67 341 26 355 127 Q256 90 213 85 Q145 67 58 135Z')
  })
  shape(abyss,'M-9 89 C97 137 123 6 250 66 Q312 101 372 88 L332 100 349 102 Q306 118 249 91 C143 31 107 130 -10 134Z')
  shape(plum,'M-8 58 Q58 102 110 65 Q76 110 16 100 L37 115 -5 110ZM182 39 Q254 33 303 74 Q247 46 182 39Z')
  curve(violet,1.5,'M13 128 Q81 121 108 87 M132 59 Q177 29 247 55 M247 148 283 131 Q315 115 355 115')
  curve(shade,3,'M27 134 Q91 151 132 164 M269 142 289 136 352 114 M301 124 351 119')
  for (let i = 0; i < 19; i++) {
    const x = between(25, 324)
    const y = 62 + 49 * (1 - Math.cos((x - 182) * .013)) - x * .035
    const tx = x + (x - 180) * between(.06, .2)
    poly(abyss,x-5,y+7,x+6,y+9,tx,y-between(11,33))
  }
}

export function cassette(a, {black = abyss, base = shade, mid = plum, light = violet, label = ivory, hot = rose, text = 'TOMORROW'} = {}) {
  const {shape, rect, poly, line, curve, circle, oval, group, word, vertical} = a
  shape(black,'M-136 -65 125 -65 136 -55 136 70 129 76 -129 76 -136 68Z', light, 1.7)
  shape(vertical(-66, 62, base, black),'M-136 -65 125 -65 129 -60 129 59 125 64 -130 64 -136 59Z', black, 2)
  poly(base,129,-62,136,-55,136,65,129,60)
  rect(mid,-131,-60,256,14)
  line(light,1.3,-130,-60,124,-60)
  line(black,2,-136,-43,130,-43)
  rect(base,-128,-37,250,92)
  rect(black,-122,-34,238,84)
  rect(mid,-120,-32,234,80)
  for (let i = 0; i < 32; i++) rect(black,-120,-31+i*2.45,234,.8)
  rect(black,-110,-25,214,67)
  rect(base,-105,-20,204,56)
  for (const [x, y] of [[-126,-50],[118,-50],[-127,54],[120,54]]) {
    circle(black,x,y,3.1)
    line(light,.85,x-1.8,y-1.2,x+1.8,y+1.2)
  }
  for (const x of [-78,72]) group(x, 8, 0, () => {
    rect(mid,-24,-25,48,50)
    circle(black,0,0,24)
    circle(base,0,0,21,mid,.85)
    circle(black,0,0,19,light,.7)
    circle(label,0,0,15)
    for (let i = 0; i < 7; i++) group(0,0,TAU*i/7,() => {
      rect(black,-1.8,1,3.6,10.5)
    })
    circle(black,0,0,6.5)
    circle(light,0,0,3.2)
    poly(light+'76',-24,23,-11,-24,0,-24,-14,23)
    poly(light+'76',-12,23,5,-24,11,-24,-5,23)
  })
  group(-3,7,-.025,() => {
    rect(label,-44,-24,88,48)
    rect(hot,-44,-18,88,7)
    rect(black,-39,15,78,1)
    word(text,0,-6,78,13,black,{slant:.11})
    word('SP     •     T-120',0,9,53,4.3,black,{font:'mono'})
  })
  rect(mid,-67,64,128,6)
  curve(light,1,'M-131 64 -71 64 M57 64 127 64 M-117 48 111 48 M-127 -40 126 -40')
  for (let i = 0; i < 21; i++) rect(mid,-42+i*4,-57,.9,8)
  word('VHS',-100,-57,25,7,label,{font:'bold',slant:.12})
  word('120',100,-57,24,7,label,{font:'mono'})
  oval(hot,80,-54,2.1,2.1)
}

function playback(a) {
  const {shape, curve, line, poly, rect, group, glow, between, grad, vertical} = a
  // Tape curls down to form a doorway in a long, otherwise empty hall.
  rect(vertical(157,405,'#5e239b00',purple,shade), 0, 147, 360, 290)
  glow(182,334,120,rose)
  glow(182,342,95,ivory)
  rect(abyss,123,274,112,108)
  rect(grad(150,281,178,360,rose,ivory),152,281,57,93)
  poly(plum,151,281,168,292,168,360,151,372)
  line(violet,1,147,284,147,378)
  line(violet,1,214,284,214,378)
  for (let i = 0; i < 14; i++) {
    const y = 300 + i * 6
    const w = between(36, 101)
    rect('#d097ff3b',44,y,w,2.4)
    rect('#d097ff3b',317-w,y,w,2.4)
  }
  poly(abyss,-30,416,152,371,208,371,393,416,390,550,-30,550)
  poly(rose,151,372,209,372,314,423,84,423)
  poly(ivory,155,371,206,371,297,416,102,416)
  poly(plum,177,370,188,370,221,421,162,421)
  witness(a,184,374,54,abyss,violet)
  // Back of the ribbon catches the magenta light.
  shape(abyss,'M-18 125 C67 153 -25 242 82 236 L95 277 C-11 298 48 170 -11 176Z',purple,1)
  shape(abyss,'M240 211 C274 104 369 120 373 169 C322 117 301 199 301 236Z',rose,1.5)
  group(178,223,-.15,() => cassette(a),.95)
  shape(vertical(258,376,shade,abyss,plum),'M67 290 C-20 315 27 402 114 357 C149 344 151 375 102 426 L-3 456 -9 346 Q1 299 67 290Z', abyss, 3)
  shape(abyss,'M-7 321 C21 292 43 386 107 367 C175 348 113 421 141 439 L-49 443Z')
  shape(abyss,'M304 256 C375 231 398 354 295 326 C240 313 225 325 259 365 L334 407 253 440 210 383 C295 413 196 332 237 306 C275 281 322 335 355 299 Q362 259 304 256Z')
  shape(grad(227,321,246,388,plum,abyss,shade),'M360 308 C333 369 246 313 221 356 C209 377 271 385 263 445 L385 447Z')
  curve(violet,1.5,'M39 317 Q14 372 89 369 M285 304 Q339 328 358 288 M230 321 Q225 335 249 359 M269 365 Q315 364 349 339')
  curve(rose,1.1,'M13 323 Q61 397 117 363 M262 367 Q229 350 299 343')
  rect(vertical(371,425,'#10092200',abyss),0,371,360,174)
}

export function lastRewind(a) {
  const {word, rect, vertical, poly, line, flare, between} = a
  rect(vertical(0,423,abyss,plum,purple,abyss),0,0,360,540)
  storm(a)
  playback(a)
  stars(a,'#f2ccff',33,19,397)
  word('IT PLAYS YOUR FUTURE.',180,17,239,8.5,ivory,{font:'serif',track:2})
  for (const d of [-1,1]) {
    line(rose,.9,180+d*82,410,180+d*158,410)
    for (const x of [180+d*120,180+d*120+11]) poly(rose,x,404,x,416,x-10,410)
  }
  word('THE LAST',180,399,151,20,ivory,{font:'serif',track:2.1,edges:[[abyss,3]]})
  const fill = vertical(429,482,ivory,'#efbeff',violet)
  word('REWIND',180,426,330,57,fill,{font:'serif',depth:[plum,1,4,2.5],edges:[[abyss,3],[rose,1.3]]})
  for (let i = 0; i < 16; i++) {
    const x = between(30,333)
    const y = between(428,475)
    poly(abyss,x,y,x+between(-3,3),y+15,x+1,y+1)
  }
  flare(ivory,63,427,10,-.2,1.9)
  flare(rose,289,485,8,0,2.2)
  billing(a,'#dfc9ff',rose)
}
