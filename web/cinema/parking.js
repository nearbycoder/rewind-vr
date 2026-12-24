// Jurassic Parking · hot asphalt, cel-shaded reptiles and one very small car.
import { TAU, sin, cos, abs, mix, mod, ease, out, pop, blink, wave, noise, caption, sequence, speed, foil, MONO, SANS } from './ink.js'

const ink = '#301736', red = '#ed5334', peach = '#ff9850', plum = '#9a2544', tooth = '#fff7b6'

function palm(p, x, y, s, t, color, light) {
  const { poly, local, line } = p
  local(x, y, s, 0, () => {
    poly(color, [-9, 0, [3, -88, -28, -178], -19, -182, [18, -98, 10, 0]])
    line(light, 3, [-4, -12, [5, -90, -24, -166]])
    for (let i = 0; i < 7; i++) {
      local(-23, -176, 1 - .03 * i, -1.89 + i * .55 + .05 * sin(t * 2 + i), () => {
        poly(color, [0, 0, [44, -57, 103, 0], 74, -8, 76, -16, 64, -10, 50, -12, 49, -20, 41, -11, 25, -10, 21, -15, 20, -8])
        line(light, 2, [4, -4, [37, -38, 88, -9]])
      })
    }
  })
}

function sky(p, t) {
  const { wash, oval, poly, glow, box } = p
  wash('#ff685c', '#ffb454', '#fff39b', '#fd9881')
  glow('#fff271b0', 477, 127, 230)
  oval('#fffcaa', 477, 127, 83)
  for (let i = 0; i < 11; i++) {
    const y = i * 14 + 26, x = mod(924 - 9 * t + i * 218, 940) - 195
    poly('#fff1b588', [x, y, x + 50, y - 5, x + 70, y - 9, x + 97, y - 7, x + 139, y - 10, x + 199, y - 4])
  }
  poly('#d9665c', [-10, 211, 50, 167, 92, 188, 186, 138, 292, 183, 355, 159, 444, 204, 574, 133, 650, 187, 650, 310, -10, 310])
  box('#b04266', 0, 230, 640, 145)
}

function mall(p, x, y, s) {
  const { poly, line, box, text, local } = p
  local(x, y, s, 0, () => {
    box('#ee8670', -445, -115, 890, 123)
    box('#963b57', -451, -119, 902, 12)
    box('#ffebaa', -451, -123, 902, 7)
    for (let i = -6; i <= 6; i++) {
      const x = i * 68
      box('#493156', x - 30, -85, 60, 89)
      poly('#8d4770', [x - 30, -85, x + 30, -85, x - 30, -35])
      box('#ffd491', x - 33, -112, 6, 116)
      box('#ffc477', x - 28, -72, 56, 4)
    }
    poly('#ad3652', [-166, 0, -150, -142, -118, -142, -118, -165, 118, -165, 118, -142, 150, -142, 166, 0], '#6a2644')
    poly('#ffce88', [-155, -4, -137, -139, -108, -139, -108, -158, 108, -158, 108, -139, 137, -139, 155, -4])
    box('#553052', -106, -87, 212, 86)
    for (let i = -3; i <= 3; i++) {
      const x = i * 29
      box('#827299', x - 13, -81, 26, 80)
      line('#f1ccc9', 3, [x + 11, -72, x - 12, -48])
    }
    poly('#ed413b', [-114, -80, 114, -80, 132, -61, -132, -61], ink, 2)
    for (let i = -6; i <= 6; i++) box('#ffdb98', i * 19 - 4, -78, 9, 16)
    text('SUNVALE MALL', 1, -114, 43, '#ffeed0', 252, undefined, '#a02c4c', 8)
    poly('#ac2745', [-108,-55, 106,-55, 98,-20, -95,-20], ink, 2)
    text('COUPON DAY', 1, -38, 30, '#fff09d', 183)
    box('#ffdb94', -443, -4, 886, 7)
  })
}

