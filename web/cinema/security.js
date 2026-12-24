// Mall Cop · a holiday action epic at five miles an hour.
import { PI, sin, cos, abs, noise, mod, ease, out, pop, wave, caption, sequence, speed, foil, rays, SANS } from './ink.js'

const ink = '#171538', gold = '#ffbe26', light = '#fff2ae', red = '#eb2944'
const royal = '#174db6', blue = '#143077', white = '#fff4dc'

function badge(p, x, y, s, spin = 0) {
  p.local(x, y, s, spin, () => {
    const shield = [-44, -32, [-14, -30, 0, -46], [15, -30, 44, -32], 45, -2, [43, 33, 0, 51], [-42, 36, -45, -2]]
    p.poly(p.grad(0, -47, 0, 51, light, gold, '#e27512'), shield, ink, 4)
    p.local(0, 0, .8, 0, () => p.poly(null, shield, '#955014', 3))
    p.star('#fff29a', 0, 1, 30, 5, .48, 0, '#b15b0f', 3)
  })
}

function guard(p, t, lean = 0) {
  const { local, line, oval, poly, round, box, grad } = p
  poly('#ded8bf', [-150, 202, -161, 125, [-156, 99, -63, 78], 57, 76, [149, 88, 163, 121], 174, 222, -142, 235], ink, 7)
  poly('#8195b4', [-145, 179, -111, 137, -100, 208, 102, 196, 127, 128, 143, 221, -143, 230])
  poly('#af5c4b', [-54, 44, -53, 116, 9, 153, 57, 117, 59, 56], ink)
  poly(royal, [-21, 122, 31, 122, 15, 151, 29, 220, -20, 221, -8, 152], ink)
  for (const k of [-1, 1]) {
    poly(white, [5, 124, k * 59, 76, k * 85, 91, k * 58, 157], ink, 5)
    poly(blue, [k * 91, 85, k * 142, 100, k * 137, 114, k * 83, 102], ink, 4)
    oval(gold, k * 95, 95, 5)
    line(ink, 4, [k * 42, 172, k * 105, 167])
  }
  badge(p, 77, 167, .53)
  round(ink, -119, 118, 48, 74, 7)
  line(ink, 8, [-109, 121, -116, 64])
  for (let i = 0; i < 4; i++) box('#60628c', -112, 132 + 8 * i, 34, 4)
  oval(red, -84, 178, 5)
  local(lean * 22, -2 + sin(t * 4) * 4, 1, -.046 + .07 * lean, () => {
    oval('#bc5d46', -78, 0, 25, 31, ink, 6)
    oval('#fac16d', 90, 4, 20, 29, ink, 6)
    poly('#bf6249', [-81, -56, -60, -90, 69, -79, 91, -26, 85, 32, [89, 108, 27, 112], [-47, 120, -71, 55]], ink, 7)
    poly('#f39a53', [-45, -60, 58, -78, 88, -31, 80, 37, [83, 101, 29, 105], [-17, 109, -38, 78], -25, 47])
    poly('#ffbf68', [76, 19, 77, 57, [64, 105, 18, 97], -2, 96, 43, 83, 57, 50])
    line('#9a463d', 5, [5, 85, [21, 92, 36, 84]])
    line(ink, 5, [4, 68, 44, 68])
    poly(ink, [17, 25, [50, 17, 71, 42], 79, 68, 58, 55, 42, 59, 18, 51, 1, 58, -20, 55, -44, 68, [-41, 27, 17, 25]])
    poly('#dc7043', [-3, 7, 17, -13, 38, 11, [44, 31, 9, 32], [-15, 33, -3, 7]], ink, 4)
    line('#ffe58b', 5, [14, 13, 28, 18])
    line(ink, 10, [-85, -30, 97, -30])
    for (const k of [-1, 1]) {
      local(14 + k * 42, -13, k, 0, () => {
        const lens = [-37, -16, [-31, -32, 30, -25], [47, -21, 32, 14], [21, 43, -8, 27], [-35, 12, -37, -16]]
        poly(grad(0, -24, 0, 31, '#273a92', '#2373da', '#ffbe52', '#fd452d'), lens, ink, 9)
        poly(null, lens, '#fbd055', 3)
        poly('#fffddeaa', [-19, -20, -2, -21, 18, 20, 7, 26])
        poly('#fffcdcbb', [4, -22, 13, -23, 28, 7, 23, 15])
      }, 1)
    }
    poly(blue, [-89, -42, -130, -98, [-114, -124, -10, -151], [25, -160, 122, -110], [135, -89, 83, -47]], ink, 7)
    poly(royal, [-117, -99, [-93, -122, -3, -145], [43, -142, 113, -105], 81, -85, -71, -72])
    poly(ink, [-81, -69, [6, -96, 91, -72], [138, -26, 73, -37], [9, -51, -76, -39]])
    line(gold, 5, [-79, -63, [5, -91, 92, -65]])
    badge(p, 5, -98, .61, .02)
    p.star('#fffef0', 63, -28, 3 + wave(t * 4) ** 10 * 30, 4, .15, t * 1.4)
  })
}

