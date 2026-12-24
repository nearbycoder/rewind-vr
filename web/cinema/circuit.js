// Blood Circuit · hard-edged night animation in vermilion and electric blue.
import { PI, sin, cos, mod, floor, noise, ease, mix, blink, wave, sequence, caption, speed, MONO, BOLD } from './ink.js'

const black = '#06061b', ink = '#100a2d', iris = '#323071', blue = '#234ee1'
const acid = '#47faff', ice = '#dcffff', red = '#ff123f', coral = '#ff6565', maroon = '#8c123f'

function pulse(p, x, y, s, color) {
  p.local(x, y, s, 0, () => {
    const path = [-169, 0, -85, 0, -65, -21, -45, 28, -20, -91, 10, 68, 33, -12, 50, 0, 172, 0]
    p.line(color + '48', 18, path)
    p.line(color, 6, path)
  })
}

function heart(p, x, y, s, fill) {
  p.local(x, y, s, 0, () => {
    const shape = [0, 63, -65, 6, [-115, -52, -37, -108, 0, -48], [50, -107, 110, -43, 62, 8]]
    p.poly(fill, shape, red, 9)
    p.poly(null, shape, '#ffbdac', 2)
    pulse(p, 0, -6, .48, ice)
  })
}

export function rain(p, t, lean = .34, count = 73) {
  for (let i = 0; i < count; i++) {
    const length = 14 + noise(i * 3) * 27, v = t * (440 + noise(i) * 314)
    const x = mod(i * 149 - v * lean, 828) - 54
    const y = mod(noise(i * 11) * 580 + v, 580) - 54
    p.line(i % 4 ? '#d3ffff4a' : '#66ceff66', i % 3 ? 1 : 2, [x, y, x - length * lean, y + length])
  }
}

// Two wrapped rows of towers. Each retains its lights as the camera tracks.
function district(p, d, horizon = 360, tall = 1) {
  const { box, line, poly, oval } = p
  for (let layer = 0; layer < 2; layer++) {
    const w = 58 + 49 * layer
    const m = layer ? 9 : 15
    for (let i = 0; i < m; i++) {
      const n = i + layer * 21
      const x = mod(i * w - d * (layer ? .71 : .18), w * m) - w
      const h = (89 + noise(n * 49) * (layer ? 173 : 241)) * tall
      const y = horizon - h
      const color = layer ? black : '#292565'
      const edge = layer ? '#211542' : '#43247a'
      const beam = n % 2 ? '#e42869' : '#1a82c4'
      box(color, x, y, w + 2, h + 2)
      box(edge, x, y, 9 + layer * 15, h)
      poly(color, [x + 12, y, x + 22, y - 11, x + w - 5, y - 10, x + w - 5, y + 3])
      line(color, 4, [x + w - 11, y, x + w - 11, y - 28])
      oval(beam, x + w - 11, y - 28, 2.3)
      for (let j = 0; j < 6; j++) {
        const yy = y + h * (.07 + j * .14)
        box(j % 2 ? '#53408e' : '#235c99', x + (layer ? 29 : 13), yy, w * .35, 3)
        if ((j + n) % 3) box(beam, x + w * .71, yy, w * .18, 4)
      }
      if (layer) {
        box(beam, x + 6, y + 4, 5, h * .8)
        box(beam, x + 16, y + h * .3, 2, h * .5)
        if (n % 2) {
          box('#0c143b', x + 38, y + 26, 61, 68, '#fa3772', 2)
          heart(p, x + 68, y + 62, .29, '#be143c')
        }
      }
    }
  }
}