function asphalt(p, d, horizon = 316) {
  const { box, grad, poly } = p
  box('#59325e', 0, horizon - 11, 640, 15)
  box('#ffb974', 0, horizon - 6, 640, 3)
  box(grad(0, horizon, 0, 480, '#6e3454', '#332141'), 0, horizon, 640, 480 - horizon)
  for (let i = 0; i < 7; i++) {
    const x = mod(i * 170 - d, 1190) - 270
    poly('#ffa773', [x + 16, horizon + 5, x + 24, horizon + 5, x + (x - 320) * .76, 454, x - 22 + (x - 320) * .76, 454])
  }
  box('#ea7e64', 0, 451, 640, 6)
  for (let i = 0; i < 27; i++) {
    const x = mod(i * 67 - d * 1.36, 749) - 77
    box('#e8999a55', x, 319 + noise(i) * 160, noise(i + 9) * 45, 2)
  }
}

function sauropod(p, x, y, s, t) {
  const { local, poly, line, oval } = p
  local(x, y, s, .07 * sin(t * 1.7), () => {
    poly('#007c85', [-145, 270, [-13, 195, -78, 66, -25, 2], 8, 2, [-35, 92, 66, 187, -12, 274]], ink, 5)
    poly('#a4e57e', [-19, 7, [-59, 80, 6, 169, -57, 223], -14, 207, [1, 142, -27, 55, 6, 7]])
    for (let i = 0; i < 5; i++) poly('#16435f', [-50 + i * 2, 61 + i * 26, -20 + i * 3, 71 + i * 26, -49 + i * 2, 76 + i * 26])
    poly('#20c092', [-40, 38, [-47, -26, -5, -31], [15, -32, 26, -13], [71, -19, 69, 16], [67, 39, 15, 34], -9, 39], ink, 5)
    line(ink, 4, [15, 19, [35, 23, 68, 10]])
    oval(tooth, 0, -7, 11, 13, ink, 3)
    oval(ink, 4, -5, 5, 8)
    oval(ink, 51, -4, 4, 3)
  })
}

function car(p, x, y, s, t, squash = 1, panic = false) {
  const { local, line, box, poly, oval, round, grad } = p
  local(x, y, s, 0, () => {
    oval('#190e37aa', 0, -4, 188, 19)
    for (const k of [-1, 1]) local(k * 99, -34, 1, t * 13, () => {
      oval(ink, 0, 0, 35)
      oval('#8886ae', 0, 0, 23, 23, '#131a33')
      oval('#d8f6e7', 0, 0, 17)
      for (let i = 0; i < 5; i++) oval('#403c66', cos(i * TAU / 5) * 12, sin(i * TAU / 5) * 12, 3.4)
      oval('#8780a8', 0, 0, 6)
    })
    local(0, sin(t * 24) * 1.8, 1, 0, () => {
      const body = [-157, -32, -160, -88, -120, -145, [2, -157, 48, -145], 109, -94, [165, -90, 170, -71], 167, -34, 140, -34, [134, -77, 100, -76], [61, -74, 58, -32], -57, -32, [-60, -75, -98, -76], [-137, -78, -141, -32]]
      poly(grad(0, -146, 0, -30, '#7afde3', '#0be0c4', '#016178'), body, ink, 6)
      poly('#205071', [-139, -94, -111, -135, -63, -136, -60, -95], ink, 4)
      poly('#76bbb8', [-129, -100, -109, -133, -86, -133, -105, -99])
      poly('#143758', [-47, -94, -49, -136, 38, -136, 91, -94], ink)
      round(ink, -24, -128, 17, 34, 6)
      oval('#fda373', 17, -111, 18, 18, ink, 3)
      poly('#6e2946', [-4, -109, -14, -131, 0, -126, 2, -137, 14, -130, [31, -136, 34, -119], 5, -118, 2, -108], ink, 3)
      poly('#dd2941', [-6,-126, [-3,-145,28,-140], 35,-128, 49,-125, 6,-122], ink, 3)
      box('#ffcf54', 4,-130,27,4)
      oval('#fffce0', 27, -113, 7, panic ? 8 : 4)
      oval(ink, 30, -113, 2.5)
      if (panic) oval(ink, 24, -99, 6, 5)
      poly('#98ffff90', [40, -131, 51, -121, 41, -98, 31, -98])
      line('#124363', 3, [-50, -92, -43, -44, 54, -44, 67, -90])
      line('#b9fdea', 4, [-145, -89, 103, -89, 154, -80])
      box('#164264', -33, -81, 24, 6)
      round('#197693', 60, -106, 30, 16, 6, ink, 3)
      round('#ffe992', 139, -75, 29, 17, 4, ink, 3)
      round('#fc3e50', -160, -81, 20, 27, 3, ink, 3)
      for (const k of [-1, 1]) round('#5b5381', k * 156 - 20, -47, 42, 17, 5, ink, 4)
    })
  }, s * squash)
}