function bandit(p, t, caught) {
  const { oval, poly, line, round, local } = p
  const stride = sin(t * 12)
  if (!caught) for (const k of [-1, 1]) {
    const leg = [-13, 46, k * 32 * stride, 80 - abs(stride) * 19, 53 * stride * k - 18, 98 - 22 * abs(stride)]
    line(ink, 33, leg)
    line('#61548e', 20, leg)
    round(ink, leg[4] - 12, leg[5] - 8, 45, 21, 7)
    line('#f5b347', 4, [leg[4] - 10, leg[5] + 12, leg[4] + 26, leg[5] + 12])
  }
  local(0, caught ? 0 : -10 * abs(stride), 1, caught ? 0 : .21, () => {
    if (!caught) {
      poly('#f9ba41', [-38, -18, [-139, -87, -139, 43, -75, 39], [-34, 40, -29, -6]], ink, 5)
      p.text('$', -87, 3, 50, '#963c3c', 36)
      poly(gold, [-48, -15, -37, -44, -16, -39, -19, -9], ink)
    }
    round('#653391', -40, -24, 76, 89, 23, ink, 5)
    for (let i = 0; i < 3; i++) line('#aa5fcc', 7, [-35, 3 + i * 20, 33, 3 + i * 20])
    oval(ink, 9, -52, 51, 50)
    round('#fb935d', -15, -65, 76, 36, 18)
    for (const x of [5, 41]) {
      oval(white, x, -48, 13, caught ? 15 : 12)
      oval(ink, x + (caught ? -3 : 5), -48, 4, 7)
      if (!caught) line(ink, 5, [x - 12, -64, x + 9, -55])
    }
    oval('#fc9056', 25, -17, 16, caught ? 8 : 4)
    if (caught) oval(ink, 25, -15, 9, 6)
    poly('#ab1e4b', [-42, -71, [-42, -122, 4, -113], [47, -113, 50, -77]], ink, 4)
    round(red, -49, -89, 107, 20, 8, ink, 4)
    if (!caught) {
      const fist = 13 + 50 * stride
      line(ink, 27, [-18, -4, -38 + 28 * stride, 24, fist, -4])
      line('#7840aa', 17, [-18, -4, -38 + 28 * stride, 24, fist, -4])
      oval(ink, fist, -4, 17)
    }
  })
}

function garland(p, x, y) {
  const cord = [x, y, [x + 73, y + 55, x + 146, y]]
  p.line('#114a68', 12, cord)
  p.line('#07a686', 5, cord)
  for (let i = 0; i < 6; i++) {
    const u = (i + .5) / 6
    p.oval(i % 2 ? '#ffd855' : '#f3444f', x + 146 * u, y + 110 * u * (1 - u) + 3, 5)
  }
}

