import {TAU, dots} from './ink.js'
import {billing, city, stars} from './press.js'

const ink = '#050f31'
const indigo = '#16267c'
const blue = '#1b53d0'
const sky = '#3495ff'
const frost = '#89f9ff'
const white = '#ebffff'
const lime = '#d7ff53'

function orbit(a) {
  const {rect, radial, glow, group, circle, oval, line, flare, poly, curve, word, fade, between} = a
  // Networked Earth and one dangerously low satellite.
  const cx = 301, cy = 276, r = 149
  glow(cx, cy, 190, frost)
  circle(radial(260, 119, 272, '#3ae1ff', blue, indigo, ink), cx, cy, r, frost, 2.2)
  group(cx, cy, -.46, () => {
    for (let i = -5; i <= 5; i++) {
      const lat = i * TAU / 24
      const rx = Math.cos(lat) * r
      fade(.38, () => oval(null, 0, Math.sin(lat) * r * .977, rx, rx * .195, 0, frost, .72))
      if (i > 0) oval(null, 0, 0, rx, r, 0, '#89f9ff63', .72)
    }
    line('#89f9ff63', .72, 0, -r, 0, r)
    poly('#76caff',-102,-88,-88,-110,-51,-132,-25,-113,-46,-99,-40,-91,-64,-80,-79,-80,-73,-58,-45,-50,-66,-37,-57,-17,-85,-31,-108,-68)
    poly('#76caff',-53,-19,-38,-18,-25,-7,3,11,-9,24,-29,55,-59,71,-51,45,-44,26,-52,11,-65,2)
    poly('#76caff',21,-80,12,-98,30,-105,63,-91,69,-81,50,-75,28,-77,25,-65,36,-60,51,-60,66,-32,45,-9,22,-23,-5,-44,0,-68)
    fade(.75, () => {
      for (let i = 0; i < 8; i++) {
        const toX = between(-110, 127)
        const toY = between(-55, 40)
        curve(frost, .85, 'M-67 -77 Q-50 -195 ' + toX + ' ' + toY)
        circle(white, toX, toY, 2.1)
      }
    })
  })
  group(264, 68, .43, () => {
    for (const d of [-1,1]) group(0, 0, 0, () => {
      line(frost, 3, 0, 0, 55, 0)
      rect(ink, 18, -13, 58, 25)
      line(frost, 1.3, 18,-13,76,-13,76,12,18,12,18,-13)
      for (let i = 0; i < 5; i++) {
        for (let j = 0; j < 3; j++) rect(i < 3 ? blue : sky,20+i*11,-11+j*7,9,6)
      }
    }, d, 1)
    oval(lime, 0, -13, 18, 6)
    rect(ink, -14, -15, 28, 31)
    rect(blue, -11, -15, 9, 27)
    line(frost, 1.4, -8, -14, -8, 6)
    oval(white, 0, -15, 14, 4)
    oval(ink, 0, -16, 10, 3)
    line(white, 1.3, 0, -17, 0, -29)
    circle(lime, 0, -29, 2.4)
    oval(lime, 0, 16, 19, 5)
    oval(ink, 0, 14, 19, 5)
    poly(white,-13,17,14,17,2,23,-2,23)
  })
  glow(257, 87, 30, lime)
  poly('#deff6394',253,84,259,85,315,177,296,183)
  line(lime, 5, 256, 87, 304, 174)
  line(white, 2, 256, 87, 304, 174)
  glow(304, 174, 60, '#ccff78')
  flare(white, 304, 174, 34, -.06, 2.5)
  flare(white, 256, 86, 13)
  word('ORBIT  046', 303, 20, 75, 7, frost, {font:'mono',track:.4})
  line(frost,.85,263,24,250,24,242,33)
}