function city(p, t, u) {
  p.wash('#090b35', '#71247a', '#fc174d', '#1d0e44')
  p.zoom(317, 161, 1 + u * .15, () => {
    p.oval('#ff3b5a', 318, 184, 167)
    p.glow('#ff4e5596', 319, 188, 236)
    district(p, t * 43, 389, .84)
    p.poly(black, [171, 369, 199, 74, 239, 74, 239, 32, 396, 32, 396, 74, 435, 74, 456, 369])
    for (const k of [-1, 1]) {
      p.line(blue, 5, [318 + 122 * k, 316, 318 + 106 * k, 94, 318 + 85 * k, 94])
      p.box('#712651', 312 + 59 * k, 12, 12, 28)
      p.oval(red, 318 + 59 * k, 13, 5)
      for (let i = 0; i < 6; i++) p.box('#18367b', 288 + 61 * k, 272 + i * 11, 57, 4)
    }
    p.glow('#ff123f8c', 319, 135, 151)
    heart(p, 319, 144, 1.05 + .08 * wave(t * 10) ** 4, '#550734')
    p.box('#1c1135', 189, 222, 259, 61, red, 4)
    p.text('LIFE FOR RENT', 319, 252, 38, '#ffbfad', 237, BOLD)
    p.box(ink, 0, 358, 640, 148)
    for (let i = 0; i < 22; i++) {
      const x = mod(123 * i - 127 * t, 710) - 41
      p.poly(i % 3 ? '#662257' : '#15467a', [x, 368, x + 10, 358, x + 79, 480, x + 72, 480])
    }
    p.box('#be1f56', 0, 341, 640, 7)
    for (let i = 0; i < 8; i++) p.box(black, mod(i * 122 - t * 269, 976) - 89, 317, 15, 64)
    p.box(black, 0, 312, 640, 14)
    p.box('#4777f9', 0, 312, 640, 3)
  })
  rain(p, t, .47)
  caption(p, 'EVERY HEARTBEAT COSTS.', ice, 419, 40)
}

function heist(p, t, u) {
  const stolen = ease(t, 1.27, 1.61)
  p.wash('#0b113f', '#462781', '#ff284f')
  speed(p, t * .46, '#ffb47879')
  p.local(313, 226, 1 + .19 * u, -.175 + .114 * u + .012 * sin(t * 13), () => {
    p.poly(black, [-493, -153, 449, -112, 466, 86, -465, 164])
    p.poly('#5a2452', [-491, -106, 440, -102, 441, -59, 134, -51, 85, -39, -243, -51, -430, 6])
    for (const k of [-1, 1]) {
      p.box(iris, k * 136 - 25, -143, 57, 281, ink, 7)
      p.line(red, 10, [k * 166, 53, k * 264, 46, k * 291, 9, k * 418, 15])
      p.line('#ffb5be', 2, [k * 166, 53, k * 264, 46, k * 291, 9, k * 418, 15])
    }
    p.poly('#34376f', [-231, -92, -197, -122, 186, -122, 226, -88, 226, 87, 189, 119, -201, 119, -231, 83], black, 9)
    p.line('#74bcff', 4, [-219, 19, -219, -89, -192, -110, 180, -110])
    p.round(black, -204, -95, 407, 184, 8, '#13132e', 7)
    p.text(stolen > .5 ? 'CREDIT STOLEN' : 'LIFE REMAINING', 0, -55, 31, ice, 326, MONO)
    const price = '00:00:0' + (3 - floor(t))
    p.text(stolen > .5 ? '+99 YEARS' : price, 0, 6, 71, stolen > .5 ? acid : '#ff4460', 365, MONO)
    for (let i = 0; i < 19; i++) p.box(i < 2 + 17 * stolen ? (stolen > .5 ? acid : red) : '#3c2144', -170 + i * 18, 52, 13, 18)
    if (stolen > 0) p.glow('#00fffc2c', 0, 0, 207)
    const push = ease(t, .51, 1.24) - ease(t, 1.41, 2.06)
    p.local(168, 245 - push * 217, 1, .31, () => {
      p.poly(ink, [-44, 296, -40, 32, [-28, -16, 25, -12, 36, 13], 51, 127, 86, 187, 112, 312], black, 8)
      p.poly('#423064', [-37, 32, [-3, -21, 31, 19], 12, 68, -39, 59])
      p.line(coral, 6, [-32, 76, -17, 176, 42, 194])
    })
  })
}