export function gallery(p, distance, y = 335, holiday = true) {
  const { box, line, poly, text, local } = p
  p.wash('#66ccf7', '#ffb598', '#b895dd')
  for (let i = 0; i < 5; i++) {
    const x = mod(i * 229 - distance * .29, 1145) - 245
    box('#c7f1f6', x, 0, 17, y - 59)
    poly('#7498d2', [x + 5, 0, x + 19, 0, x + 92, 114, x + 65, 114])
  }
  for (let i = 0; i < 5; i++) {
    const x = mod(268 * i - distance * .61, 1340) - 300
    local(x, y - 229, 1, 0, () => {
      box(i % 2 ? '#8f6ca6' : '#866495', 0, 13, 268, 220)
      box('#fff5d4', 0, 4, 268, 14)
      box('#393971', 14, 73, 239, 150)
      for (let j = 0; j < 5; j++) {
        box('#566bb0', 21 + j * 46, 81, 41, 142)
        poly('#81bbc8', [22 + j * 46, 81, 60 + j * 46, 81, 22 + j * 46, 158])
        box(j % 2 ? '#ff8164' : '#fdd381', 24 + j * 46, 176 - j * 6, 32, 45 + j * 6)
      }
      text(['TAPE TOWN', 'YUM DOGS', 'SHOEBOX', 'SOCK CITY', 'PLANET PLAID'][i], 134, 47, 40, white, 224, undefined, '#7e2857', 5)
      if (holiday) {
        garland(p, -12, 67)
        garland(p, 134, 67)
      }
    })
  }
  box('#463867', 0, y - 3, 640, 12)
  box('#efe3cd', 0, y + 7, 640, 490 - y)
  for (let i = 0; i < 10; i++) {
    const x = mod(i * 137 - distance, 1370) - 345
    line('#ba92ab', 5, [x, y + 9, x + (x - 320) * .8, 480])
  }
  line('#ba92ab', 4, [0, y + 37, 640, y + 37])
  line('#ba92ab', 6, [0, y + 98, 640, y + 98])
}

function engine(p, t) {
  const { box, round, line, oval, poly, local } = p
  for (let i = 0; i < 8; i++) {
    const f = mod(t * .86 + i / 8, 1)
    p.alpha(1 - f, () => oval('#fffbe6', 123 - f * (232 + 38 * sin(i)), -206 - f * (171 + cos(i) * 36), 24 + f * 33))
  }
  for (let i = -1; i <= 1; i++) {
    local(i * 106, -47, 1, t * 9, () => {
      oval(ink, 0, 0, 48)
      oval('#b11c45', 0, 0, 39, 39, '#d3c69e', 4)
      for (let j = 0; j < 4; j++) {
        const a = j * PI / 4
        line(red, 8, [-38 * cos(a), -38 * sin(a), 38 * cos(a), 38 * sin(a)])
      }
      oval(gold, 0, 0, 16, 16, ink)
    })
  }
  const rodX = cos(t * 9) * 20, rodY = -47 + sin(t * 9) * 20
  round('#d6d3df', -120 + rodX, rodY - 9, 240, 19, 9, ink)
  for (let i = -1; i <= 1; i++) oval('#534076', rodX + i * 106, rodY, 6)
  local(0, sin(t * 17) * 2.7, 1, 0, () => {
    box('#c22b40', -157, -237, 29, 145, ink, 6)
    round(royal, -177, -252, 178, 26, 11, ink, 6)
    local(-73, -237, .651, -.12, () => guard(p, t, .7))
    round(red, -159, -153, 141, 94, 7, ink, 6)
    box('#ffb129', -154, -145, 129, 7)
    p.text('01', -92, -105, 53, light, 88, undefined, ink, 5)
    line(ink, 15, [-16, -149, -16, -202, 5, -202])
    oval('#ed8a4d', -10, -193, 16, 17, ink, 4)
    round(gold, 28, -188, 44, 59, 17, ink, 6)
    poly('#273e85', [87, -227, 155, -227, 137, -172, 139, -123, 102, -123, 100, -172], ink, 6)
    round(red, 79, -229, 80, 22, 8, ink, 5)
    round(p.grad(0, -158, 0, -67, '#57acdc', '#1e4baf', '#1d1951'), -24, -158, 194, 93, 30, ink, 7)
    for (const x of [5, 99, 139]) box(gold, x, -157, 13, 95, ink, 4)
    oval('#412e60', 164, -112, 21, 44, ink, 5)
    oval(light, 180, -118, 15, 30, gold, 4)
    p.glow('#ffdd6099', 187, -119, 69)
    box(blue, -171, -79, 365, 25, ink, 5)
    poly(red, [167, -61, 187, -61, 219, -7, 155, -7], ink, 6)
    line(light, 5, [172, -46, 173, -17])
    line(light, 5, [186, -46, 197, -17])
  })
}

