// Grand Theft Shopping Cart · attract mode for a quarter-powered mall racer.
import { PI, sin, cos, abs, mod, floor, noise, wave, pop, sequence, speed, rays, foil, PIXEL, MONO } from './ink.js'
import { gallery } from './security.js'

const ink = '#21123d', navy = '#1d2180', violet = '#7141de', blue = '#1669f0'
const red = '#ff2257', orange = '#ff6828', gold = '#ffdc23', white = '#fffce2', cyan = '#44f3ed'

function checks(p, t, y, s, color) {
  for (let i = -2; i < 640 / s + 2; i++) {
    p.box(color, i * s - mod(t * 58, 2 * s), y + (i & 1) * s, s + .5, s + .5)
  }
}

function wheel(p, t, bad) {
  p.line(ink, 13, [0, -35, -6, -3])
  p.oval(ink, 0, 0, 23)
  p.oval('#808cbd', 0, 0, 17)
  p.oval(gold, 0, 0, 12, 12, ink, 3)
  p.oval(ink, sin(t * 9) * 6, cos(t * 9) * 6, 4)
  if (bad) p.star('#fff265', -24, 12, 7 + 12 * wave(t * 15), 6, .35, t)
}

function shopper(p, t) {
  const { local, line, poly, oval } = p
  const skin = '#fd9860', hair = '#ff73ad'
  local(-32, -228 + 5 * sin(t * 8), 1, .18 + .06 * sin(t * 4), () => {
    poly('#0099b6', [-92, 65, [-84, -6, -25, -19], 25, -20, [67, 18, 72, 79]], ink, 7)
    poly(cyan, [-73, 9, -12, -15, 21, 5, 4, 52, -29, 44])
    for (let i = 0; i < 6; i++) oval('#ebffca', -36 + i * 17, 4 + sin(i * .53) * 18, 7, 7, ink, 2.5)
    poly(skin, [-75, -81, [7, -139, 64, -81], 71, -50, 91, -34, 71, -26, [70, 25, -4, 6], [-72, 0, -75, -81]], ink, 6)
    poly(hair, [-44, -35, [-74, -9, -122, -38], -98, -58, [-168, -64, -148, -102], [-174, -141, -115, -155], [-70, -187, -30, -146], [55, -184, 73, -111], [82, -74, 28, -73], 32, -96, [-6, -67, -40, -66]], ink, 7)
    line('#ffc8cb', 9, [-109, -130, [-78, -151, -45, -118]])
    line('#c42b87', 6, [-117, -89, [-54, -85, -43, -113]])
    oval(skin, -53, -40, 17, 19, ink, 4)
    oval(null, -54, -12, 13, 18, ink, 9)
    oval(null, -54, -12, 13, 18, gold, 5)
    line(ink, 11, [-42, -61, 66, -65])
    for (const [x, w] of [[-30, 73], [53, 47]]) {
      poly(ink, [x, -66, x + w, -72, [x + w * .6, -3, x + w * .24, -24]], gold, 5)
      poly(cyan, [x + w * .24, -60, x + w * .56, -63, x + w * .36, -32])
    }
    poly(white, [11, -17, [42, -8, 61, -20], [58, 4, 32, 0]], ink, 3)
    line(ink, 39, [-40, 24, 25, 39, 91, 14])
    line('#39ddd5', 28, [-40, 24, 25, 39, 91, 14])
    local(104, 13, 1, -.16 * sin(t * 4), () => {
      p.round('#af511f', -19, -133, 39, 191, 20, ink, 5)
      p.round('#ffb542', -17, -129, 32, 167, 16)
      for (let i = 0; i < 4; i++) line('#fdf4a6', 6, [-10, -98 + i * 25, 9, -109 + i * 25])
      p.round(skin, -30, -23, 53, 47, 14, ink, 5)
      line(ink, 3, [2, -3, 18, -3])
      line(ink, 3, [2, 8, 18, 8])
    })
  })
}

