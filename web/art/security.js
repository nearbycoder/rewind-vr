import {dots} from './ink.js'
import {billing, rays} from './press.js'

const ink = '#210f25'
const wine = '#6f1931'
const red = '#e41e27'
const gold = '#ffbe31'
const light = '#fff4ca'
const peach = '#ff9261'
const skin = '#d44936'

function atrium(a) {
  const {rect, group, glow, line, poly, between, flare, vertical} = a
  rect(vertical(0, 500, '#bd1027', '#fa2420', '#ff6128', wine),0,0,360,540)
  glow(195, 285, 216, '#ffcb40')
  rays(a,'#ffef6d36',191,290,49,.26)
  for (const s of [1,-1]) group(180,0,0,() => {
    for (let i = 0; i < 3; i++) {
      const y = 197 + i * 83
      const dx = 160 + (3 - i) * 14
      const dy = (263 - y) * .66
      const ey = y + dy
      poly(wine,dx,y,41,ey,40,ey+6,dx,y+30)
      poly(red,dx,y+7,41,ey+3,40,ey+6,dx,y+22)
      line(light,1,dx,y+7,40,ey)
      line(wine,2,dx,y-37,41,ey-6)
      for (let k = 0; k < 7; k++) {
        const t = (k / 6) ** 1.6
        const x = 41+(dx-41)*t
        const top = ey-6+(y-31-ey)*t
        line(wine,.6+t,x,top,x,ey+(y-ey)*t)
        if (k % 2 === 0) line(gold,2,x,top-9,x,top-18)
      }
    }
  },s,1)
  for (let i = 0; i < 45; i++) {
    const x = between(-5,359)
    const y = between(118,394)
    line(i % 3 ? light : ink, between(.45, 1.75), x,y,x+(x-180)*.05,y-4)
  }
  flare(light,28,243,12,0,1.5)
}

function uniform(a) {
  const {shape, curve, grad, poly, line, rect, circle, star, word, group, oval} = a
  shape(grad(42,326,254,435,red,wine,ink,wine),'M-28 446 Q-1 338 38 334 L104 316 131 289 219 288 246 311 282 325 345 341 395 463 373 531 -37 519Z', ink,4)
  shape(ink,'M7 430 31 361 136 336 183 352 244 330 311 362 340 493 18 490Z')
  shape(skin,'M128 262 218 270 227 317 183 364 122 317Z')
  poly(wine,128,264,216,279,183,338,151,318,165,342,128,313)
  poly(light,97,315,127,285,134,318,178,352,144,373)
  poly(peach,98,316,145,371,133,384,99,356)
  poly(red,102,321,133,354,140,371,114,357)
  poly(light,227,290,254,326,217,381,190,351,225,322)
  poly(peach,227,290,223,319,222,341,206,356,190,351,225,322)
  poly('#a8373d',156,351,182,370,211,357,221,456,140,449)
  poly(ink,154,349,183,342,205,352,190,377,206,467,148,467,169,376)
  poly(wine,156,351,180,349,192,353,170,356,174,375)
  line(wine,3,172,391,162,450)
  for (let i = 0; i < 5; i++) line(red,1.75,168-i*2,397+i*12,187+i*2,386+i*12)
  line(gold,5,161,412,196,409)
  line(light,1.4,161,410,196,407)
  group(66,342,-.26,() => {
    rect(ink,-38,-7,79,17)
    line(gold,2,-37,8,35,8)
    for (let i = 0; i < 3; i++) star(gold,-23+i*15,0,6)
    circle(gold,30,1,4)
  })
  curve(wine,2,'M39 370 83 360 111 364 M25 405 51 383 74 378 M35 380 43 371 M16 421 27 419 M121 383 131 435')
  group(80,413,-.16,() => {
    rect(wine,-38,-29,74,65)
    poly(ink,-37,-27,34,-27,36,-13,3,-6,-37,-13)
    rect(gold,-28,-31,53,15)
    rect(ink,-26,-29,49,11)
    word('SECURITY',-1,-27,42,6.6,light,{font:'bold'})
    circle(gold,0,-12,2.4)
  })
  group(242,412,.09,() => {
    const shield = 'M-28 -26 -7 -32 0 -38 9 -32 29 -26 25 6 Q22 24 0 36 Q-24 24 -25 5Z'
    shape(gold,shield,ink,4)
    group(0,0,0,() => shape(wine,shield,light,2),.87)
    oval(gold,0,0,16,19)
    star(ink,0,0,14)
    star(light,0,0,10)
    word('MALL',0,-24,20,5.4,light,{font:'bold'})
    word('018',0,19,13,4.4,light,{font:'mono'})
  })
}

