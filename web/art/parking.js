import {dots} from './ink.js'
import {billing, rays, witness} from './press.js'

const night = '#131322'
const teal = '#195254'
const gold = '#ffcf3b'
const cream = '#fff5bf'
const scarlet = '#e83521'

function beast(a) {
  const {shape,clip,curve,oval,circle,poly,line,grad,between,rand} = a
  // The neck comes through the roof at left. The far jaw cuts into the sky.
  shape(night, 'M-20 169 8 183 14 169 27 184 38 169 51 179 61 162 78 169 91 148 102 156 116 134 132 146 144 127 160 145 183 146 160 287 70 365 -20 389Z')
  shape(teal, 'M-2 199 Q39 232 101 182 L154 179 Q98 217 82 280 L66 259 Q61 299 9 338 L27 308 -2 322Z')
  shape('#0d2f37', 'M0 207 Q41 224 84 205 Q50 223 34 264 L44 239 0 282ZM0 298 63 259 Q35 286 0 304Z')
  for (let i = 0; i < 15; i++) {
    const x = i * 7
    const y = 224 - x * .17
    line('#377368', 1.15, x, y, x + 4, y - 5, x + 8, y - 4)
  }
  shape('#892129', 'M128 207 232 218 Q180 235 262 317 L211 324 146 270Z')
  shape('#3b1426', 'M147 215 213 220 Q194 251 226 299 L193 286Z')
  shape(scarlet, 'M152 250 C182 255 192 298 268 306 L219 316 176 294Z')
  curve('#ff9754', 2, 'M175 268 Q211 296 242 302')
  // Teeth follow the curvature of the gums, with irregular sizes and shadows.
  for (let i = 0; i < 14; i++) {
    const x = 166 + i * 9.6
    const y = 276 + Math.sin(i * .121) * 34
    const h = between(11, 21) + (i === 11 ? 7 : 0)
    poly(night, x - 2, y + 4, x, y - h - 3, x + 13, y + 5)
    poly(cream, x, y + 2, x + 1, y - h, x + 10, y + 5)
  }
  const jaw = 'M99 222 Q132 220 171 268 Q195 289 240 303 L276 311 Q302 303 303 320 Q287 337 250 337 L183 311 165 312 Q120 301 91 279 L58 319Z'
  shape(grad(107, 260, 300, 322, night, '#21474b', teal), jaw, night, 4)
  shape('#4f8370', 'M151 271 Q205 297 220 307 L284 317 299 314 287 326 270 326 267 320 247 319 251 329 222 315 189 301Z')
  shape(night, 'M91 259 123 251 143 270 127 265 C164 297 216 304 232 322 L169 304 180 314 Q125 305 82 286Z')
  curve(gold, 2, 'M208 298 Q231 305 276 312 L294 310 M286 328 296 322')
  for (let i = 0; i < 17; i++) {
    const x = 174 + i * 7.8
    const y = 221 - Math.sin(i * .17) * 6 + i * .39
    const h = between(11, 22) + ([9, 13].includes(i) ? 10 : 0)
    poly(night, x - 2, y - 2, x + 4, y + h + 5, x + 12, y - 3)
    poly(cream, x, y, x + 4, y + h, x + 10, y - 1)
    poly('#f6813c', x, y, x + 9, y - 1, x + 7, y + 5, x + 1, y + 3)
  }
  const skull = 'M45 223 Q74 198 91 159 L104 164 120 145 148 142 162 150 186 139 200 141 232 164 268 166 Q297 154 306 172 L319 198 Q322 210 304 226 L278 224 269 229 242 222 205 224 Q176 221 162 242 L145 258 125 250 120 261 95 251 84 270 66 256Z'
  shape(grad(154, 149, 176, 263, '#72a471', teal, night), skull, night, 4.5)
  clip(skull, () => {
    dots(a, night + '73', 67, 141, 250, 130, 4.2, 1.45)
    for (let i = 0; i < 165; i++) {
      const x = between(68, 317)
      const y = between(142, 251)
      const r = between(.5, 3.2)
      oval(rand() < .6 ? '#11172a99' : '#8eb57b87', x, y, 1.2 * r, .68 * r, -.23)
    }
    shape(night, 'M78 207 128 167 158 161 216 174 185 197 169 193 150 204 168 203 142 216 101 215 124 188Z')
    shape('#39786a', 'M101 206 117 178 149 149 164 164 135 170Z')
    shape('#0c2c35', 'M67 234 101 218 140 230 161 214 147 236 150 247 109 243 94 264 79 253Z')
    shape('#347866', 'M75 228 108 209 155 218 122 221 137 230 104 225 76 242Z')
    shape(night, 'M181 208 200 194 223 199 212 203 243 207 306 211 322 204 317 233 178 231 154 245Z')
    shape(teal, 'M154 233 Q220 194 288 216 L301 213 310 216 280 222 228 215 190 220Z')
  })
  // Brow, orbital ridge, cheek and hot rim light.
  shape(gold, 'M156 165 181 145 196 143 232 167 201 156 188 155Z')
  shape(cream, 'M217 158 234 164 270 166 Q296 155 305 171 L273 170 265 177 250 171 229 170Z')
  shape('#e6bd4f', 'M305 179 316 200 303 213 308 201Z')
  shape('#7aa26a', 'M187 197 214 174 252 177 225 181 212 193Z')
  shape(night, 'M223 198 Q241 175 254 186 L269 202 245 196Z')
  shape('#699465', 'M244 187 249 192 233 194Z')
  shape(night, 'M278 175 294 176 301 186 280 186 271 194Z')
  curve(gold, 1.6, 'M279 176 291 174 298 178 M159 143 135 144 119 152')
  oval(scarlet, 174, 181, 13, 8, .2)
  oval('#ffc426', 175, 181, 8.5, 7, .2)
  oval(night, 177, 181, 2.5, 7, .15)
  circle(cream, 179, 178, 2)
  shape(night, 'M149 168 194 180 183 173 169 166Z')
  curve('#85a468', 2, 'M148 182 Q159 194 183 191 M138 195 131 198 M130 203 119 204 M127 239 112 235 94 240')
  for (let i = 0; i < 11; i++) circle(night, 209 + i * 8.5, 209 + Math.cos(i * .62) * 2, between(.7, 1.65))
  shape(cream, 'M19 190 43 200 67 181 71 184 48 205Z')
  curve(gold, 1.4, 'M52 191 81 177 96 155 M90 188 122 157 M72 207 Q83 203 94 186')
}