// The jaw is hinged behind the cheek. Teeth move with the appropriate half.
function rexHead(p, t, gape, glare = 0) {
  const { poly, oval, line, local, grad } = p
  for (let i = 0; i < 5; i++) {
    const a = -2.85 + i * .37
    poly(plum, [-43 + cos(a - .22) * 83, -5 + sin(a - .22) * 82, -48 + cos(a) * 136, -10 + sin(a) * 128,
      -45 + cos(a + .25) * 77, -4 + sin(a + .25) * 80], ink, 5)
  }
  poly(ink, [-99, 48, 133, 7, 120 - 122 * gape * gape, 48 + 187 * gape, -80, 86])
  local(-78, 40, 1, gape, () => {
    poly('#cf3154', [13, 2, [112, -53, 160, -10], [188, -21, 208, 0], 208, 23, 30, 20], ink, 4)
    line('#ff7881', 5, [85, -16, [120, -26, 146, -15]])
    for (let i = 0; i < 8; i++) {
      const x = 51 + i * 22
      poly(tooth, [x, 11, x + 13, -11 - (i % 3) * 4, x + 19, 13], ink, 3)
    }
    poly('#ffa650', [-15, -12, [10, 22, 87, 9], 213, 1, [235, 30, 202, 45], [71, 74, 6, 52]], ink, 6)
    poly('#ffdd79', [10, 24, [127, 38, 215, 10], [211, 47, 95, 49], [31, 55, 10, 24]])
  })
  const face = [-102, 67, [-151, 33, -137, -79, -79, -95], [-27, -118, 10, -68], 45, -56, [91, -54, 122, -65], [168, -67, 170, -16],
    [181, 34, 143, 41], 21, 33, [-44, 20, -58, 50], [-68, 77, -102, 67]]
  poly(grad(0, -105, 0, 65, '#ffae52', red, '#d83938'), face, ink, 7)
  poly(plum, [-129, 6, [-143, -68, -78, -88], -69, -63, -92, -34, -57, -38, -68, -20, -37, -9, -88, 0, -60, 12, -83, 34, -74, 52, -108, 57])
  poly(ink, [-43, -53, [-26, -9, 11, -14], 19, -51])
  local(-10, -39, 1, 0, () => {
    oval('#ffec53', 0, 0, 21, 20, ink, 4)
    oval(ink, 7 + glare, 0, 5, 17)
    oval('#fffce0', 13 + glare, -7, 4)
  }, blink(t + .7))
  poly(peach, [-67, -60, [-50, -100, 0, -67], 30, -45, [6, -47, -6, -46], [-32, -59, -67, -60]], ink)
  poly('#ffbf60', [29, -48, [64, -45, 126, -57], [155, -55, 156, -26], 138, -34, 65, -28])
  oval(ink, 130, -30, 11, 7)
  line('#7d163b', 4, [88, -4, [110, -15, 137, -9]])
  for (let i = 0; i < 10; i++) {
    const x = -38 + i * 20
    const y = 26 + abs(i - 3) * 1.3
    poly(tooth, [x, y, x + 7, y + 16 + (i % 3) * 7, x + 19, y + 1], ink, 3)
  }
  line(ink, 5, [-70, 42, [-45, 14, 16, 26], [106, 41, 154, 31]])
  for (let i = 0; i < 9; i++) oval('#a72d39', 23 + noise(i + 7) * 112, noise(i + 3) * 23 - 7, 2 + i % 3)
}

