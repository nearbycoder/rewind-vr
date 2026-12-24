// Dial-Up Disaster · cobalt space, late-night monitor light, early Internet.
import { PI, TAU, sin, cos, ease, out, pop, wave, blink, noise, mod, sequence, caption, foil, MONO, PIXEL } from './ink.js'

const ink = '#100c35', cyan = '#5afff5', ice = '#e1fffb', blue = '#1054d3', pink = '#ff3667'

// Small hand-drawn atlas in longitude/latitude, projected on the visible hemisphere.
const atlas = [
  [-168,66,-150,72,-123,68,-98,77,-67,72,-80,57,-56,50,-71,44,-77,30,-82,24,-91,30,-98,24,-86,14,-79,9,-88,9,-108,22,-121,34,-129,55,-150,61,-166,57],
  [-74,11,-61,10,-48,1,-34,-8,-46,-24,-55,-36,-67,-54,-74,-52,-72,-23,-82,-7],
  [-62,82,-16,77,-27,70,-48,60,-51,68],
  [-17,16,-7,34,11,36,33,30,39,11,53,10,43,-4,39,-15,28,-34,17,-33,10,-4,-5,5,-15,5],
  [-10,36,-9,43,8,52,6,60,22,71,38,62,63,69,105,76,134,70,163,69,179,63,166,58,139,50,121,33,118,23,106,21,104,6,96,20,79,7,69,22,58,25,48,15,42,14,35,40,22,37,16,43,5,45,1,37],
  [113,-22,130,-12,135,-17,144,-12,154,-29,149,-37,121,-33,115,-35],
  [46,-15,50,-12,49,-25,44,-23],[-9,51,-5,59,1,53], [130,32,143,44,142,36],
]

export function stars(p, t, count = 97) {
  for (let i = 0; i < count; i++) {
    const x = mod(noise(i) * 760 - (5 + i % 8) * t, 760) - 60
    const y = noise(i * 11 + 7) * 480
    if (i % 14 === 0) p.star('#c9fdff', x, y, 2 + wave(t * 4 + i) * 7)
    else p.box(i % 3 ? '#98aaffad' : '#ccdeff', x, y, 1 + i % 3, 1 + i % 3)
  }
}

function globe(p, lon, x, y, r) {
  const { oval, line, poly, radial, local } = p
  local(x, y, r / 150, -.21, () => {
    p.glow('#09e8ff9a', 0, 0, 231)
    oval(radial(-48, -78, 218, '#167eee', '#273fe9', '#241065'), 0, 0, 149, 149, cyan, 4)
    for (const coast of atlas) {
      const points = []
      let visible = false
      for (let i = 0; i < coast.length; i += 2) {
        const a = (coast[i] - lon) * PI / 180
        const b = coast[i + 1] * PI / 180
        if (Math.abs(a) < PI / 2) visible = true
        const side = Math.abs(a) < PI / 2 ? sin(a) : Math.sign(a)
        points.push(148 * cos(b) * side, -148 * sin(b))
      }
      if (visible) poly('#29f5c9', points, '#adffe7', 1.4)
    }
    for (let i = -5; i <= 5; i++) {
      const lat = i * PI / 12
      line('#bbfff96e', 1.4, [-149 * cos(lat), 149 * sin(lat), 149 * cos(lat), 149 * sin(lat)])
      const lng = sin(lat - mod(lon, 15) * PI / 180)
      line('#bbfff96e', 1.4, [0,-149, [199 * lng, -149, 199 * lng, 149, 0, 149]])
    }
    oval(radial(-61, -54, 218, '#13074800', '#13074810', '#1d0756a6'), 0, 0, 147)
    oval(null, 0, 0, 153, 153, '#24b2ff', 2)
  })
}