function portrait(p, t, u) {
  const { line, box, poly, oval } = p
  p.wash('#0f1242', red, '#fe5c79')
  speed(p, t * 1.4, '#ffe38eb8', 33)
  p.local(300 - 19 * u, 225, 1 + .23 * u, -.138 + .04 * sin(t * 3), () => {
    poly(black, [-459,-208, -74,-187, 35,-158, -51,-114, -368,-75, -130,-71, -185,84, -92,207, -470,286])
    for (let i = 0; i < 7; i++) {
      const y = -199 + i * 48
      poly(i % 2 ? '#221954' : '#421756', [-36, y, -436, y + sin(t * 8 + i) * 70, -55, y + 34])
    }
    poly('#46184f', [-177, -73, 57, -207, 148, -84, 61, 112, 52, 237, -202, 240], black, 10)
    poly('#c14a62', [-96,-49, [41,-257, 174,-96], 182,-29, 225,29, 194,48, 196,78, 171,136, [157,170, 69,136], -17,88, -49,36], black, 8)
    poly('#fd9b78', [44,-93, 159,-99, 174,-32, 216,27, 184,41, 186,75, 167,126, [144,157, 86,132], 38,77, -5,2])
    poly(maroon, [127,42, 181,44, 185,52, 146,64, 110,60])
    line(black, 5, [142, 84, 183, 79])
    poly('#fff3c9', [151, 88, 177, 84, 168, 92])
    poly('#321544', [19,-78, [96,-40, 165,-45], 114,-34, 63,-45])
    const eye = [59,-18, [112,-45, 158,-30], [148,7, 123,20], [77,22, 59,-18]]
    p.local(0, -7 * (1 - blink(t)), 1, 0, () => {
      poly(ice, eye, black, 8)
      p.clip(eye, () => {
        oval(black, 127, -9, 29, 35)
        oval(red, 130, -9, 21, 26)
        oval(black, 136, -10, 11, 20)
        oval(ice, 122, -21, 8)
        line(ice, 3, [87, -3, 110, -3, 116, -14, 122, 6, 132, -5, 152, -4])
      })
    }, blink(t))
    line(maroon, 4, [81, 21, 114, 31, 133, 29])
    poly(black, [-201,-65, [-227,-198, -95,-272, 35,-248], [138,-249, 191,-171, 231,-66], 140,-145, 158,-78, 61,-131, [56,-38, -10,57], -3,-50, -65,37, -125,54])
    poly('#371f65', [-192,-123, [-154,-256, -13,-231], [109,-226, 164,-153], 41,-188, 91,-155, 17,-171, -54,-79, -53,-135, -124,-47])
    poly('#3d5fc5', [-161,-170, [-46,-258, 75,-201], [-40,-219, -85,-155], -83,-186, -149,-132])
    line(red, 6, [-75, 4, [-26, -121, 57, -126]])
    oval(black, -101, -1, 91, 103, '#247ce8', 6)
    oval('#30254e', -101, -1, 79, 92, black, 7)
    oval('#180b36', -101, -1, 59, 72, red, 6)
    pulse(p, -101, -2, .31, '#fa2243')
    poly('#1f1440', [-162, 39, -61, 66, 72, 178, 190, 107, 249, 285, -279, 300], black, 9)
    poly('#b2073b', [-447, 115 - 41 * sin(t * 10), [-165, 159, -95, 93], [-12, 158, 130, 178], 29, 212, -152, 189, -463, 234])
    line(coral, 7, [-369, 146, -155, 166, -85, 154, 26, 185])
    for (let i = 0; i < 6; i++) box('#163a7e', -144 + i * 16, 219 - i * 4, 10, 27)
  })
  rain(p, t, 1.73, 26)
  caption(p, 'SHE TOOK A LIFETIME.', ice)
}