function operator(a) {
  const {shape,curve,poly,clip,line,circle,oval,group,grad,word,rect,glow,flare} = a
  // Foreshortened jacket, neck and illuminated cheek.
  shape(ink, 'M-20 247 Q28 222 75 219 L115 201 136 215 152 242 Q218 270 235 350 L173 410 -20 398Z')
  shape(blue, 'M-15 243 20 231 4 209 Q43 178 117 206 L120 241 Q175 256 192 294 L135 272 131 308 80 280 7 282 -15 319Z')
  shape(indigo, 'M5 211 36 214 64 236 48 240 79 258 22 242 -12 278 -7 248 16 233Z')
  shape(ink, 'M25 218 78 232 113 258 95 260 125 301 48 250 70 253Z')
  curve(frost, 2.5, 'M11 205 Q43 199 50 202 M135 268 Q178 278 189 303 M3 275 Q28 252 65 263')
  shape(indigo, 'M105 145 58 208 Q77 254 140 277 L128 256 175 223Z', ink, 3)
  shape(blue, 'M87 212 111 228 129 264 99 240Z')
  const face = 'M76 125 Q85 56 164 47 Q213 54 232 106 L233 137 219 163 Q223 176 233 193 L228 201 212 204 210 216 204 223 204 233 193 240 Q188 262 168 253 L120 227 94 201 68 186Z'
  shape(grad(121, 121, 214, 212, blue, sky, frost), face, ink, 4)
  clip(face, () => {
    shape(indigo, 'M60 55 142 71 185 72 154 116 142 157 161 185 142 179 164 196 149 212 173 233 167 253 114 239 58 187Z')
    shape(blue, 'M118 181 157 205 154 215 176 242 163 247 126 222 112 200Z')
    shape('#4495ff', 'M114 161 137 171 130 179 143 193 121 181 129 193 112 189Z')
    shape(sky, 'M137 91 182 69 179 96 207 85 192 130 167 124 143 154Z')
    shape(ink, 'M101 152 108 185 99 192 121 201 103 202 89 180 80 182 80 143Z')
    dots(a, '#123f8799', 92, 203, 96, 65, 3.2, 1.06)
    shape(blue, 'M206 150 202 183 188 197 208 204 196 208 217 209 241 203 229 188 210 194Z')
    shape(ink, 'M187 198 197 194 210 200 222 199 211 205 196 199Z')
    shape(white, 'M210 164 218 169 231 192 213 193Z')
    shape(ink, 'M177 216 194 215 201 212 213 216 205 223 181 219 171 221Z')
    poly(white,184,217,202,215,208,217,201,219)
    poly(blue,186,225,201,224,195,229)
    poly(white,178,242,190,236,200,236,190,248,173,252)
    line(frost,2,168,202,181,197)
  })
  // Layered fringe and shaved side, lit from the monitor below.
  shape(ink, 'M9 190 22 159 5 166 19 125 -1 140 14 103 1 103 34 78 6 83 42 54 28 54 65 31 48 28 93 19 80 11 134 17 123 3 177 20 207 20 193 30 Q245 40 247 93 L236 80 231 112 206 72 198 111 185 100 161 125 175 83 140 108 146 92 121 129 126 152 107 179 100 157 81 166 65 200 56 193 51 219 38 203 26 211 34 187Z')
  shape(blue, 'M20 108 41 75 83 53 58 56 99 35 73 37 110 21 165 34 130 32 111 42 160 40 88 65 52 103 66 75Z')
  shape(indigo, 'M52 95 130 46 112 60 164 48 128 74 108 106 112 80 71 126Z')
  shape(sky, 'M60 51 100 33 81 47 124 37 87 54Z')
  shape(blue, 'M152 21 204 35 177 39 211 50 232 70 184 48 194 67 172 52 145 66 162 52 144 42 173 37Z')
  curve(frost, 1.3, 'M177 23 Q210 25 228 50 M27 96 52 65 71 59 M242 89 233 72 M180 85 172 111')
  // Strain in the eyes, under high-gloss safety glasses.
  shape(ink, 'M126 128 Q150 116 180 134 L190 148 165 136 145 130Z')
  poly(ink,215,142,228,120,237,119,224,143)
  shape(white, 'M147 151 Q172 139 184 161 L166 161Z')
  oval(ink, 172, 153, 6.3, 8.4)
  circle(frost, 174, 151, 2.5)
  curve(ink, 2.5, 'M143 152 Q169 138 185 159 M161 166 174 169')
  const left = 'M123 132 Q170 126 201 151 L192 178 Q176 195 144 170Z'
  const right = 'M212 153 Q230 138 247 144 L235 178 223 181 213 172Z'
  for (const d of [left, right]) {
    shape('#2efaff3d', d, ink, 5)
    clip(d, () => {
      poly('#ffffff5c',137,116,157,126,191,202,173,197)
      poly('#d9ffff8f',199,114,212,120,235,178,219,170)
      for (let i = 0; i < 7; i++) {
        const y = 134 + i * 6
        word(['10110001','00001011','01100001'][i % 3], 138, y, 36, 3.4, frost, {font:'mono'})
        rect(frost, 218, y, 16 - i % 3 * 4, 1.6)
      }
    })
  }
  curve(ink, 6, 'M203 152 Q208 148 212 153 M124 133 84 124')
  curve(frost, 1.7, 'M126 130 Q173 125 199 147 M215 151 Q236 139 246 142 M155 179 Q182 193 191 180')
  glow(193, 151, 28, '#74ffff8c')
  flare(white, 197, 149, 13, .13, 2.1)
  // Headphone strap, earpiece and coiled lead.
  curve(ink, 23, 'M63 156 Q33 35 161 21')
  curve(blue, 11, 'M62 154 Q34 33 156 18')
  curve(frost, 1.4, 'M54 117 Q46 25 154 13')
  curve(indigo, 5, 'M59 121 Q52 49 110 32')
  curve(ink, 9, 'M64 174 C24 295 117 270 75 345')
  curve(sky, 2.7, 'M64 174 C24 295 117 270 75 345')
  group(74, 153, -.32, () => {
    oval(ink, 7, 0, 36, 51, 0, sky, 2)
    oval(indigo, -4, -3, 31, 46, 0, ink, 3)
    oval(ink, -9, -4, 24, 38, 0, blue, 3)
    oval(null, -9, -4, 20, 33, 0, frost, 1.6)
    oval(blue, -11, -6, 12, 23)
    for (let i = 0; i < 5; i++) rect(i === 4 ? lime : ink, -18, -18 + i * 6, 14, 3)
    rect(ink, -2, 37, 12, 18)
  })
}