// The solar array rolls in front of the globe. Aiming and charge-up are
// tied to the shot's local clock, including after a backwards seek.
function satellite(p, t, u) {
  const x = 109 + u * 12, y = 162 + u * 122
  const theta = Math.atan2(236 - y, 320 - x)
  const beam = [x, y, 320, 236]
  p.line('#ff3d723b', 14 + u * 14, beam)
  p.line('#ff396e', 3 + 4 * u, beam)
  p.line('#ffd7dc', 2, beam)
  p.glow('#ff346dbd', 320, 236, 25 + u * 56)
  p.local(x, y, .68 + .22 * u, theta, () => {
    p.line('#c1e7ea', 11, [0,-93, 0,93])
    for (const k of [-1, 1]) p.local(0, k * 85, 1, 0, () => {
      p.round('#2542a6', -36, -39, 72, 78, 3, cyan, 4)
      for (let j = -1; j < 2; j++) {
        p.line('#779cf4', 2, [-34, j * 19, 34, j * 19])
        p.line('#779cf4', 2, [j * 18, -38, j * 18, 38])
      }
    })
    p.round('#ddab47', -56, -26, 86, 52, 7, ink, 5)
    p.box('#fceba2', -49, -18, 71, 12)
    p.box(blue, -58, -23, 15, 46)
    p.poly('#9a8ec1', [39,-52, [-41,-13,-30,48,39,52]], ink, 5)
    p.oval(ice, 39, 0, 15, 52, ink, 5)
    p.line(ink, 7, [39, 0, 75, 0])
    p.oval(pink, 74, 0, 11)
    p.glow('#ff1359cf', 75, 0, 38 + 18 * wave(t * 7))
    p.star(ice, 77, 0, 6 + wave(t * 7) * 13, 4, .27, t)
  })
}

function crisis(p, t, u) {
  p.wash('#080828', '#23116d', '#090322')
  stars(p, t)
  globe(p, -44 + u * 27, 320, 236, 147 + 50 * u)
  for (const i of [0, 1, 2, 4, 5]) p.local(320, 236, 1, i * TAU / 6 + t * .15, () => {
    const d = 248 - 132 * u + 23 * sin(i * 6)
    p.line('#ff3676', 4, [d, 0, d + 121, 0])
    p.poly('#ff2857', [d - 19, 0, d + 21, -20, d + 12, 0, d + 21, 20], ice, 2)
    p.glow('#ff174fb0', d, 0, 52)
  })
  const a = 187 - 78 * ease(u)
  for (const k of [-1, 1]) for (const j of [-1, 1]) p.line('#ff586e', 6, [320 + k * a, 236 + j * (a - 31), 320 + k * a, 236 + j * a, 320 + k * (a - 31), 236 + j * a])
  satellite(p, t, u)
  p.round('#060c2d', 156, 31, 448, 54, 5, pink, 3)
  for (let i = 0; i < 3; i++) {
    const x = 171 + 27 * i
    p.poly(mod(t * 5, 3) < i ? '#872857' : pink, [x, 42, x + 21, 58, x, 74])
  }
  p.text('TARGET: EARTH', 428, 60, 27, '#fff2d6', 324, PIXEL)
  p.round('#070529', 143, 383, 354, 62, 4)
  p.text('FIRE IN 00:' + String(19 - Math.floor(t)).padStart(2, '0'), 320, 413, 38, '#ff6785', 327, MONO)
}

function bedroom(p, t) {
  const { box, line, round } = p
  p.wash('#160c3b', '#5224a5', '#120f54')
  round('#153084', -30, 21, 302, 220, 4, ink, 14)
  for (let i = 0; i < 9; i++) {
    const y = 80 + noise(i) * 85
    box('#211653', i * 30, y, 29, 247 - y)
    for (let j = 0; j < 5; j++) box(j % 2 ? '#fa5b94' : '#37b7fa', i * 30 + (j % 3) * 9 + 2, y + 8 + j * 13, 4, 6)
  }
  box('#2f155f', 116, 27, 15, 214)
  for (let i = 0; i < 5; i++) box('#160c3aac', -20, 23 + i * 14, 284, 5)
  line(ink, 9, [26, 221, 26, 271, [37, 305, 0, 318]])
  p.local(426, 123, 1, .1, () => {
    box('#17174d', -93, -110, 186, 220, '#9e53ec', 4)
    p.star('#f82976', 0, -13, 85, 8, .6, .34)
    p.text('BYTE!', 0, -10, 57, '#edff96', 158, undefined, ink, 6)
  })
  box(ink, 0, 248, 640, 18)
  for (let i = 0; i < 8; i++) box(i % 3 ? '#593aad' : '#ee438e', 37 + i * 21, 204 + i * 2, 17, 44 - i * 2)
  p.glow('#46faff73', 536, 317 + sin(t * 3) * 5, 304)
}