function buggy(p, t, ride = false) {
  const { line, round, oval, poly, local } = p
  for (const k of [-1, 1]) local(k * 104, -25 + (k > 0 ? 5 * sin(t * 26) : 0), 1, k * .12 + (k > 0 ? sin(t * 18) * .32 : 0), () => wheel(p, t, k > 0))
  local(0, sin(t * 17) * 2, 1, .015 * sin(t * 15), () => {
    const frame = [-173, -216, -126, -216, -93, -68, -123, -54, 126, -54]
    line(ink, 20, frame)
    line('#9ad5e5', 10, frame)
    round(red, -203, -227, 85, 26, 12, ink, 5)
    const basket = [-121, -193, 162, -193, 128, -84, -93, -66]
    poly(ride ? '#986adb' : '#2d3d90', basket, ink, 14)
    if (ride) shopper(p, t)
    p.clip(basket, () => {
      if (ride) {
        p.box('#34afcb', -123, -148, 280, 88)
        oval('#ff9138', 101, -145, 27)
        oval('#9fca38', 125, -114, 29)
      }
      for (let i = 0; i < 12; i++) line('#cdf8ee', 5, [-115 + i * 24, -199, -81 + i * 18, -62])
      for (let i = 0; i < 4; i++) line('#81ccdf', 6, [-127, -167 + i * 28, 161, -167 + i * 23])
    })
    poly(null, basket, '#9bbfce', 7)
    round('#fff6c2', -133, -205, 302, 20, 8, ink, 5)
    poly(red, [-65, -182, 74, -182, 62, -101, -52, -92], ink, 5)
    poly(gold, [-7, -178, 45, -178, 15, -147, 37, -147, -26, -91, -12, -132, -38, -132], ink, 4)
  })
}

function arcadeText(p, words, x, y, size, color, max = 539) {
  p.text(words, x + 2, y + 4, size, violet, max, PIXEL, ink, 7)
  p.text(words, x, y, size, color, max, PIXEL, ink, 5)
}

function choose(p, t, u) {
  p.wash(navy, blue, '#71bcff')
  rays(p, 320, 241, '#56ecfb54', 27, t * .14)
  checks(p, t, 0, 31, '#110c6973')
  checks(p, t, 418, 31, '#110c6973')
  arcadeText(p, 'SELECT YOUR RIDE', 320, 99, 29, white)
  p.oval(ink, 319, 325, 213, 48)
  p.oval('#4e3dc3', 319, 315, 211, 40, ink, 5)
  p.oval('#b7effb', 319, 300, 207, 39, ink, 6)
  p.oval('#687bcf', 321, 304, 151, 23)
  p.local(335, 319 + sin(t * 4) * 5, .766 + .047 * u, .06 * sin(t * 3), () => buggy(p, t))
  for (const k of [-1, 1]) {
    const x = 320 + k * (245 + 9 * sin(t * 5))
    p.poly(gold, [x - 20 * k, 161, x + 25 * k, 204, x - 20 * k, 247], ink, 6)
  }
  p.round(ink, 83, 365, 474, 83, 10, cyan, 4)
  p.text('’96 WOBBLER', 278, 404, 49, gold, 325)
  p.text('25¢', 483, 402, 44, cyan, 107, MONO)
  p.star(white, 180, 157, 24 * wave(t * 5) + 8, 4, .24, t)
}

function hud(p, score, stars) {
  p.round(ink, 259, 29, 156, 52, 7, cyan, 3)
  p.text(String(score).padStart(6, '0'), 336, 56, 22, white, 139, PIXEL)
  for (let i = 0; i < 5; i++) p.star(i < stars ? gold : '#524aa9', 440 + i * 38, 54, 19, 5, .54, .04, ink, 4)
}

function coin(p, x, y, scale, t) {
  p.local(x, y, scale * (.15 + .85 * abs(cos(t * 5))), 0, () => {
    p.oval(gold, 0, 0, 33, 33, ink, 4)
    p.oval('#ffa51c', 0, 0, 26, 26, '#fff797', 4)
    p.text('$', 0, -1, 43, white, 50, MONO, '#b84a1e', 3)
  }, scale)
}