function braddocke(a) {
  const {shape,curve,poly,line,grad,clip,flare,glow} = a
  // Thick swept-back hair, sharp nose and large aviators. The face is turned
  // three quarters toward the lens, the brows looking down the escalator.
  shape(ink, 'M111 285 Q90 284 88 269 L95 276 86 244 97 218 90 187 Q92 163 121 152 L104 149 Q115 140 154 142 L147 135 Q188 124 218 137 L211 123 Q243 135 254 157 Q267 174 251 200 L243 226 251 268 238 289 215 297Z')
  shape(wine, 'M99 191 Q97 162 140 157 L126 152 183 147 161 141 215 148 Q239 149 254 168 L239 157 226 180 175 167 140 174Z')
  shape(red, 'M109 175 129 161 Q182 153 212 162 L192 163 198 169 158 161 138 166Z')
  curve(peach,2,'M114 156 Q143 142 190 149 M204 142 Q237 140 254 163 M103 178 Q107 168 115 164')
  shape(peach,'M110 230 Q95 202 88 216 Q82 224 98 256 Q108 266 116 254Z',ink,3)
  shape(wine,'M98 239 90 221 Q97 213 108 233 L101 230 105 249Z')
  const face = 'M109 208 138 173 158 174 Q182 185 215 170 L235 169 244 202 239 244 233 276 215 301 196 315 169 315 136 298 113 267Z'
  shape(grad(143,175,223,301,peach,'#ffc07a',skin),face,ink,4)
  clip(face, () => {
    shape(skin,'M87 172 150 163 132 194 149 226 159 244 144 248 149 269 186 262 176 279 201 287 185 295 212 299 188 320 117 311Z')
    shape(wine,'M108 210 147 236 130 238 156 252 151 271 163 284 177 301 195 312 182 324 115 295Z')
    shape('#ffb76d','M185 172 217 166 246 172 247 198 221 193 215 206 199 196 154 191Z')
    shape(light,'M228 175 238 177 244 201 234 193 210 187 228 186Z')
    shape(peach,'M205 261 235 248 218 264 197 265Z')
    shape(wine,'M217 221 234 238 216 235 223 248 220 259 215 247Z')
    dots(a, '#4a1a326e',115,252,96,76,3.2,1.2)
    shape(wine,'M165 274 177 278 215 274 201 283 172 281Z')
    shape(light,'M183 289 189 285 209 286 216 291 205 289Z')
    curve(ink,1.5,'M201 305 218 289 M143 247 131 246 M158 264 155 272 158 279')
  })
  // Sideburn and mustache.
  shape(ink,'M98 190 139 164 162 168 134 188 129 216 135 240 120 232 115 218 98 211Z')
  shape(ink,'M151 267 Q157 249 184 244 L198 246 Q217 241 225 267 L212 262 214 268 204 265 202 271 193 266 174 268 178 264 153 271Z')
  curve(wine,1.6,'M161 259 180 249 M173 259 187 252 M211 251 219 261')
  poly(skin,179,212,202,203,210,234,216,240,202,248,178,246,172,239)
  poly(light,198,202,205,210,212,234,198,238,190,234)
  shape(wine,'M172 237 181 234 177 240 191 242 200 244 211 240 209 245 198 250 173 244Z')
  curve(ink,2,'M177 243 186 241 192 246 M204 245 211 242')
  // Warm reflections in the lenses of the aviators.
  function lens(d, left) {
    shape(grad(173,204,177,237,ink,ink,wine),d,ink,6)
    clip(d, () => {
      for (let i = 0; i < 3; i++) {
        const y = 211+i*7
        line(red,2.5,left-9,y+7,left+48,y-5)
        line(peach,1,left-9,y+6,left+48,y-6)
      }
      poly('#ffffff52',left+28,192,left+43,192,left+18,241,left+7,241)
    })
    curve(gold,1.1,d)
  }
  lens('M123 202 Q147 192 186 204 L181 223 Q172 246 143 230 Q128 223 123 202Z',126)
  lens('M203 201 Q220 192 247 195 L240 220 Q232 233 220 228 Q207 223 203 201Z',202)
  curve(ink,4,'M187 205 Q195 200 203 204 M101 209 127 203')
  curve(gold,1.8,'M179 202 Q191 195 208 200 M124 202 104 207')
  glow(144,202,30,'#ffbb3bb3')
  flare(light,144,202,15,-.11,2.3)
  flare(light,237,197,6,-.11,2.3)
}