// A three-quarter character rig. Look over the monitor, then panic.
function hacker(p, t, panic) {
  const { local, oval, round, poly, line } = p
  const skin = '#c46068', warm = '#ffac73', dark = '#783866', mint = '#77f6fc'
  poly('#ff5c3b', [-168, 259, [-166, 98, -75, 86], -7, 76, [123, 85, 142, 245]], ink, 7)
  poly('#9c204d', [-99, 129, -28, 108, 35, 213, 99, 102, 125, 252, -75, 252])
  line('#ffbb56', 6, [-157, 199, [-149, 127, -92, 111]])
  poly(dark, [-52, 38, -47, 100, [0, 162, 48, 100], 47, 32], ink, 6)
  local(0, sin(t * 7) * 4 - panic * 15, 1, -.16 * panic + .03 * sin(t * 3), () => {
    poly(ink, [-106, 68, -142, 84, -129, 51, [-171, -4, -117, -83], -139, -114, -91, -110, [-57, -162, 40, -132], 89, -146, 75, -116, [130, -108, 118, -59], 86, -62, 58, 41, -20, 76])
    oval('#622073', 86, 4, 30, 50, ink, 6)
    const jaw = [-80, -42, [-65, -107, 44, -90], [86, -77, 83, -34], 87, -3, 104, 14, 85, 22, [77, 91, 35, 103], [-9, 110, -60, 60], -82, 17]
    poly(skin, jaw, ink, 6)
    poly(warm, [29, -82, [83, -70, 80, -34], 83, -1, 98, 12, 80, 19, [74, 89, 32, 98], [-8, 86, 8, 53], -3, 0])
    line(mint, 5, [65, -63, 81, -26, 83, -2, 99, 12])
    poly(ink, [-111, -52, [-65, -140, 91, -90], 109, -53, 66, -68, 71, -52, 9, -72, -24, -48, -29, -66, -56, -34, -62, 7, -97, 21])
    poly('#5030ac', [-117, -29, [-85, -117, 21, -112], -22, -99, -3, -91, [-62, -85, -117, -29]])
    for (const x of [-7, 67]) {
      const r = x < 0 ? 40 : 29
      oval('#30225c', x, -7, r + 6, 37, ink, 5)
      oval('#5746a0', x, -9, r, 31, '#ffcf48', 6)
      const open = (panic ? 1 : blink(t)) * (15 + panic * 8)
      oval(ice, x + 4, -6, r * .64, open)
      oval(ink, x + 11, -6, 8 - 4 * panic, open * .77)
      oval(ice, x + 14, -10, 2)
      poly('#28faff8c', [x - 9, -35, x + 5, -35, x - 10, 15, x - 23, 9])
      const lift = panic * 17
      line(ink, 8, [x - 21, -42 + (x > 0 ? 5 : -7) - lift, x + 13, -42 + (x > 0 ? -5 : 5) - lift])
    }
    line('#ffd648', 6, [30, -14, 37, -14])
    line('#ffcc4c', 6, [-50, -9, -85, -22])
    if (panic > .1) {
      oval(ink, 45, 60, 21, 6 + 20 * panic)
      oval('#ff6570', 43, 63 + 11 * panic, 13, 5)
      round(ice, 31, 53 - 14 * panic, 28, 7, 3)
    } else line(ink, 5, [26, 55, [44, 65, 66, 51]])
    line('#ff4886', 10, [-114, -12, [-130, -130, -25, -135], [17, -144, 53, -127]])
    oval('#fa3876', -95, 6, 41, 56, ink, 6)
    oval('#300d50', -101, 6, 27, 44, '#9935b3', 6)
    oval('#ef3a7c', -103, 8, 13, 22)
    line(ink, 5, [-101, 58, [-148, 160, 1, 140, -42, 243]])
  })
}

function typing(p, t, u) {
  bedroom(p, t)
  p.zoom(260, 217, 1 + u * .17, () => {
    p.local(243, 209, 1.12, .07, () => hacker(p, t, 0))
    p.box('#45318f', 0, 353, 660, 150, ink, 6)
    p.poly('#8c7dc2', [87, 408, 374, 335, 489, 365, 204, 451], ink, 5)
    for (let i = 0; i < 3; i++) p.line('#cfc4ff', 9, [139 + i * 27, 403 + i * 11, 388 + i * 28, 348 + i * 11])
    for (let i = 0; i < 2; i++) {
      p.local(173 + i * 153, 365 - i * 24 + sin(t * 22 + 3 * i) * 8, 1, -.22, () => {
        p.round('#fa534a', -102, -22, 97, 60, 27, ink, 5)
        p.round('#ffcc60', -46, -22, 28, 57, 6, ink, 4)
        p.oval('#d97168', 13, 1, 42, 24, ink, 5)
        for (let j = 0; j < 4; j++) p.round('#ff9f66', 2 + j * 15, -7 + sin(t * 31 + j + i) * 9, 19, 36 - j * 2, 9, ink, 3)
      })
    }
    p.local(436, 113, 1, -.075, () => {
      p.round('#7663ad', 0, 3, 234, 255, 17, ink, 8)
      p.round('#a78acd', -18, -8, 61, 272, 13, ink, 7)
      p.line(cyan, 6, [-16, 243, -17, 6, 29, 3])
      for (let j = 0; j < 9; j++) p.round('#35165e', 63 + j * 13, 147, 7, 68, 3)
      p.box(ink, 28, 261, 181, 31)
    })
    p.glow('#4cf8fd53', 400, 194, 172)
  })
  caption(p, 'ONE KID. ONE 56K MODEM.', ice)
}

