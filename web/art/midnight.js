import {TAU} from './ink.js'
import {billing, city, stars} from './press.js'

const black = '#08090e'
const ash = '#281b29'
const rust = '#722636'
const red = '#ff3d1e'
const ember = '#ff962e'
const white = '#ffefc5'
const terminal = '#6ff7b2'

function midnight(a) {
  const {circle, oval, line, rect, group, glow, radial, curve, word, flare, poly, between} = a
  circle(radial(180,308,171,ember,red,rust,black),180,272,117)
  for (let i=0;i<21;i++) {
    const x = between(-40,340)
    const y = between(182,320)
    rect('#08090e72',x,y,between(20,102),between(.75,3.4))
  }
  glow(180,283,139,red)
  circle(radial(180,276,99,'#f87427','#b82928',ash),180,273,99,ember,1.25)
  circle(null,180,273,102,red,3)
  circle(null,180,273,77,rust,1.2)
  // An atlas of the threatened world, half obscured by the clock hands.
  group(180,273,-.16,() => {
    for (let i=1;i<5;i++) {
      oval(null,0,0,i*14,72,0,'#ffb94764',.8)
      oval(null,0,0,72,i*14,0,'#ffb94764',.8)
    }
    circle(null,0,0,72,'#ffb94764',1)
    poly(rust,-66,-19,-49,-47,-21,-64,2,-55,-16,-49,-1,-40,-19,-25,-39,-22,-34,-4,-14,2,-5,20,-30,49,-30,25,-39,11,-34,-1,-56,-10)
    poly(rust,3,-36,28,-55,51,-43,70,-8,55,-1,34,-17,18,-20,23,-4,39,4,25,24,9,28,-1,0,9,-15)
  })
  for (let i=0;i<60;i++) {
    group(180,273,TAU*i/60,() => {
      const full = i%5===0
      line(full ? white : ember,full ? 3.3 : 1.2,0,-96,0,full ? -83 : -91)
    })
  }
  for (let h=1;h<=12;h++) {
    const angle = h*TAU/12
    word(String(h),180+Math.sin(angle)*66,266-Math.cos(angle)*66,h<10?10:19,13,white,{font:'condensed'})
  }
  // At the last second, the minute hand bleeds through the title.
  group(180,273,-.114,() => {
    poly(black,-3,10,-5,-57,0,-92,5,-57,3,10)
    line(white,1,0,3,0,-77)
  })
  group(180,273,.013,() => {
    poly(black,-4,4,-6,-39,0,-58,6,-39,4,6)
  })
  circle(black,180,273,9,white,1.8)
  circle(ember,180,273,3)
  curve(white,1.3,'M-12 301 Q20 192 88 266 M278 290 Q297 220 371 245 M274 286 Q303 182 368 196')
  for (const [x,y] of [[47,247],[314,211],[300,250]]) {
    glow(x,y,17,ember)
    flare(white,x,y,6)
  }
  for (let i=0;i<3;i++) {
    group(58+i*111,294+i%2*16, i===2 ? .34 : -.27, () => {
      poly(black,-4,11,-3,-8,0,-17,3,-8,4,11,0,9)
      poly(white,-2,10,2,10,0,34)
    })
  }
  city(a,359,69,rust,ember,16)
  city(a,363,72,ash,red,21)
  city(a,365,55,black,ember,13)
  rect(black,0,363,360,177)
  glow(80,354,41,'#ff5115ae')
  glow(297,335,32,'#ff62279e')
  flare(white,80,354,9,0,2)
  flare(white,297,335,5)
}