function radio(a) {
  const {shape, rect, line, curve, group, poly, word, circle, flare, grad} = a
  group(290,302,-.13,() => {
    line(ink,9,17,-33,17,-149)
    line(peach,1.7,19,-74,19,-146)
    rect(ink,9,-77,16,24)
    rect(ink,-26,-75,18,20)
    rect(wine,-23,-73,5,10)
    rect(ink,-36,-61,72,128)
    rect(wine,-32,-57,59,113)
    rect(ink,-30,-55,55,111)
    rect(gold,-25,-48,43,16)
    word('03',-4,-45,25,10,ink,{font:'mono'})
    circle(red,6,-22,3.5)
    for (let i=0;i<7;i++) rect(wine,-23,-15+i*5,38,2.6)
    poly(peach,26,-54,32,-57,32,12,29,15)
    shape(grad(7,17,55,98,skin,wine),'M-2 80 -12 31 21 12 27 -23 Q46 -18 52 0 L55 34 43 48 62 68 18 107Z',ink,4)
    for (let i=0;i<4;i++) {
      group(-1,6+i*16,i*.016-.15,() => {
        shape(i%2 ? skin : peach,'M-22 2 Q-28 -10 -13 -10 L14 -9 Q24 -8 24 0 L18 10 -14 9Z',ink,2.5)
        poly(wine,-12,5,17,-2,23,-2,20,8,-9,8)
        curve(light,1.3,'M-16 -7 -2 -7 M-18 -1 -18 2')
      },1-i*.04)
    }
    curve(peach,3,'M39 -8 49 9 45 33')
    shape(ink,'M-8 66 47 52 72 81 34 129 -4 109Z')
    line(gold,3,-3,69,44,55,59,68)
    flare(light,17,-147,7)
  })
}

export function mallCop(a) {
  const {rect, vertical, word, group, star, line, flare} = a
  atrium(a)
  uniform(a)
  braddocke(a)
  radio(a)
  rect(vertical(405,477,'#210f2500',ink),0,405,360,135)
  group(179,66,-.04,() => {
    const fill = vertical(-47,20,'#fffbea',light,'#f5b564')
    const style = {slant:.09,depth:[wine,1,6,5],edges:[[ink,4]]}
    word('MALL',-79,-44,164,64,fill,style)
    word('COP',96,-44,135,64,fill,style)
    star(ink,15,-12,17)
    star(gold,15,-12,13)
    rect(ink,-153,29,309,29)
    line(gold,1.2,-153,28,156,28)
    word('MAXIMUM SECURITY',3,34,289,19,gold,{slant:.08,track:1.4})
    flare(light,144,27,9,0,2.1)
  })
  line(red, 2, 17, 463, 343, 463)
  for (const x of [28,333]) star(gold,x,483,11)
  word('ONE GUARD. THREE FLOORS.',180,476,264,14,light,{slant:.1,track:.8})
  billing(a,light,red)
}