function upload(p, t, u) {
  const { poly, box, line, round, text } = p
  p.wash('#02083b', '#22289e', '#16055a')
  const x = 320 + 89 * sin(t * 2), y = 213 + cos(t * 3) * 27
  p.glow('#3febffbc', x, y, 232)
  for (let i = 0; i < 22; i++) line('#37ccffc9', 1.7, [x, y, x + cos(i * TAU / 22) * 600, y + sin(i * TAU / 22) * 600])
  for (let i = 0; i < 11; i++) {
    const f = mod(i * .1 + t * .77, 1)
    const r = 519 * f ** 3
    p.oval(null, x, y, r, r * .76, i % 2 ? '#2361e9' : '#19becb', 1 + f * 3)
    const a = i * 2.4 + t * .33
    text(i % 3 ? '0' : '1', x + r * cos(a), y + r * sin(a) * .76, 8 + 39 * f, cyan, 60, PIXEL)
  }
  p.local(320 - 52 * sin(t * 3), 208 + cos(t * 5) * 14, 1.23 - u * .6, .25 * cos(t * 3), () => {
    for (let i = 0; i < 3; i++) poly('#a806f8a6', [-102, -44 + i * 45, -99, -18 + i * 45, -358, -30 + i * 45])
    round('#fff19e', -114, -65, 228, 130, 7, ink, 9)
    poly('#ffb239', [-112, 62, 0, -24, 112, 62], ink)
    poly('#fff7c6', [-110, -61, 0, 24, 110, -61], ink, 6)
    p.oval(pink, 0, 17, 31, 31, ink, 6)
    text('!', 0, 16, 53, '#fff8d8')
  })
  const progress = Math.floor(61 + out(u * 1.4) * 38)
  round('#040e4b', 63, 314, 514, 115, 9, '#54c2ff', 5)
  text('UPLOADING FIX  ' + progress + '%', 320, 351, 29, ice, 475, PIXEL)
  box('#123695', 86, 382, 468, 25)
  for (let i = 0; i < 26 * progress / 100 - .5; i++) box(cyan, 86 + i * 18, 382, 14, 25)
}

function landline(p, t, u) {
  const { local, poly, box, round, line } = p
  p.wash('#31115a', '#ac4ca4')
  for (let i = 0; i < 22; i++) box('#e784cd3a', i * 34 - u * 30, 0, 9, 480)
  box('#6b3090', 0, 349, 640, 190, ink, 7)
  p.oval('#26095079', 316, 381, 242, 34)
  const lift = ease(t, .98, 1.91)
  p.zoom(279, 180, 1 + .21 * u, () => {
    local(309, 247, 1, .03 * sin(t * 21) * (1 - lift), () => {
      poly('#b51c66', [-127, -76, 128, -76, 181, 68, 177, 116, -166, 116, -169, 65], ink, 8)
      poly('#ff658b', [-119, -78, 122, -78, 179, 65, -168, 65], ink, 6)
      round('#d53074', -83, -51, 166, 107, 12, ink, 4)
      for (let i = 0; i < 12; i++) {
        const x = (i % 3) * 50 - 68, y = -40 + Math.floor(i / 3) * 23
        round(ice, x, y, 37, 16, 4, ink, 2)
      }
      box('#ffc98e', 14, 78, 101, 25)
      p.text('LINE 1', 65, 90, 20, ink, 90, MONO)
      p.oval(lift > .55 ? '#b3ff19' : '#712352', -122, 91, 9, 9, ink, 3)
    })
    const dx = -102 * lift, dy = -148 * lift
    const cord = [205, 339, [57, 454, 57, 246, 135 + dx * .54, 155 + dy]]
    line(ink, 15, cord)
    line('#ed2770', 7, cord)
    for (let i = 0; i < 13; i++) p.oval(null, 102 - 20 * lift - 12 * sin(i * .3), 318 - i * (11 + lift * 12), 13, 7, ink, 3)
    local(304 + dx, 169 + dy + 4 * sin(t * 28) * (1 - lift), 1, .28 * lift, () => {
      poly('#f52b67', [-205, 11, [-185, -86, -106, -74], [-36, -53, 80, -73], [182, -98, 207, 10], 114, 31, 94, -6, [-7, -16, -101, -4], -109, 32], ink, 8)
      line('#ff97ac', 8, [-177, -9, [-162, -68, -104, -56], [6, -41, 124, -60]])
      for (const k of [-1, 1]) round('#ae105b', k * 157 - 59, -3, 118, 49, 14, ink, 6)
      local(23, -32 - 202 * (1 - out((t - .22) * 1.73)), 1, -.18, () => {
        poly('#fbad8d', [-63, -165, 39, -165, 40, -65, [80, -22, 49, 20], -65, 9, [-77, -21, -47, -64]], ink, 6)
        for (let i = 0; i < 4; i++) round('#ffbc91', -73 + i * 33, -50, 35, i < 3 ? 82 : 70, 16, ink, 5)
        round('#8bddce', -77, -158, 134, 88, 13, ink, 7)
        round('#ffcc3b', -67, -85, 127, 18, 6, ink, 4)
      })
    })
  })
  caption(p, '“I NEED THE PHONE!”', '#ffed91')
}