function overtime(a) {
  const {rect,line,curve,poly,oval,shape,word,group,vertical,glow,circle} = a
  // The city recedes into a spreadsheet. Each cell is a one-point projection.
  const rowY = [363,369,377,388,405,432,474]
  for (let r=0;r<rowY.length;r++) {
    const y = rowY[r]
    line('#245143',1,-2,y,362,y)
    if (r===rowY.length-1) break
    for (let col=-10;col<=10;col++) {
      const x = 180+(col+.5)*(y-335)*.75
      if (x<0 || x>360 || (x>101 && x<262)) continue
      const h = rowY[r+1]-y
      const n = Math.floor(a.between(100,9999))
      word(String(n),x,y+h*.25,(y-335)*.47,h*.38,'#1e604c',{font:'mono',slant:.1})
    }
  }
  for (let i=-10;i<=10;i++) line('#286850',1,180+i*21,363,180+i*104,474)
  line(terminal,1.4,75,405,128,405,107,432,34,432,75,405)
  rect(terminal,103,429,6,6)
  rect(vertical(403,482,'#08090e00',black),0,403,360,87)
  glow(183,387,100,'#38df8699')
  // Desk, in-tray, brown mug and a reassuringly bulky CRT.
  rect(black,76,398,209,10)
  line(terminal,1.1,76,398,284,398)
  for (const x of [83,269]) rect(black,x,405,8,56)
  rect(ash,90,407,39,39)
  for (let i=0;i<2;i++) {
    rect(black,91,409+i*19,36,16)
    line(rust,1,106,414+i*19,114,414+i*19)
  }
  group(151,365,0,() => {
    poly(ash,-45,-31,-27,-35,38,-30,38,22,-45,24)
    rect(black,-37,-31,75,55)
    rect('#268a61',-33,-28,67,47)
    rect(terminal,-31,-26,63,43)
    rect(black,-23,23,46,9)
    rect(ash,-31,29,61,4)
    rect('#246958',-30,-25,61,8)
    word('PAYROLL',-4,-24,29,4.8,terminal,{font:'mono'})
    for(let i=0;i<6;i++) rect('#246958',-31,-13+6*i,63,.6)
    for(let i=0;i<4;i++) rect('#246958',-19+14*i,-17,.65,33)
    rect(black,-18,-6,13,7)
    word('99',-12,-5,8,4,terminal,{font:'mono'})
    line('#89fbd2',1.2,-37,-29,-37,23,37,23)
  })
  for (let i=0;i<6;i++) rect(i%2 ? ash : black,251+i%3,397-i*3,26+i%2*4,3)
  rect(black,87,385,13,14)
  circle(null,86,391,4,black,2)
  // The payroll temp, one hand on her head, reaching for the mouse.
  shape(black,'M142 466 174 421 190 399 183 365 194 352 209 350 229 362 236 396 226 423 236 464 220 464 207 425 187 423 157 465Z')
  oval(black,200,336,17,22,-.23)
  circle(black,212,318,10.5)
  shape(black,'M188 354 170 364 149 385 144 380 136 383 147 394 164 388 184 380Z')
  shape(black,'M222 360 241 353 251 329 218 316 210 308 199 309 198 316 214 324 238 334 220 349Z')
  curve(terminal,1.3,'M203 315 Q178 312 183 342 L191 355 181 359 179 384 M146 382 138 383 147 393 167 387')
  curve(red,1.5,'M218 316 251 329 241 353 225 363')
  shape(ash,'M178 381 Q204 375 231 381 L227 414 Q200 422 181 414Z',black,4)
  line(black,7,203,417,203,450)
  line(black,4,174,462,203,448,232,462)
  line(terminal,.8,181,383,201,380,227,382)
  rect(vertical(425,470,'#08090e00',black),0,425,360,52)
}

export function finalCountdown(a) {
  const {rect,word,vertical,line,flare} = a
  rect(black,0,0,360,540)
  stars(a,'#f8d7ac',90,118,350)
  midnight(a)
  overtime(a)
  const steel = vertical(26,112,'#ffffff','#75878e',[.47,'#f1fbf6'],[.5,'#4e3a43'],[.75,'#ff7844'],white)
  word('Y2K',180,24,299,89,steel,{font:'bold',slant:.09,depth:[rust,0,4,2],edges:[['#f8e8db',1.9]]})
  line(black,2.2,18,68,340,68)
  flare(white,244,26,10,0,2.3)
  word('THE FINAL COUNTDOWN',180,132,308,16,white,{font:'condensed',track:2.45})
  word('SAVE EARLY. SAVE OFTEN.',180,477,270,13,terminal,{font:'mono',track:.7})
  billing(a,'#d6cfbd',red)
}