function aisle(p, t, u) {
  const { box, line, poly, local } = p
  const x = 320 + 56 * sin(t * 1.8), ride = 320 + 55 * sin(t * 3.2)
  p.wash('#8ff7fd', '#a973f4', '#bed7fb')
  box('#b391ef', 0, 188, 640, 292)
  for (let i = -7; i <= 7; i++) {
    const a = i * 92
    poly(i % 2 ? '#ffe9c2' : '#7a83de', [x, 184, 320 + a, 480, 412 + a, 480])
  }
  const turn = t * .39
  for (let i = 0; i < 10; i++) {
    const f = mod(turn + i * .1, 1) ** 3
    box('#5843a8', 0, 190 + 305 * f, 640, 1 + 6 * f)
    box(white, x - 260 * f, 154 - f * 162, 520 * f, 11 * f)
  }
  // Side bays share the same perspective projection as the tiled floor.
  for (let j = 0; j < 10; j++) {
    const v = j * .1 + mod(turn, .1), f = .035 + v * v, g = .035 + (v + .1) ** 2
    for (const k of [-1, 1]) {
      const a = x + k * 351 * f, b = x + k * 351 * g
      const c = (j - floor(turn * 10) + 100) % 3
      poly(['#723594', '#266ba8', '#b74a9e'][c], [a, 178 - 360 * f, b, 178 - 360 * g, b, 179 + 234 * g, a, 179 + 234 * f], ink, 2)
      poly('#3c236a', [a, 178 - 180 * f, b, 178 - 180 * g, b, 180 + 199 * g, a, 180 + 199 * f])
      line([gold, '#75feef', '#ff6b44'][c], 2 + f * 22, [a, 178 - 263 * f, b, 178 - 263 * g])
      line('#a6e6ec', 2 + f * 9, [a, 168 - 122 * f, b, 168 - 122 * g])
      for (let i = 0; i < 3; i++) line(c === i ? red : '#f5c877', 3 + f * 14, [a, 184 + i * 41 * f, b, 184 + i * 41 * g])
    }
  }
  for (let i = 0; i < 5; i++) {
    const f = mod(turn * 1.1 + .2 * i, 1) ** 2
    const side = i % 2 ? -1 : 1
    coin(p, x + (side * 263 + 40 * sin(t * 3.2 + f)) * f, 166 + 198 * f, .23 + f * 1.12, t + i)
  }
  local(ride, 456 + 3 * sin(t * 27), 1, .073 * cos(t * 3.2), () => {
    p.oval('#21123d70', 0, -10, 146, 26)
    for (const k of [-1, 1]) local(k * 95, -25, 1, 0, () => wheel(p, t, false))
    poly('#4958ae', [-124, -144, 124, -144, 95, -41, -95, -41], ink, 7)
    for (let i = -5; i <= 5; i++) line('#9dddea', 4, [i * 22, -150, i * 17, -43])
    for (let i = 0; i < 4; i++) line('#b2f7ff', 4, [-115 + i * 5, -135 + i * 26, 115 - i * 5, -135 + i * 26])
    p.oval('#00abbd', 0, -134, 83, 52, ink, 6)
    for (let i = 0; i < 4; i++) p.oval('#ff77b6', cos(i * 1.7) * 36, -195 + sin(i * 1.7) * 20, 50, 44, ink, 5)
    p.line('#ff77b6', 51, [-30, -186, 28, -198])
    p.line('#ffb1db', 7, [-58, -225, [-39, -252, -11, -234]])
    p.round(red, -143, -141, 286, 25, 10, ink, 5)
    p.round(ink, -68, -105, 136, 55, 7, gold)
    p.text('P1', 0, -76, 30, white, 120, PIXEL)
  })
  hud(p, 250 * Math.min(12, floor(t * 3)), 1 + floor(u * 3))
  if (u < .61) arcadeText(p, 'GRAB THE LOOT!', 320, 118, 25, gold)
}