function palm(a, x, y, s) {
  const {shape, group, curve, poly} = a
  group(x, y, 0, () => {
    shape(night, 'M-5 1 Q-16 -56 4 -97 L7 -96 Q-7 -57 4 0Z')
    curve('#9b493b', 1.7, 'M3 -91 Q-8 -45 -1 -4')
    for (let i = 0; i < 9; i++) {
      group(5, -94, -1.33 + i * .38, () => {
        shape(night, 'M-2 0 Q25 -19 48 5 L33 -2 38 4 25 -6 28 1 17 -4 21 1 7 -2 0 4Z')
        poly(night, 10, -4, 18, 3, 6, -2)
      }, i % 2 ? .78 : 1, (i % 2 ? .78 : 1) * (i < 5 ? 1 : -1))
    }
  }, s)
}

function plaza(a) {
  const {rect, poly, line, group, word, between, circle, glow, flare, vertical} = a
  rect(vertical(350, 490, '#be4326', night, night), 0, 350, 360, 200)
  poly(night, 0, 319, 100, 347, 126, 360, 219, 358, 360, 324, 360, 398, 0, 401)
  poly(scarlet, 0, 329, 151, 362, 146, 370, 0, 346)
  poly(gold, 360, 331, 187, 361, 360, 338)
  poly('#f6772a', 360, 341, 207, 363, 360, 344)
  for (let i = 0; i < 20; i++) {
    const x = i * 19
    const y = 370 - Math.abs(x - 180) * .09
    const h = 10 + Math.abs(x - 180) * .095
    rect('#d85127', x, y, 16, h)
    rect(i % 4 === 0 ? scarlet : gold, x + 1, y + 2, 11, h * .6)
    rect(cream, x + 1, y - 4, 16, 1.2)
    rect(night, x + 8, y + 1, 1, h)
  }
  group(75, 329, .19, () => {
    word('SUNDAZE', 0, -18, 118, 20, gold, {slant:.13,edges:[[night,4]]})
    word('MALL', 2, 5, 58, 7.6, cream, {track:2,edges:[[night,2.5]]})
  })
  palm(a, 343, 390, 1.23)
  palm(a, 6, 398, .79)
  for (const [x, y, u] of [[102,369,119],[273,375,257],[334,369,295]]) {
    line(night, 2.5, x + 3, 406, x, y - 32, u, y - 35)
    line(night, 5, u, y - 35, u + 10, y - 35)
    line(cream, 2.1, u, y - 33, u + 10, y - 33)
  }
  group(320, 286, -.09, () => {
    rect(night, -2, 0, 4, 97)
    rect(night, -16, -18, 32, 37)
    rect('#387779', -14, -16, 28, 33)
    word('P', 0, -12, 22, 23, cream)
  })
  for (let i = 0; i < 75; i++) {
    const x = between(-30, 372)
    const y = between(398, 475)
    line(i % 3 ? '#f17a333f' : '#ffd5609e', between(.35, 1.2), x, y, x + between(4, 57), y)
  }
  for (let i = -3; i <= 3; i++) poly('#ef792f', 179 + i * 16, 396, 181 + i * 16, 396, 184 + i * 107, 482, 178 + i * 104, 480)
  witness(a, 65, 410, 46, night, gold)
  witness(a, 47, 406, 33, night, gold)
  for (let i = 0; i < 35; i++) {
    const x = between(0, 350)
    const y = between(306, 431)
    line(i % 2 ? cream : gold, .9, x, y, x + between(1, 4), y + between(-5, 2))
  }
  circle(cream, 123, 363, 3)
  glow(123, 363, 55, '#ffbf3d')
  flare(cream, 123, 363, 19, 0, 2.3)
}