function foot(p, x, y, s, angle, skin) {
  p.local(x, y, s, angle, () => {
    const footShape = [-36, -79, -51, -21, [-54, 1, -27, 3], 77, 2, [112, -22, 55, -39], 17, -43, 20, -84]
    p.poly(skin, footShape)
    p.line(ink, 5, footShape)
    p.poly('#9f184646', [-34, -72, -28, -27, 55, -15, 29, -3, -34, -2, [-50, -2, -48, -23]])
    for (let j = 0; j < 3; j++) {
      const x = 28 * j
      p.poly(tooth, [x, -5, [x - 2, -34, x + 18, -31], [x + 34, -27, x + 41, 2], x + 25, -3], ink, 4)
    }
    p.line(plum, 5, [-29, -53, 1, -43])
  })
}

function runner(p, x, y, s, t) {
  const { poly, line, local, oval } = p
  local(x, y, s, 0, () => {
    const phase = t * 11
    const bounce = -abs(sin(phase)) * 19
    function leg(k) {
      const skin = k === -1 ? '#95244a' : red
      const stride = cos(phase) * 70 * k
      const lift = Math.max(sin(phase) * k, 0) * 68
      const points = [-87, -135 + bounce, -41 + stride * .45, -89 + bounce - lift * .5, -91 + stride, -41 - lift]
      line(ink, 64, points)
      line(skin, 53, points)
      foot(p, -80 + stride, -6 - lift, .84, lift * .005, skin)
    }
    leg(-1)
    local(0, bounce, 1, 0, () => {
      poly(red, [-449, -235 + 24 * sin(phase / 2), [-318, -159, -263, -196, -144, -224],
        [-22, -255, 24, -212, 55, -292], 139, -237, [77, -91, -34, -98], [-143, -89, -198, -149, -265, -148], [-362, -146, -449, -235 + 24 * sin(phase / 2)]], ink, 7)
      poly('#ffac50', [-151, -155, [-45, -123, 41, -169, 105, -248], [84, -153, 12, -120], [-50, -83, -151, -155]])
      for (let i = 0; i < 5; i++) {
        const x = -213 + i * 38, y = -195 - 34 * sin((i + 1) / 3)
        poly(plum, [x, y, x + 23, y - 5, x + 42, y + 50])
      }
      local(117, -269, .83, .05 + .05 * sin(phase * .5), () => rexHead(p, t, .28 + wave(t * 5) * .44))
      const arm = [22, -165, 47, -143, 73, -158 + 6 * cos(phase)]
      line(ink, 22, arm)
      line(red, 13, arm)
      line(ink, 5, [75, arm[5], 88, arm[5] + 8, 81, arm[5] - 6])
    })
    oval(ink, -87, -143 + bounce, 52, 59)
    oval(red, -87, -143 + bounce, 47, 54)
    leg(1)
  })
}

function lastSpot(p, t, u) {
  p.zoom(273, 235, 1 + .09 * u, () => {
    sky(p, t)
    sauropod(p, 389 - t * 15, 139 - ease(u, .05, .7) * 69, 1.13, t)
    palm(p, 588 - t * 10, 266, 1, t, '#994355', '#dc704b')
    mall(p, 228 - t * 24, 312, 1)
    asphalt(p, t * 141)
    palm(p, 70 - t * 64, 313, 1.49, t, '#34213f', '#693d55')
    p.local(536 - t * 24, 322, 1, -.05, () => {
      p.box(ink, -7, -188, 14, 188)
      p.box('#dec197', -1, -187, 5, 187)
      p.round('#2a2650', -90, -217, 180, 128, 13, ink, 6)
      p.round('#10607d', -85, -212, 170, 66, 8, '#fff3c9', 3)
      p.text('PARKING', 0, -179, 40, '#fff6d1', 156)
      p.text('1 LEFT', 0, -118, 38, '#ffed70', 149, MONO)
      for (let i = -3; i < 4; i++) p.oval(i === Math.floor(mod(t * 8, 7) - 3) ? '#fff6be' : '#ec6e44', i * 23, -216, 4)
    })
    car(p, mix(167, 328, out(u * .99)), 429, 1.06, t)
  })
}