// The pedal crank drives both feet. Solve a two-link knee so the legs retain
// their length through the entire rotation, even during the bridge jump.
function courier(p, t, tuck) {
  const { poly, line, oval, local, round } = p
  const crank = t * 10
  const hipX = -54, hipY = -178 - tuck * 8 + sin(crank * 2) * 4
  function leg(dir) {
    const x = -12 + dir * 33 * cos(crank), y = -60 + dir * 33 * sin(crank)
    const dx = x - hipX, dy = y - hipY, d = Math.hypot(dx, dy)
    const h = Math.sqrt(Math.max(0, 91 * 91 - d * d * .25))
    const kx = (x + hipX) / 2 + h * dy / d, ky = (y + hipY) / 2 - h * dx / d
    const path = [hipX, hipY, kx, ky, x - 2, y - 7]
    line(black, 38, [hipX, hipY, kx, ky])
    line(black, 30, path)
    line(dir > 0 ? '#43356e' : '#22173c', 21, path)
    line(dir > 0 ? coral : maroon, 4, [hipX, hipY - 5, kx + 4, ky, x + 6, y - 13])
    oval(black, kx, ky, 14)
    oval(blue, kx, ky, 9)
    poly(dir > 0 ? ice : '#8b76a6', [x - 18, y - 16, x + 7, y - 15, x + 30, y - 6, x + 28, y + 3, x - 17, y + 3], black, 5)
  }
  leg(-1)
  for (const k of [-1, 1]) {
    local(123 * k, -74, 1, crank * 1.72, () => {
      oval(null, 0, 0, 73, 73, black, 23)
      oval(null, 0, 0, 76, 76, red, 5)
      oval(null, 0, 0, 65, 65, '#1979bc', 4)
      for (let i = 0; i < 4; i++) {
        const a = i * PI / 2
        poly('#263071', [6 * sin(a), 7 * cos(a), 65 * cos(a - .18), 65 * sin(a - .18), 63 * cos(a), 63 * sin(a), -13 * sin(a), 13 * cos(a)])
      }
      oval(black, 0, 0, 17)
      oval(acid, 0, 0, 8)
    })
  }
  const frame = [-123, -74, -54, -166, -12, -60, -123, -74, -12, -60, 89, -174, 123, -74, 89, -174, -54, -166]
  line(black, 19, frame)
  line('#c71d50', 10, frame)
  line('#ff93a0', 3, [-131, -75, -56, -170, 90, -179, 122, -78])
  line(black, 13, [88, -166, 91, -204, 127, -202, 136, -184])
  line(ice, 5, [88, -199, 127, -203])
  line(black, 12, [-77, -172, -28, -172])
  oval(black, -12, -60, 26, 26, '#c23b6a', 5)
  line('#e15a71', 7, [-12 - 33 * cos(crank), -60 - 33 * sin(crank), -12 + 33 * cos(crank), -60 + 33 * sin(crank)])
  local(hipX, hipY, 1, .1 + .14 * tuck, () => {
    poly('#23183f', [-16, 4, [-41, -29, 32, -103, 86, -99], 126, -66, 106, -29, [72, -40, 21, -1, 12, 10]], black, 8)
    poly('#2840a0', [4, -27, [26, -65, 84, -92], 55, -61, 69, -56, 28, -48])
    local(25, -86, 1, -.79, () => {
      round(ink, -52, -37, 115, 57, 9, black, 7)
      round(maroon, -46, -33, 102, 47, 6, red, 3)
      pulse(p, 4, -8, .24, ice)
    })
    poly('#fb1740', [102, -85, 94, -119, [20, -125, -65, -87, -186, -109 + 27 * sin(t * 9)], -97, -139 + 26 * sin(t * 9 + 1), [13, -132, 76, -179, 122, -109], 125, -85], black, 5)
    poly('#ff8c7c', [97, -133, 145, -149, 168, -109, 154, -75, 133, -74, 111, -91], black, 5)
    poly(black, [82, -123, [82, -167, 128, -175], [162, -177, 177, -121], 147, -139, 141, -114, 121, -89, 78, -95, 99, -115, 61, -98])
    line('#3a5bce', 5, [92, -139, [127, -186, 162, -142]])
    line(black, 9, [123, -121, 166, -119])
    line(acid, 4, [137, -122, 165, -117])
    oval(ink, 113, -120, 19, 21, red, 4)
  })
  leg(1)
  const arm = [43, hipY - 58 + 14 * tuck, 70, -185 + 7 * tuck, 113, -202]
  line(black, 29, arm)
  line('#452049', 18, arm)
  line(red, 8, arm)
  line('#ffddd5', 3, arm)
  oval(ink, 115, -203, 14)
  p.glow('#ff1e4299', 58, -212, 67)
  p.glow('#55ffff9a', 138, -173, 58)
}