function hero(p, t, u) {
  p.wash('#071452', '#247ce4', '#ffe3ad')
  rays(p, 307, 222, '#c3fbff38', 21, t * .16)
  for (const k of [-1, 1]) p.glow(k > 0 ? '#ff235fca' : '#009dffe0', 320 + k * 312, 228, 180 + 70 * wave(t * 5 + 3 * k))
  p.local(313, 239 + 26 * u, 1.28 + .21 * u, -.03 + .03 * u, () => guard(p, t))
  caption(p, 'ONE GUARD.', light, 419, 42)
}

function floors(p, t, u) {
  p.wash('#ffbe85', '#de6792', '#5f63ba')
  p.zoom(110, 112, 1.13 - .13 * out(u * 1.86), () => {
    for (let i = 0; i < 3; i++) {
      const y = 134 + 137 * i
      for (let j = 0; j < 6; j++) {
        const x = j * 124 - 45 * (i % 2)
        p.box('#583268', x, y - 116, 113, 115)
        p.box('#7068aa', x + 3, y - 111, 107, 92)
        p.poly('#85b8cd', [x + 5, y - 108, x + 96, y - 108, x + 13, y - 32])
        for (let k = 0; k < 3; k++) p.box(k === 0 ? '#ec6270' : '#ffc36f', x + k * 35 + 7, y - 45 - k * 7, 29, 37 + k * 7)
        p.box('#fbc080', x + 45, y - 61, 5, 52)
      }
      if (i === 0) for (let j = -1; j <= 4; j++) garland(p, j * 146, 16)
      if (i < 2) p.local(357 + (i ? -1 : 1) * (195 - 392 * u), y - 43, i ? .4 : -.4, 0, () => bandit(p, t, false), .4)
      else p.local(-88 + 863 * u, y - 3, .32, 0, () => engine(p, t))
      p.box('#495197', 0, y, 640, 19)
      p.box(white, 0, y - 4, 640, 7)
      p.round(blue, 49, y - 62, 64, 57, 7, '#f2c587', 5)
      p.text(String(3 - i), 81, y - 34, 55, white)
    }
    for (let i = 0; i < 2; i++) {
      const x = i ? 370 : 138, y = 135 + i * 137
      p.line(ink, 28, [x - 37, y, x, y, x + 164, y + 136, x + 213, y + 136])
      p.line('#8793bd', 19, [x - 37, y, x, y, x + 164, y + 136, x + 213, y + 136])
      p.line('#5d2368', 7, [x - 37, y - 23, x, y - 23, x + 164, y + 113, x + 213, y + 113])
    }
  })
  caption(p, 'THREE FLOORS.', light, 425, 43)
}

function platform(p, t, u) {
  gallery(p, t * 213, 342)
  for (let i = 0; i < 13; i++) {
    const x = mod(i * 77 - t * 445, 1001) - 134
    p.poly('#6b4660', [x, 363, x + 34, 363, x + 39, 407, x - 17, 407])
  }
  p.box(ink, 0, 376, 640, 16)
  p.box('#c5a7c7', 0, 379, 640, 4)
  const zoom = 1 + .58 * (1 - out(u * 1.4))
  p.zoom(282, 205, zoom, () => p.local(296 + 42 * u, 384, .96, -.022, () => engine(p, t)))
  caption(p, 'FIVE MILES AN HOUR.', light, 428, 40)
}

function pursuit(p, t, u) {
  gallery(p, 689 * t, 318)
  speed(p, t, '#ffe2ae65', 17, 36, 331)
  p.oval('#4030686b', 158, 377, 174, 18)
  p.oval('#4030686b', 504, 399, 93, 15)
  p.local(86 + 116 * u, 375, .8 + .11 * u, .02 * sin(t * 8), () => engine(p, t))
  p.local(502 + 33 * cos(t * 4), 273, 1.1, 0, () => bandit(p, t, false))
  for (let i = 0; i < 12; i++) {
    const f = mod(i * .37 + t * 1.07, 1)
    p.oval('#fbf4b7ac', 430 - f * 131, 398 - f * 32, 11 * (1 - f))
  }
  if (u > .56) {
    for (let i = 0; i < 5; i++) {
      const x = 706 + i * 83 - (u - .56) * 942
      p.box([blue, red, royal][i % 3], x, 424 - i * 42, 87, 321, ink, 5)
      p.box(gold, x + 24, 425 - i * 42, 20, 291)
    }
  }
}