// Low-slung liftback seen just above street level.
export function liftback(a, trim = scarlet, ink = night, light = cream, glass = teal) {
  const {shape, poly, curve, line, oval, rect, circle, vertical, group, glow, flare} = a
  oval(ink, 0, 43, 133, 12)
  for (const [x,y,r] of [[-93,19,19],[-31,26,26],[93,26,22]]) {
    oval(ink, x, y, r * .84, r)
    oval(glass, x - 4, y, r * .45, r * .75)
    oval(ink, x - 4, y, r * .29, r * .55)
    oval(light, x - 4, y, r * .15, r * .31)
  }
  shape(trim, 'M-111 26 -111 -4 -104 -17 -76 -21 -44 -48 Q-4 -56 48 -48 L74 -15 106 -5 116 8 111 32 -9 40 -11 16 Q-27 -7 -45 10 L-51 33 -75 29 Q-78 -3 -93 0 Q-106 1 -106 26Z', ink, 3)
  poly(ink,-70,-19,-42,-45,48,-46,70,-13,-14,-13)
  poly(glass,-63,-23,-39,-41,-23,-42,-42,-22)
  poly(glass,-36,-21,-18,-43,-9,-43,-22,-18)
  poly(glass,-16,-17,-5,-43,45,-43,65,-16)
  poly('#82cbb0',-13,-20,-5,-42,23,-42,10,-36,45,-35,15,-32)
  poly(ink,12,-18,44,-36,31,-18)
  circle(ink, 45, -29, 6)
  oval(ink, 47, -20, 11, 5)
  poly(light,-55,-23,-44,-36,-49,-24)
  line(light,1.8,-64,-35,-43,-48,46,-48,59,-32)
  poly(ink,-113,-13,-118,-22,-89,-19,-87,-16,-106,-16,-105,-10)
  poly(light,-107,-10,-62,-17,-12,-11,-40,-11)
  poly('#641828',-109,-4,-83,-6,-25,-5,-1,-2,-46,-1,-76,20,-80,5,-95,-2)
  curve(ink,1.4,'M-59 -13 -65 19 -48 21 M-14 -12 -27 -5 -23 3 M-70 -8 -61 -8')
  oval(ink,-21,-15,9,4)
  line(light,1,-28,-16,-23,-17)
  poly(light,-7,-9,65,-12,96,-3,26,-5,6,-3)
  poly('#8f1d29',-6,0,108,0,118,17,109,35,-7,41,-8,22)
  poly(ink,-5,5,112,5,117,14,111,31,-6,35)
  line(trim,3,-6,20,114,18)
  line(trim,2,-2,30,111,25)
  line(light,1,-2,39,107,32)
  rect(light,41,23,27,8)
  line(ink,1,46,27,62,27)
  for (const x of [4,79]) {
    group(x,6,0, () => {
      poly(glass,-3,-8,19,-9,29,3,-2,6)
      rect(ink,-2,-6,31,17)
      rect(light,0,-5,27,13)
      rect(trim,20,-5,1,13)
      glow(12,3,39,'#ffcf55b5')
      flare('#fffdeb',13,2,9,.04,3.6)
    })
  }
  shape(vertical(34,52,trim + '78',trim + '00'),'M6 38 108 32 133 49 30 54Z')
}

export function jurassic(a) {
  const {rect,vertical,circle,glow,word,group,between,fade,poly} = a
  rect(vertical(0, 440, '#ffbb21', gold, '#ff9817', scarlet), 0, 0, 360, 540)
  rays(a, '#fff49830', 211, 309, 34, .27)
  glow(237, 282, 196, '#fff88d')
  circle('#fff2a6', 240, 280, 101)
  for (let i = 0; i < 29; i++) {
    const x = between(-70, 337)
    const y = between(165, 343)
    poly('#ffc62880',x,y,x+between(26,125),y-1,x+20,y+between(1,6))
  }
  fade(.25, () => dots(a, scarlet, 0, 0, 360, 80))
  beast(a)
  plaza(a)
  group(174, 419, -.071, () => liftback(a), 1.05)
  group(179, 73, -.039, () => {
    word('JURASSIC', 0, -53, 320, 50, night, {slant:.1,depth:[scarlet,1,5,3],edges:[[cream,4],[night,1.2]]})
    word('PARKING', -2, 6, 299, 43, night, {slant:.1,depth:[scarlet,2,4,3],edges:[[cream,4],[night,1.2]]})
    for (let i = 0; i < 3; i++) {
      const x = -125 + i * 11
      poly(gold, x,-12, x + 8,6, x + 7,11)
    }
  })
  rect(vertical(460, 493, '#13132200', night), 0, 460, 360, 80)
  word('VALIDATION ENDS AT EXTINCTION.', 180, 482, 298, 13.5, gold, {font:'condensed',track:1.4})
  billing(a, cream, scarlet)
}