function drone(p, x, y, t) {
  p.local(x, y, 1, .12 * sin(t * 6), () => {
    p.poly('#352761', [-77, -21, 71, -21, 42, 10, -16, 22, -54, 12], black, 8)
    for (const k of [-1, 1]) {
      p.oval(black, k * 54, -21, 40, 12, '#7d6999', 5)
      p.oval(red, k * 54, -21, 10 + 20 * wave(t * 25), 5)
    }
    p.oval(black, 11, 11, 37, 29)
    p.oval(red, 22, 14, 16, 16, coral, 3)
    p.glow('#f3145ea2', 22, 14, 51)
  })
}

function pursuit(p, t, u) {
  p.wash('#1a164c', '#a51d69', '#ff5e48')
  district(p, t * 372, 337)
  p.box('#161439', 0, 340, 640, 144)
  p.box(red, 0, 334, 640, 5)
  p.box('#914079', 0, 353, 640, 9)
  p.box('#436de0', 0, 430, 640, 4)
  for (let i = 0; i < 6; i++) p.box('#e53177', mod(i * 169 - 1024 * t, 1014) - 154, 444, 124, 7)
  speed(p, t, '#ff919b88', 22, 31, 453)
  const x = 327 + u * 69 + 31 * sin(t * 3)
  const dx = 109 + 36 * sin(t * 2), dy = 116 + 38 * sin(t * 4)
  const f = mod(t * 1.23, 1), target = x - 148 - 88 * f
  drone(p, dx, dy, t)
  if (f < .65) {
    const beam = [dx + 22, dy + 14, target, 407]
    p.line('#ff1b5561', 17, beam)
    p.line(red, 6, beam)
    p.line('#fff0e0', 2, beam)
    for (let i = 0; i < 20; i++) {
      const r = mod(i / 20 + t * 6, 1), k = i % 3 ? -1 : 1
      p.line(i % 2 ? '#fff5bb' : coral, 3, [target + 90 * r * k, 407 - r * 93 * noise(i), target + 117 * r * k, 407 - r * 122 * noise(i)])
    }
  }
  p.oval('#040413a6', x, 413, 218, 18)
  p.local(x, 407 + 2 * cos(t * 11), .95 + .13 * u, -.023, () => courier(p, t, wave(t * 4)))
  rain(p, t, 2.8)
  for (let i = 0; i < 3; i++) {
    const bx = mod(i * 425 - 1712 * t, 1275) - 302
    p.poly(black, [bx, 379, bx + 18, 379, bx - 18, 480, bx - 37, 480])
  }
  p.box(black, 0, 389, 640, 10)
  p.box('#3b57cd', 0, 389, 640, 3)
}