function jump(p, t, u) {
  p.wash('#082364', '#117bcd', '#ff7993')
  rays(p, 320, 261, '#a6eeff4d', 29, .14 * t)
  const a = ease(t, 0, .59)
  for (let i = 0; i < 17; i++) {
    const x = 320 + (noise(i) - .5) * 896 * a
    const y = 480 - (220 + 421 * noise(i * 7)) * sin(PI * .87 * u + .17) + 210 * noise(i * 4)
    p.local(x, y, .6 + .63 * noise(i + 17), t * (i % 2 ? 1 : -1) + i, () => {
      p.box(i % 2 ? '#089a83' : red, -46, -44, 92, 88, ink, 5)
      p.box(gold, -10, -43, 20, 85)
      p.box(gold, -45, -12, 89, 20)
      p.star(light, 0, -44, 22, 6, .52)
    })
  }
  p.local(185 + u * 230, 422 - 83 * sin(PI * u), .86 + .095 * u, -.49 + u * .84, () => engine(p, t))
  caption(p, 'HE’S OFF THE RAILS.', light, 425, 42)
}

function jail(p, t, u) {
  gallery(p, 240 * t, 320)
  p.local(512 - u * 46, 387, .89, 0, () => engine(p, t))
  p.local(191 - u * 46, 388, 1, 0, () => {
    p.box(ink, 106, -68, 95, 13)
    for (const k of [-1, 1]) {
      p.oval(ink, k * 82, -36, 36)
      p.oval(gold, k * 82, -36, 24)
      p.oval(red, k * 82 + cos(t * 9) * 13, -36 + sin(t * 9) * 13, 8)
    }
    p.round(blue, -112, -225, 224, 134, 5, ink, 5)
    p.local(-11, -161, 1.02, -.06 * sin(t * 4), () => bandit(p, t, true))
    p.round(red, -121, -140, 242, 87, 11, ink, 6)
    for (const x of [-98, -45, 50, 100]) p.round(gold, x - 6, -285, 14, 146, 5, ink, 4)
    p.round(royal, -128, -309, 256, 30, 12, ink, 7)
    p.text('JAIL EXPRESS', 0, -98, 42, white, 219, undefined, ink, 4)
    for (const x of [-45, 50]) p.round('#3c2855', x - 18, -169, 39, 30, 10, ink, 4)
  })
  caption(p, 'NONSTOP SERVICE.', light, 427, 37)
}

function copTitle(p, t, u) {
  p.wash('#051135', '#17275e', '#100f31')
  for (const k of [-1, 1]) p.glow(k > 0 ? '#ff183dd9' : '#0985ffe8', 320 + 284 * k, 189, 92 + 258 * wave(t * 4 + k * PI / 2))
  p.local(320, 223, 3.7 + .35 * u, -.07 * sin(t * 2), () => badge(p, 0, 0, 1))
  p.local(320, 204, 1 - .17 * (1 - pop(t * 2.6)), -.079, () => {
    p.c.transform(1, 0, -.07, 1, 0, 0)
    foil(p, 'MALL COP', 0, -22, 145, p.grad(0, -76, 0, 38, '#fffaeb', '#abcfe8', '#ffffff', '#559bd1'), 555, ink, '#124584', 12)
    p.poly(red, [-245, 61, 259, 61, 241, 131, -264, 131], ink, 7)
    p.text('MAXIMUM SECURITY', 0, 93, 55, white, 468, undefined, '#a41643', 4)
  })
  p.star('#fff6b8', 472, 96, 11 + 25 * wave(t * 3) ** 6, 4, .19, t)
  p.text('ALL ABOARD FOR JUSTICE.', 320, 424, 31, light, 544, SANS, ink, 8)
}

const cuts = [[3.44, hero], [6.85, floors], [10.3, platform], [13.2, pursuit], [15.95, jump], [19.54, jail], [24, copTitle]]
export const security = (p, t) => sequence(p, t, cuts)