function buffer(p, t) {
  const { round, oval, box, line, poly } = p
  for (let i = 0; i < 8; i++) {
    const f = mod(i / 8 + t * .8, 1)
    oval('#b1f5ffcf', -65 - 123 * f, -21 - f * (73 + noise(i) * 104), 12 + 28 * noise(i), 12 + 28 * noise(i), white, 3)
  }
  round('#69578c', -113, -57, 237, 64, 25, ink, 6)
  for (let i = 0; i < 13; i++) box('#b4b3ce', -103 + mod(i * 16 + 316 * t, 203), -36, 7, 31)
  round(orange, -100, -124, 202, 81, 23, ink, 6)
  round('#ffcf2c', -83, -210, 167, 135, 42, ink, 7)
  round(red, -32, -252, 64, 46, 18, ink, 6)
  p.glow('#ff1845de', 0, -242, 55 + wave(t * 8) * 34)
  round(ink, -49, -180, 137, 53, 19)
  for (const k of [-1, 1]) {
    const x = 25 + k * 29
    poly(red, [x - 21 * k, -154, x + 20 * k, -170, x + 11 * k, -141, x - 11 * k, -141])
  }
  for (let i = 0; i < 7; i++) line(ink, 9, [-73 + i * 23, -97, -86 + i * 23, -78])
  round(ink, -118, -60, 242, 23, 8)
}

function evade(p, t, u) {
  gallery(p, t * 698, 322, false)
  speed(p, t, '#fff5bd99', 19, 94, 392)
  p.oval('#6f246a77', 444, 415, 174, 16)
  p.local(77 + 55 * u + 29 * sin(t * 4), 390, .92, -.09 + .04 * cos(t * 7), () => buffer(p, t))
  p.local(444 + 24 * sin(t * 3), 414, .783 + .019 * u, -.10 * wave(t * 5), () => buggy(p, t, true))
  hud(p, 3000 + 100 * floor(t), 4)
  arcadeText(p, 'EVADE THE BUFFER!', 320, 440, 24, gold)
}

function fountain(p, t, u) {
  const { box, poly, line, oval, local } = p
  p.wash(blue, '#83f2fd', '#fff2a5')
  rays(p, 320, 197, '#fff7c259', 20, .12 * t)
  for (let i = 0; i < 6; i++) {
    const x = i * 139 - 26 - u * 79
    box('#b7abc9', x, 183, 32, 265, ink, 4)
    box(white, x + 6, 184, 10, 256)
  }
  box(navy, 0, 345, 640, 140)
  checks(p, t, 355, 62, '#4d4da8')
  const x = 369 - u * 92
  for (const k of [-1, 1]) {
    const stream = [x, 355, [x + k * 64, 56, x + k * 202, 207, x + k * 187, 402]]
    line('#119bdd', 27, stream)
    line(cyan, 18, stream)
    line('#dbfff3', 6, stream)
    for (let i = 0; i < 16; i++) {
      const v = mod(i * .31 + t * 1.29, 1)
      oval(cyan, x + k * (43 + v * 176), 113 + 229 * v * v + noise(i) * 81, 5, 10)
    }
  }
  p.round('#3b85bc', x - 226, 358, 452, 89, 35, ink, 7)
  oval(cyan, x, 369, 226, 31, ink, 6)
  // The fountain mime, still waiting for his cut.
  local(x, 320 + 6 * sin(t * 3), .8, -.07, () => {
    p.round(ink, -51, -12, 102, 77, 22)
    for (let i = 0; i < 3; i++) box(white, -46, 7 + i * 20, 92, 10)
    for (const k of [-1, 1]) {
      line(ink, 21, [k * 41, 11, k * 80, 21, k * 99, -20 - wave(9 * t) * 19])
      oval(white, k * 100, -28 - wave(9 * t) * 19, 19, 23, ink, 5)
    }
    oval(white, 0, -49, 49, 55, ink, 5)
    for (const k of [-1, 1]) {
      oval(ink, k * 19, -56, 6, 12)
      line(ink, 4, [k * 19, -74, k * 19, -39])
    }
    oval(red, 0, -20, 10, 12)
    oval(ink, -10, -95, 55, 18)
    p.round(red, -50, -15, 102, 16, 7, ink, 4)
  })
  poly(orange, [-10, 422, 145 - u * 181, 286, 155 - u * 181, 480, -10, 480], ink, 6)
  const fly = sin(PI * u)
  local(-26 + u * 761, 362 - fly * 109, .578 - .142 * fly, -.51 + u * .82, () => buggy(p, t, true))
  if (u > .23 && u < .74) coin(p, x + 114 - (u - .23) * 133, 159 + (u - .23) ** 2 * 621, .78, t)
  hud(p, 3500 + (u > .57 ? 2500 : 0), 5)
  arcadeText(p, u < .57 ? 'PAY THE MIME!' : '+2500 STYLE', 320, 420, 26, gold)
}