function keyboard(a) {
  const {shape, curve, group, poly, line, rect, word, glow, flare, vertical} = a
  group(220, 324, -.14, () => {
    poly(indigo,-204,84,-81,-22,175,-22,244,84)
    for (let row = 0; row < 5; row++) {
      const y = row * 15 - 21
      const w = 16 + row * 3
      const shift = row * 14
      for (let col = 0; col < 15; col++) {
        const x = col * w - shift - 83
        poly(ink,x,y,x+w-2,y,x+w-2,y+14,x-7,y+14)
        poly(col === 7 && row === 2 ? lime : blue,x+3,y,x+w-2,y,x+w-4,y+8,x-3,y+8)
        line(sky,1,x-3,y+8,x+w-4,y+8)
        rect(frost,x+5,y+2,4,2)
      }
    }
  })
  // Hand poised above return.
  shape(gradSkin(a), 'M37 348 Q63 298 106 278 L153 260 187 264 217 256 236 258 259 274 268 297 Q265 306 256 299 L244 283 231 280 244 292 248 311 Q245 320 236 315 L225 302 208 296 219 311 213 329 Q205 337 199 331 L196 317 175 309 153 339 161 356 184 359 Q199 374 167 379 L122 368 98 354 65 371Z', ink, 3)
  shape(indigo, 'M59 350 Q105 294 145 290 L185 280 165 299 175 306 153 339 162 354 141 344 114 348 141 368 109 351Z')
  poly(blue,160,276,181,266,208,269,231,283,208,275)
  poly(blue,174,291,193,284,211,295,195,290,203,306)
  poly(ink,170,304,182,302,203,314,205,331,199,330,195,319)
  curve(ink,2.3,'M202 288 218 286 231 298 236 313 M181 274 207 270 232 281')
  curve(white,2,'M163 260 190 265 215 258 M234 258 258 274 263 286 M179 281 197 279 209 284')
  shape(ink,'M-25 295 Q36 263 114 303 L83 342 92 363 26 425 -25 395Z')
  poly(blue,0,292,39,288,102,302,59,299,81,306,15,311)
  curve(sky,2,'M16 326 52 315 80 320 66 326 M7 288 52 282 105 297')
  glow(262, 301, 26, '#cbff80ca')
  flare(white, 262, 301, 11)
  rect(vertical(309, 390, '#050f3100', ink),0,309,360,231)
  word('56K', 318, 257, 48, 16, lime, {font:'mono',slant:.15})
  line(lime,.8,300,279,339,279)
}

function gradSkin(a) {
  return a.grad(150, 263, 169, 352, frost, sky, blue, indigo)
}

function dialType(a) {
  const {word, rect, vertical, between, poly, flare, group, line} = a
  group(180, 403, -.045, () => {
    for (const [text,x,y,w,h] of [['DIAL-UP',-14,-58,254,51],['DISASTER',0,1,316,59]]) {
      const foil = vertical(y, y + h, white, [.43, sky], [.48, white], [.51, blue], [.76, '#73efff'], white)
      word(text,x,y,w,h,foil,{slant:.24,depth:[blue,1,6,3.4],edges:[[ink,5],[frost,2.3],[ink,1.2]]})
      for (let i = 0; i < 15; i++) {
        rect(i % 2 ? '#9fffff86' : '#2247ab98', between(-171, 124), between(y, y + h), between(8, 54), between(.3, 1.4))
      }
    }
    flare(white,-78,-56,12,0,2.3)
    flare(white,125,4,14,0,2.3)
    poly(ink,122,-55,160,-32,144,-29,152,-15,138,-8,130,-25,119,-16)
    poly(lime,125,-49,153,-33,139,-31,147,-16,140,-13,132,-30,123,-23)
    line(lime, 1, -152, 71, -14, 71, -9, 67, 148, 67)
  })
  word('NOBODY PICK UP THE PHONE.',180,488,287,10,lime,{font:'mono',track:.83})
  billing(a, frost, blue)
}

export function dialUp(a) {
  const {rect, radial, fade, word, between} = a
  rect(radial(217, 202, 304, sky, blue, ink), 0, 0, 360, 540)
  stars(a, frost, 100, 0, 306)
  fade(.2, () => {
    for (let i = 0; i < 26; i++) {
      const y = between(0, 289)
      word(i % 2 ? 'ATDT 555-0162' : 'NO CARRIER', between(12, 330), y, 80, 5, frost, {font:'mono'})
    }
  })
  orbit(a)
  city(a,313,81,indigo,sky)
  city(a,318,57,ink,frost,15)
  operator(a)
  keyboard(a)
  dialType(a)
}