const mirror = [43, 142, [58, 83, 128, 78], 510, 55, [597, 52, 604, 133], 598, 326, [595, 370, 534, 371], 117, 356, [35, 352, 35, 284]]
function closer(p, t, u) {
  p.wash('#533758', '#fe7b58', '#ffba65')
  speed(p, t, '#ffdaa566')
  p.poly('#0c233f', [0, 310, 211, 301, 253, 480, 0, 480])
  p.poly('#0ea094', [0, 405, 640, 367, 640, 480, 0, 480], ink, 10)
  p.poly('#aaf6da', mirror, ink, 39)
  p.clip(mirror, () => {
    sky(p, t)
    mall(p, 301 - 58 * t, 315, .85)
    asphalt(p, t * 333)
    p.local(325 + sin(t * 5) * 15, 218 + sin(t * 12) * 13, .78 + .95 * ease(u, .1, .9), -.12, () => {
      p.poly(red, [-252, 202, -189, 18, 0, -7, -43, 242], ink, 6)
      rexHead(p, t + 1, .18 + .59 * wave(t * 4) + .1 * u, -7)
    })
    p.poly('#ffffff33', [126, 17, 185, 22, 56, 374, 0, 374])
    p.poly('#ffffff33', [212, 14, 233, 14, 100, 363, 81, 363])
    p.box('#28182fab', 0, 297, 640, 100)
    p.text('OBJECTS IN MIRROR MAY BE HUNGRY', 320, 326, 29, '#fff6de', 481, SANS)
  })
  p.poly(null, mirror, '#64e8cd', 8)
}

function chase(p, t, u) {
  sky(p, t)
  for (let i = -1; i < 2; i++) mall(p, 454 + i * 788 - mod(242 * t, 788), 299, .9)
  for (let i = 0; i < 2; i++) palm(p, mod(517 * i - 352 * t, 1034) - 173, 302, 1.41, t, '#633052', '#b74250')
  asphalt(p, t * 1130, 302)
  speed(p, t, '#ffdf916b', 16, 60, 354)
  const run = 82 + 76 * u + 22 * sin(t * 3.1)
  p.oval('#1b122dab', run - 50, 389, 200, 19)
  runner(p, run, 392, .87 + u * .13, t)
  for (let i = 0; i < 19; i++) {
    const f = mod(i * .171 + t * 1.9, 1)
    p.oval('#ffca87ae', 396 - 293 * f, 394 - f * (27 + noise(i) * 50), (1 - f) * (10 + 28 * noise(i)))
  }
  car(p, 464 + 40 * sin(t * 2) - 20 * u, 412, .95, t * 2, 1, true)
  caption(p, 'HE SAW IT FIRST.', '#ffe982', 433)
}

function stomp(p, t, u) {
  const hit = ease(t, 1.02, 1.29), settle = ease(t, 1.48, 1.69), lift = ease(t, 2.16, 3)
  const shake = t > 1.23 ? 17 * sin((t - 1.23) * 45) * Math.exp(-(t - 1.23) * 5) : 0
  sky(p, t)
  mall(p, 360, 312, 1.18)
  asphalt(p, 85 * out(t))
  p.local(320, 400 + shake, 1 + .1 * u, 0, () => {
    const carHeight = 1 - .77 * ease(t, 1.19, 1.32) + .07 * settle
    car(p, 0, 0, 1.32, Math.min(t, 1.27), carHeight, true)
    const y = -303 + 264 * hit - 602 * lift
    p.poly(red, [-182, y - 210, -219, y - 577, 43, y - 623, -5, y - 210], ink, 10)
    for (let i = 0; i < 4; i++) p.poly(plum, [-173 - 5 * i, y - 224 - i * 56, -65, y - 211 - i * 56, -176 - 5 * i, y - 249 - i * 56])
    foot(p, -65, y, 3.01, .045 * sin(t * 3), red)
    if (t >= 1.24) {
      const d = t - 1.24
      for (let i = 0; i < 45 && d < 1.34; i++) {
        const x = (i % 2 ? -1 : 1) * (154 + d * (54 + 266 * noise(i)))
        const y = -(120 + 578 * noise(i * 3)) * d + d * d * 535 - 32
        p.star(['#ffdc69', '#17e2b8', '#d3fff8'][i % 3], x, y, 7 + noise(i) * 17, 3 + i % 2, .25, i + d * 6)
      }
    }
  })
  if (t > 1.85) caption(p, 'COMPACT ONLY.', '#fff7c9', 94)
}