function checkout(p, t, u) {
  p.wash('#fc3874', '#ff6a22', '#ffce22')
  rays(p, 320, 231, '#fff38b80', 24, t * .22)
  for (let i = 0; i < 21; i++) {
    const x = 320 + cos(i * 1.84) * (234 + noise(i) * 108)
    const y = mod(noise(i * 3) * 562 + t * 103, 580) - 40
    p.local(x + 24 * sin(t * 5 + i), y, .61 + .41 * noise(i * 7), i + t * 3, () => {
      if (i % 2) {
        p.round(blue, -20, -38, 40, 76, 6, ink, 4)
        p.box(white, -19, -24, 38, 13)
        p.poly(gold, [-15, 14, 13, -5, 4, 25])
      } else {
        p.oval('#fb3955', 0, 0, 31, 32, ink)
        p.oval('#ffba9b', 8, -13, 8)
        p.poly('#61d04a', [0, -25, [-3, -56, -32, -46], [-28, -17, 0, -25]], ink, 3)
      }
    })
  }
  p.local(329, 353, .743, -.2 + .09 * sin(t * 4), () => buggy(p, t, true))
  p.local(320, 352, .74 + .26 * pop(t * 3), -.06, () => {
    p.round(ink, -230, -84, 460, 165, 15, white, 6)
    p.text('STUNT BONUS', 0, -41, 29, cyan, 420, PIXEL)
    p.text('3¢ OFF!', 0, 27, 97, gold, 394)
  })
  p.star(white, 516, 263, 15 + 20 * wave(t * 7), 4, .21, t)
}

function cartTitle(p, t, u) {
  p.wash('#14209c', '#7634dc', '#390779')
  rays(p, 356, 239, '#cb53ef4d', 29, -.06 * t)
  checks(p, t, 0, 27, '#11134d')
  checks(p, t, 426, 27, '#11134d')
  p.local(316, 215, .98 + .047 * u, -.085, () => {
    p.c.transform(1, 0, -.107, 1, 0, 0)
    p.star(orange, 10, -17, 213, 16, .7, .09 * sin(t * 4), ink, 8)
    foil(p, 'GRAND THEFT', -6, -99, 95, white, 511, ink, '#cf2b64', 8)
    foil(p, 'SHOPPING', 0, -3, 120, gold, 545, ink, orange, 8)
    foil(p, 'CART', 0, 104, 135, cyan, 310, ink, blue)
    for (const k of [-1, 1]) {
      for (let i = 0; i < 3; i++) p.line(gold, 8, [175 * k, 89 + i * 21, (236 - i * 17) * k, 89 + i * 21])
      p.star(white, k * 244, -32, 12 + wave(t * 4 + k) ** 5 * 30, 4, .19, .4 * t)
    }
  })
  arcadeText(p, 'INSERT QUARTER', 320, 414, 21, white)
}

const cuts = [[3.5, choose], [7.86, aisle], [11.97, evade], [16.08, fountain], [19.62, checkout], [24, cartTitle]]
export const cart = (p, t) => sequence(p, t, cuts)