function mom(p, t, u) {
  bedroom(p, t)
  p.local(293 + 6 * sin(t * 20), 249 + 5 * sin(t * 22), 1.59 + u * .54, -.045, () => hacker(p, t, out(t * 5)))
  p.glow('#3ffcff59', 460, 220, 176)
  for (let i = 0; i < 7; i++) {
    const y = 44 + i * 61
    p.poly('#fff34e', [623, y, 653, y + 16, 548 - sin(i + t * 21) * 30, y + 27])
  }
  caption(p, '“MOM! HANG UP!”', '#fff377', 409, 52)
}

function safe(p, t, u) {
  p.wash('#050234', '#1634aa')
  stars(p, t)
  globe(p, -18 + u * 19, 320, 190, 153)
  p.local(320, 191, .1 + pop(t * 2.5) * .9, .11 * sin(t * 4), () => {
    for (const k of [-1, 1]) p.oval(ink, k * 49, -27, 13, 29, ice, 3)
    const smile = [-84, 16, [-36, 104, 49, 104, 85, 15]]
    p.line(ice, 22, smile)
    p.line(ink, 14, smile)
  })
  for (let i = 0; i < 12; i++) {
    const a = t * .32 + i * TAU / 12
    p.star('#fff581', 320 + 218 * cos(a), 184 + 186 * sin(a), 6 + 19 * wave(t * 6 + i), 4, .29, t)
  }
  p.round('#060a37', 60, 337, 520, 109, 8, cyan, 4)
  p.text('EARTH SAVED', 320, 371, 36, '#70ffd5', 487, PIXEL)
  p.text('TO FLOPPY DISK.', 320, 413, 31, ice, 444, MONO)
}

function dialTitle(p, t, u) {
  p.wash('#060632', '#311486', '#02072c')
  for (let i = 0; i < 22; i++) {
    const x = i * 31 - 9, y = mod(t * 36 * (1 + i % 5) + 653 * noise(i), 607) - 94
    p.text(i % 2 ? '1' : '0', x, y, 22, '#157dc692', 40, PIXEL)
    p.text(i % 2 ? '0' : '1', x, y - 29, 22, '#3044a2aa', 40, PIXEL)
  }
  p.glow('#0a69dfe0', 320, 220, 347)
  const jitter = t < .23 ? sin(t * 95) * 36 * (1 - out(t * 4)) : 0
  p.local(320 + jitter, 223, 1 + .05 * u, 0, () => {
    p.c.transform(1, -.079, -.09, 1, 0, 0)
    foil(p, 'DIAL-UP', -2, -64, 76, cyan, 515, ink, blue, 12, PIXEL)
    foil(p, 'DISASTER', 1, 56, 145, p.grad(0, -10, 0, 110, '#fff9b5', '#ff9b69', pink), 529, ink, '#bb1348', 11)
    p.star('#f2ffff', -201, -107, 5 + 30 * wave(t * 4) ** 6, 4, .18)
  })
  p.round(ink, 92, 371, 456, 59, 7, '#347df0', 4)
  p.text('LONG DISTANCE RATES APPLY', 314, 402, 27, ice, 399, MONO)
  if (mod(t, .87) < .49) p.box(cyan, 516, 387, 13, 27)
}

const cuts = [[3.5, crisis], [7.3, typing], [10.25, upload], [13.35, landline], [15.75, mom], [19.3, safe], [24, dialTitle]]
export const dial = (p, t) => sequence(p, t, cuts)