function ticket(p, t, u) {
  sky(p, t)
  mall(p, 270, 345, 1)
  asphalt(p, 0, 347)
  p.local(143 - u * 14, 242 + 12 * sin(t * 3), 1.58 + .05 * u, -.1 + .17 * ease(u), () => {
    p.poly(red, [-160, 240, -130, 6, 0, -19, -17, 211], ink)
    rexHead(p, t, .11 + .31 * ease(t, .9, 1.8) + .04 * sin(t * 6))
  })
  p.local(467, 212 + 352 * (1 - pop(t * 1.7)), 1, .12 + .035 * sin(t * 3), () => {
    p.round('#fff6bf', -124, -148, 248, 325, 4, ink, 7)
    p.box('#bf2143', -111, -132, 222, 57)
    p.text('VIOLATION', 0, -103, 48, '#fff8de', 202)
    p.text('TIME EXCEEDED', 0, -47, 24, ink, 203, MONO)
    p.text('65 MILLION', 0, 0, 51, '#be213f', 218)
    p.text('YEARS', 0, 51, 56, '#be213f', 194)
    for (let i = 0; i < 39; i++) p.box(ink, -99 + i * 5, 98, 1 + noise(i) * 4, 34)
    p.line(ink, 2, [-105, 84, 105, 84])
    p.round('#e49a6d', -117, 124, 105, 118, 41, ink, 6)
    p.round('#ffbb80', -141, 85, 57, 115, 28, ink, 6)
    p.poly('#f7ecd1', [-144, 203, 3, 203, 26, 360, -113, 360], ink, 6)
  })
}

function parkingTitle(p, t, u) {
  p.wash('#002936', '#086253', '#161c31')
  p.oval(p.grad(0, 29, 0, 428, '#fff08b', '#fd6c42', '#ba2255'), 327, 229, 201)
  for (let i = 0; i < 6; i++) p.box('#024247', 90, 280 + i * 21, 465, 3 + i * 2)
  for (const k of [-1, 1]) {
    palm(p, 320 + k * 235, 404, 1.6, t + k, '#09293a', '#23725b')
    for (let i = 0; i < 10; i++) {
      const x = 320 + k * (146 + i * 21)
      p.poly('#161b31', [x, 480, x + k * 40, 480, x - 55 * k + 16 * sin(i + t), 415 - noise(i) * 111])
    }
  }
  p.local(320, 216, 1 + .05 * u + .49 * (1 - out(t * 3.5)), -.085, () => {
    foil(p, 'JURASSIC', 0, -63, 143, '#fff6bd', 516, ink, '#c84336', 10)
    p.poly('#ffcc36', [-259, 3, 264, 3, 248, 133, -276, 133], ink, 9)
    for (const k of [-1, 1]) for (let i = 0; i < 4; i++) {
      const x = k * 239 - 18
      p.poly(ink, [x - 4 * i, 9 + i * 31, x + 20 - 4 * i, 9 + i * 31, x + 7 - 4 * i, 26 + i * 31, x - 16 - 4 * i, 26 + i * 31])
    }
    p.text('PARKING', -9, 64, 132, ink, 417)
  })
  p.text('NO VALIDATION. NO MERCY.', 320, 411, 33, '#fff9d2', 530, SANS, ink, 7)
  p.star('#fffdeb', 521, 74, 5 + wave(t * 5) ** 6 * 24, 4, .16, .4 * t)
}

const cuts = [[3.9, lastSpot], [6.75, closer], [11.25, chase], [14.8, stomp], [19.15, ticket], [24, parkingTitle]]
export const parking = (p, t) => sequence(p, t, cuts)