function border(p, t, u) {
  const { line, box, poly } = p
  p.wash('#09061b', '#d42358', '#171452')
  const x = 320 + 39 * sin(t * 2)
  p.oval('#ff5153', x, 185, 119)
  district(p, 36 * t, 251, .42)
  poly('#100c31', [0, 480, 0, 366, x, 213, 640, 355, 640, 480])
  for (const k of [-1, 1]) {
    line(blue, 6, [x, 217, x + 474 * k, 449])
    line('#ff436b', 5, [x, 224, x + 284 * k, 480])
    poly(black, [0, 0, 640, 0, 640, 20, 0, 20])
    for (let i = 0; i < 6; i++) {
      const f = mod(i / 6 + t * .85, 1) ** 3, xx = x + k * (38 + 576 * f)
      const y = 228 + 328 * f
      box('#251b55', xx, 95 - 480 * f, 12 + 34 * f, y - 95 + 480 * f)
      line('#cf235a', 2 + 8 * f, [xx, 120 - f * 462, xx, y])
      line('#fa4977', 2 + 6 * f, [x + k * 60 * f, 226 + 266 * f, x + k * 90 * f, 225 + 347 * f])
    }
  }
  const zoom = .68 + u ** 3 * 1.68
  p.local(x, 218, zoom, 0, () => {
    for (const k of [-1, 1]) box(black, k * 155 - 12, -140, 26, 222)
    p.round(black, -172, -169, 344, 88, 6, red, 5)
    p.text('BORDER', 0, -125, 55, '#ffebd7', 290, MONO)
    for (let i = 0; i < 3; i++) {
      const y = -41 + i * 48 - ease(u, .74, 1) * (i < 2 ? 94 : -144)
      line('#ff164b72', 17, [-151, y, 152, y])
      line(red, 8, [-151, y, 152, y])
      line('#fff0eb', 2.5, [-151, y, 152, y])
    }
  })
  rain(p, t, .78)
  p.text('PULSE ' + floor(171 + u * 47), 320, 407, 40, ice, 340, MONO, black, 8)
}

function escape(p, t, u) {
  p.wash('#070a2c', '#901752', '#ff3461')
  p.oval(p.grad(0, 0, 0, 430, '#ff1746', '#fe8554'), 327, 237, 216 + u * 27)
  p.glow('#ff525463', 320, 211, 311)
  district(p, 193 * t, 484, .39)
  const x = mix(134, 544, u), y = 432 - sin(PI * u) * 74
  for (let i = 0; i < 49; i++) {
    const r = mod(i * .235 + t * .91, 1)
    const px = x - 89 - 399 * r
    const py = y - 16 - r * 251 * noise(i) + 92 * r ** 2
    p.poly(i % 2 ? '#fffbbd' : red, [px, py, px - 42 * noise(i + 7), py - 16, px + 23, py + 18])
  }
  p.local(x, y, 1.01 + .04 * u, -.33 + .59 * u, () => courier(p, t * .31, .81))
  speed(p, t * .54, '#ff85945e', 17)
  caption(p, 'NO SECOND CHANCES.', ice, 431)
}

function circuitTitle(p, t, u) {
  p.wash('#08071c', '#1c0c31', '#070516')
  p.glow('#ae0a47aa', 312, 225, 319)
  for (let i = 0; i < 8; i++) p.line('#431b42', 2, [0, i * 59, 640, i * 59])
  p.local(320, 222, 1 + .043 * u, -.048, () => {
    p.c.transform(1, 0, -.15, 1, 0, 0)
    p.text('BLOOD', -1, -74, 153, '#381239', 471, undefined, black, 15)
    p.text('BLOOD', -3, -79, 153, p.grad(0, -141, 0, -28, '#ff8273', red, '#db003a'), 471)
    p.text('CIRCUIT', 1, 79, 141, '#243d9a', 518, undefined, black, 14)
    p.text('CIRCUIT', 0, 73, 141, p.grad(0, 24, 0, 135, '#77defe', '#fff7e7', '#8e9bdb'), 518)
    p.line(red, 5, [-390, 1, 394, 1])
    pulse(p, 3, 1, .8 + wave(9 * t) ** 8 * .19, red)
    p.glow('#ff826cf9', mod(t * 380, 803) - 408, 0, 57)
  })
  p.text('EVERY SECOND IS BORROWED.', 320, 418, 29, acid, 514, MONO, black, 4)
}

const cuts = [[3.4, city], [6.57, heist], [9.6, portrait], [13.89, pursuit], [16.52, border], [19.96, escape], [24, circuitTitle]]
export const circuit = (p, t) => sequence(p, t, cuts)
