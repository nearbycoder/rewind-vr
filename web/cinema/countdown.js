// Y2K · a big-budget disaster picture about a very small formula.
import { PI, TAU, sin, cos, wave, ease, pop, mod, floor, noise, blink, sequence, caption, rays, foil, flecks, MONO, SANS } from './ink.js'

const ink = '#151c36', pine = '#065552', mint = '#5fd7ad', ice = '#d4ffea', white = '#fff9de'
const red = '#e53d36', gold = '#ffb633', metal = '#a7af9f', cream = '#e5e4c8', navy = '#143e6b'

function fireworks(p, t) {
  for (let i = 0; i < 7; i++) {
    const f = mod(t * .68 + i * .17, 1)
    const color = [gold, '#ff6978', ice, mint][i % 4]
    const x = 45 + i * 94, y = 44 + 182 * noise(i + 9)
    const r = 126 * (1 - (1 - f) ** 3)
    p.alpha(1 - f * f, () => {
      p.glow(color + '60', x, y, 27 + r)
      for (let j = 0; j < 17; j++) {
        const a = j * TAU / 17 + i
        const arm = r * (.65 + noise(j + i * 19) * .49)
        const dx = arm * cos(a), dy = arm * sin(a)
        p.line(color, 3, [x + .71 * dx, y + .71 * dy + 35 * f * f, x + dx, y + dy + 53 * f * f])
        p.oval(white, x + dx, y + dy + 53 * f * f, 2.8)
      }
    })
  }
}

function newsChopper(p, t, u) {
  p.local(41 + u * 174, 126 - 29 * u + sin(t * 4) * 5, .82 + u * .13, .06, () => {
    const x = 68 + 96 * sin(t * 1.8)
    p.poly(p.grad(32, 21, x, 213, '#fff9ab98', '#fff9ab00'), [30, 19, 39, 19, x + 61, 222, x - 54, 222])
    p.line(ink, 5, [0, -30, 0, -11])
    const rotor = 79 * cos(t * 23)
    p.line('#b0dbd8', 4, [-rotor, -30, rotor, -30])
    p.oval('#86d2d542', 0, -30, 80, 6)
    p.poly('#d93746', [-28, -3, -76, -5, -83, -26, -67, -26, -58, -15, -11, -12], ink, 4)
    p.oval(ink, -74, -12, 6)
    p.line(ice, 3, [-74 + 15 * sin(19 * t), -12 + 15 * cos(19 * t), -74 - 15 * sin(19 * t), -12 - 15 * cos(19 * t)])
    p.round(red, -32, -21, 76, 45, 19, ink, 5)
    p.round('#85ecff', 8, -19, 34, 24, 8, ink, 4)
    p.box(white, -21, -8, 20, 14)
    p.line(ink, 5, [-19, 22, -19, 33, 26, 33, 26, 20])
    p.line(cream, 4, [-32, 34, 41, 34, 48, 30])
    p.oval(white, 35, 19, 6)
    p.glow('#ffffb99a', 36, 19, 28)
  })
}

function midnight(p, t, u, party) {
  const { box, line, poly, text, oval, local } = p
  p.wash('#021936', '#046f78', '#ff8d4f')
  if (party) fireworks(p, t)
  for (let i = 0; i < 16; i++) {
    const x = i * 48 - u * 54, y = 152 + 116 * noise(i)
    box('#12445a', x, y, 46, 398)
    for (let j = 0; j < 9; j++) box(j % 3 === 1 ? '#f59154' : '#399792', x + 8, y + 18 * j, 21, 4)
  }
  for (let i = 0; i < 11; i++) {
    const x = i * 83 - u * 154
    const y = 234 + 123 * noise(i + 29)
    box(ink, x, y, 88, 328)
    box(navy, x + 4, y - 12, 56, 12)
    line(ink, 4, [x + 6, y - 11, x + 6, y - 36])
    for (let j = 0; j < 15; j++) {
      const a = noise(i * 15 + j)
      if (a > .25) box(a > .65 ? '#fbb257' : '#547e9a', x + 23 * (j % 3) + 5, y + floor(j / 3) * 26 + 15, 15, 11)
    }
  }
  if (!party) newsChopper(p, t, u)
  local(321, 204, party ? .92 : 1 + .14 * u, 0, () => {
    poly('#2d3752', [-124,291, -114,-38, -91,-38, -82,-99, -51,-99, -40,-137, 40,-137, 51,-99, 82,-99, 91,-38, 114,-38, 124,291], ink, 7)
    for (let i = -3; i <= 3; i++) box('#9c5c4b', i * 32 - 6, 68, 12, 208)
    box('#ffc459', -139, 97, 278, 14, ink)
    line('#ffd984', 4, [0, -127, 0, -223])
    oval('#ff6b55', 0, -164, 6)
    oval('#963538', 0, -10, 119, 119, ink, 10)
    oval('#ffecb2', 0, -10, 105, 105, '#ee9450', 7)
    for (let j = 0; j < 60; j++) {
      const a = j * TAU / 60, b = j % 5 ? 94 : 81
      line(ink, j % 5 ? 2 : 6, [b * cos(a), b * sin(a) - 10, 99 * cos(a), 99 * sin(a) - 10])
    }
    text('12', 0, -74, 32, ink)
    text('9', -68, -10, 32, ink)
    text('3', 68, -10, 32, ink)
    text('6', 0, 54, 32, ink)
    line(ink, 12, [0, -10, -2, -80])
    line(ink, 9, [0, -9, 0, -53])
    const sec = (party ? floor(t) : 43 + floor(t)) * TAU / 60
    line(red, 5, [0, -10, 87 * sin(sec), -10 - 87 * cos(sec)])
    oval(red, 0, -10, 10, 10, ink, 3)
    if (!party) {
      p.round(ink, -173, 128, 346, 69, 7, gold, 4)
      text('23:59:' + (43 + floor(t)), 0, 162, 53, '#ffda7b', 304, MONO)
    }
  })
}

function date(p, t, u) {
  midnight(p, t, u, false)
  p.round(ink, 254, 24, 342, 59, 7, gold, 4)
  p.text('DEC 31, 1999', 425, 54, 42, white, 313, MONO)
}

function windowFrame(p, x, y, w, h, title, color, clock) {
  p.box('#999f9c', x + 6, y + 7, w, h, ink, 5)
  p.box('#d6d7c8', x, y, w, h, ink, 4)
  p.line(white, 4, [x + 3, y + h - 3, x + 3, y + 3, x + w - 3, y + 3])
  p.box(color, x + 7, y + 7, w - 14, 46)
  if (clock) {
    for (let i = 0; i < 3; i++) {
      p.box(mint, x + 71, y + 16 + 12 * i, 164, 4)
      for (let j = 0; j < 3; j++) p.box(i && j ? white : mint, x + 18 + j * 13, y + 14 + i * 11, 11, 9)
    }
    p.text(title, x + w - 274, y + 29, 27, white, 138, MONO)
    p.round('#ffdb51', x + w - 197, y + 8, 184, 44, 3, ink, 3)
    p.text(clock, x + w - 107, y + 30, 30, ink, 168, MONO)
    return
  }
  p.text(title, x + w / 2 - 22, y + 29, 29, white, w - 79, MONO)
  p.box(cream, x + w - 47, y + 12, 34, 33, ink, 2)
  p.text('X', x + w - 30, y + 29, 25, ink, 26, MONO)
}

function password(p, t, u) {
  p.wash('#0d3037', '#182b47')
  p.zoom(311, 217, 1 + .21 * u, () => {
    p.round('#c1ba98', 23, -19, 593, 502, 34, ink, 9)
    p.round('#e3ddbd', 29, -28, 563, 490, 29, ink, 5)
    p.round('#737264', 47, 10, 530, 394, 32, ink, 5)
    p.round('#033d40', 68, 24, 489, 361, 29, ink, 9)
    p.glow('#55ffb382', 320, 191, 245)
    for (let i = 0; i < 7; i++) p.box('#046f53', 89, 99 + i * 39, 446, 3)
    windowFrame(p, 100, 87, 419, 242, 'END OF WORLD', '#9f2134')
    p.poly(gold, [131, 222, 172, 145, 212, 222], ink, 5)
    p.text('!', 172, 195, 54, ink)
    p.text('PASSWORD', 353, 168, 42, ink, 253)
    p.text('REQUIRED', 352, 210, 42, red, 251)
    p.box(white, 132, 247, 349, 57, ink, 3)
    if (mod(t, .78) < .43) p.box(ink, 144, 257, 16, 36)
    for (let j = 0; j < 5; j++) p.round(metal, 101 + j * 45, 419, 36, 18, 4, ink, 2)
    p.oval(mint, 523, 427, 8, 8, pine, 3)
  })
  caption(p, 'THE PLANET IS LOCKED OUT.', '#fff19f')
}

function office(p, t) {
  p.wash('#328982', '#adc8a6', '#3e665c')
  for (let i = 0; i < 6; i++) {
    p.box('#153e57', i * 132 - 33, 15, 125, 186)
    p.box('#18576c', i * 132 - 23, 30, 106, 136)
    for (let j = 0; j < 8; j++) p.box(j % 2 ? '#eb875b' : '#4abcaf', i * 132 - 15 + noise(j + i) * 66, 88 + 11 * j, 12, 5)
  }
  for (let i = 0; i < 6; i++) p.box('#8fb8b5ae', 0, i * 21, 640, 8)
  p.box('#1f6467', 0, 207, 640, 160)
  p.box('#affacf', 0, 208, 640, 10)
  for (let i = 0; i < 7; i++) {
    p.local(i * 31 + 9, 239 + 9 * noise(i), 1, .12 * sin(i), () => {
      p.box(i % 3 ? '#a55550' : '#f9ba53', 0, 0, 28, 121, ink, 3)
      p.box(cream, 5, 12, 18, 51)
      p.oval(ink, 14, 90, 6)
    })
  }
  p.box('#9e6747', 0, 363, 640, 151)
  p.glow('#58e8c09e', 561, 257 + sin(t) * 39, 266)
}

function temp(p, t, phone, determined) {
  const { poly, oval, box, line, round, local } = p
  const dark = '#671e37', hair = '#c24333', skin = '#ffb17c'
  poly('#f1ad39', [-185, 234, -170, 147, [-164, 106, -60, 104], 60, 82, [169, 96, 173, 144], 183, 244], ink, 7)
  poly('#fef2c3', [-62, 99, -7, 237, 44, 241, 79, 105], ink, 4)
  poly('#d16b47', [-42, 58, -34, 115, 8, 140, 41, 105, 40, 67], ink, 6)
  poly('#db643e', [-100, 105, -56, 92, -11, 221, -92, 174, -79, 154, -113, 129], ink)
  poly('#db643e', [105, 99, 58, 85, 18, 221, 93, 169, 79, 146, 122, 122], ink)
  round(white, 62, 171, 109, 45, 6, ink)
  p.text('TEMP', 116, 193, 29, ink, 96, MONO)
  local(0, 5 * sin(t * 5), 1, phone ? -.12 : .063, () => {
    poly(dark, [-121, 61, [-146, -122, -45, -127], [98, -169, 115, -47], 120, 89, 68, 103, -88, 97], ink, 6)
    poly(skin, [-74, -59, [6, -117, 86, -61], 84, 19, [78, 80, 19, 107], [-26, 106, -70, 44]], ink, 5)
    poly('#df7753', [-71, -13, -45, 12, [-35, 82, 19, 100], [-25, 104, -67, 41]])
    poly(hair, [-107, 78, [-137, -52, -119, -166, 5, -123], [74, -176, 115, -68], 108, 3, [47, -37, 38, -89], [20, -60, -68, -27], -85, 91], ink, 6)
    line('#fa8544', 9, [-102, -54, [-90, -120, -18, -108]])
    line(dark, 6, [-74, -56, [1, -81, 14, -108]])
    line(ink, 11, [-79, -8, -143, -95])
    line('#ffcf52', 6, [-79, -8, -143, -95])
    oval(gold, -74, 44, 12, 16, ink, 4)
    line(ink, 9, [-80, -20, 101, -23])
    for (const k of [-1, 1]) {
      const x = 42 * k + 13
      round('#dcfde7', x - 38, -25, 77, 58, 17, ink, 6)
      const eye = blink(t)
      oval(ink, x + 8, 4, 8, 15 * eye)
      oval(white, x + 10, -1, 3)
      line(ink, 6, [x - 21 * k, -36 + (determined ? 12 : 0), x + 15 * k, -42])
      poly('#54cbbb94', [x - 29, -20, x - 9, -20, x - 28, 24])
    }
    poly('#da7754', [11, 14, 24, 34, 9, 37])
    if (phone) oval('#9e2146', 16, 63, 15, 5 + 8 * wave(t * 11) * (1 - ease(t, 1, 1.43)))
    else line(dark, 6, [-4, 62, [24, 69, 42, 57]])
    if (phone) {
      const receiver = [-103,-47,-135,-51,[-163,57,-82,120],-59,94]
      line(ink, 45, receiver)
      line('#008f94', 34, receiver)
      round('#ef945b', -150, 18, 44, 64, 18, ink, 5)
      for (let i = 0; i < 3; i++) line(ink, 4, [-131, 29 + 13 * i, -107, 24 + 14 * i])
      line(ink, 5, [-80, 118, [-83, 174, -11, 237, -71, 293]])
    }
  })
}

function cruise(p, t) {
  const { line, box, round, oval, poly } = p
  p.wash('#3396e3', '#a7f4f3', '#fffbb8')
  oval('#fff877', 543, 97, 71)
  box('#0db5c3', 283, 195, 433, 135)
  for (let i = 0; i < 9; i++) box('#fffcb0', 325 + 336 * noise(i) + 12 * sin(i + t * 3), 202 + i * 13, 41, 4)
  line(white, 13, [287, 230, 649, 230])
  for (let i = 0; i < 3; i++) box('#cfe9cf', 386 + i * 93, 233, 12, 183)
  p.local(483, 219 + sin(t * 3) * 5, .95, .074, () => {
    poly('#ff5262', [-169, 216, [-187, 93, -73, 92], 84, 84, [182, 85, 178, 254], -169, 274], ink, 6)
    for (let i = 0; i < 11; i++) p.star('#ffda53', -130 + (i % 6) * 54, 136 + floor(i / 6) * 61, 24, 6, .39)
    poly('#e37e42', [-67, 93, -26, 161, 55, 89, 43, 44, -37, 29], ink, 4)
    oval('#ec8c4b', -9, 0, 89, 113, ink, 6)
    oval('#fc9f52', -31, 7, 60, 89)
    oval('#a25023', 51, -63, 43, 72)
    oval('#fc9f52', 76, 0, 18, 24, ink, 4)
    oval('#ffd865', -29, -88, 149, 25, ink, 4)
    poly('#e1a23a', [-116,-87, -98,-137, [-90,-174,-35,-148], [40,-170,53,-126], 67,-87], ink, 5)
    box('#d22c41', -108, -113, 161, 20)
    line(ink, 10, [-99,-21, 83,-26])
    for (const k of [-1,1]) {
      const x = k * 43 - 18
      round(ink, x - 39, -34, 77, 49, 19)
      poly('#4883a0', [x - 27,-29,x - 6,-29,x - 24,5,x - 34,-3])
    }
    oval('#cd5142', -30, 20, 17, 12)
    oval(ink, -34, 63, 27, 9 + 9 * wave(t * 16) * ease(t, 1.3, 1.76))
    round(white, -56, 52, 43, 11, 3)
    poly('#8d361f', [-77, 54, [-60, 21, -31, 30], [-2, 21, 23, 55], -15, 51, -29, 42, -45, 53], ink, 4)
    p.local(94, 24, 1, -.19, () => {
      round(ink, -20, -63, 48, 148, 7)
      line(ink, 8, [18, -60, 20, -147])
      box('#85a5a3', -10, -50, 26, 31)
      round('#ffa052', -39, 9, 55, 62, 16, ink, 5)
      for (let i = 0; i < 3; i++) line(ink, 4, [-36, 21 + i * 15, -9, 25 + i * 13])
    })
  })
}

function call(p, t, u) {
  office(p, t)
  p.local(186 - u * 16, 201, .89, 0, () => temp(p, t, true, false))
  p.clip([358, -1, 642, -1, 642, 481, 247, 481], () => cruise(p, t))
  p.line(ink, 12, [358, -1, 247, 482])
  p.line(gold, 5, [358, -1, 247, 482])
  p.round(ink, 51, 310, 172, 40, 4)
  p.text('PAYROLL', 137, 330, 25, ice, 159, MONO)
  p.round(ink, 381, 310, 218, 40, 4)
  p.text('SINGLES CRUISE', 490, 330, 22, ice, 202, MONO)
  caption(p, u < .47 ? '“WHAT’S THE PASSWORD?”' : '“IT’S PASSWORD.”', u < .47 ? white : '#ffdd58', 410)
}

function payroll(p, t, u) {
  office(p, t)
  p.zoom(249, 221, 1 + .12 * u, () => {
    p.local(253, 197, 1.16, 0, () => temp(p, t, false, true))
    p.box('#a47949', 0, 372, 640, 121, ink)
    p.round(cream, 428, 64, 295, 295, 18, ink, 7)
    p.round(metal, 460, 79, 210, 271, 11, ink, 5)
    for (let i = 0; i < 9; i++) p.box(ink, 488 + i * 12, 202, 5, 97)
    p.box(metal, 463, 361, 182, 48, ink, 4)
    p.poly(cream, [198, 391, 395, 356, 469, 407, 252, 445], ink, 6)
    for (let i = 0; i < 3; i++) p.line('#808778', 9, [225 + i * 18, 396 + i * 13, 397 + i * 16, 368 + i * 14])
    for (let i = 0; i < 2; i++) {
      const x = 212 + i * 109
      p.local(x, 370 - i * 18 + 7 * sin(t * 21 + i * PI), 1, -.18, () => {
        p.round(skinTone, -14, -4, 89, 35, 15, ink, 5)
        p.round('#ffbf51', -88, -21, 95, 68, 25, ink, 6)
        for (let j = 0; j < 4; j++) p.round(skinTone, 7 + j * 15, 3 + sin(t * 34 + i + j) * 8, 19, 34, 9, ink, 3)
      })
    }
  })
  caption(p, 'ONE TEMP. ONE SPREADSHEET.', '#fff3b8', 422, 37)
}
const skinTone = '#ffb279'

function spreadsheet(p, t, u) {
  const { box, text, line } = p
  p.wash('#094c49')
  p.zoom(402, 275, 1 + .08 * u, () => {
    windowFrame(p, 20, 23, 589, 426, 'PLANET.XLS', pine, '23:59:' + (55 + floor(t)))
    box(white, 37, 92, 560, 61, ink, 3)
    box(mint, 39, 94, 107, 57, ink, 2)
    const selected = t >= .46
    text(selected ? 'B3' : 'B2', 93, 122, 32, ink, 91, MONO)
    const formula = '=B2+1'.slice(0, Math.max(0, floor(1 + (t - .54) * 3.6)))
    const input = selected ? formula + (mod(t, .74) < .38 ? '_' : ' ') : '1999'
    text(input, 312, 122, 45, ink, 292, MONO)
    const left = 39, top = 170, w = 554
    box('#ffffed', left, top, w, 240)
    box(metal, left, top, w, 42)
    box(metal, left, top, 56, 240)
    for (const x of [39, 95, 366, 594]) line('#687471', 3, [x, 170, x, 411])
    for (const y of [170, 212, 278, 344, 411]) line('#687471', 3, [left, y, 594, y])
    for (let i = 1; i <= 3; i++) text(i.toString(), 68, 178 + 66 * i, 31, ink, 33, MONO)
    text('A', 232, 191, 29, ink, 68, MONO)
    text('B', 481, 191, 29, ink, 68, MONO)
    for (let i = 0; i < 3; i++) text(['PEOPLE', 'YEAR', 'NEXT YEAR'][i], 231, 245 + 66 * i, 34, ink, 245, MONO)
    text('6 BILLION', 481, 245, 31, ink, 200, MONO)
    text('1999', 481, 311, 41, red, 190, MONO)
    const y = 278 + 66 * ease(t, .13, .56)
    box(null, 366, y, 230, 66, '#07944f', 8)
    box(pine, 585, y + 57, 19, 19, ink, 2)
    text(formula, 481, 378, 38, pine, 190, MONO)
    const px = 537 + 9 * ease(t, 0, .53) - 11 * ease(t, .59, 1.5)
    const py = 302 + 73 * ease(t, .13, .56) - 84 * ease(t, .56, 1.29)
    p.poly(white, [px, py, px + 2, py + 48, px + 15, py + 35, px + 28, py + 55, px + 38, py + 48, px + 28, py + 30, px + 44, py + 27], ink, 3)
  })
}

function enter(p, t, u) {
  p.wash('#287877', '#ffae37')
  const press = ease(t, .69, 1.1)
  rays(p, 349, 251, '#ffedb664', 23, .14 * t)
  p.local(321, 284, 1 + u * .25, -.14 + .03 * sin(61 * t) * wave(2 * t) * press, () => {
    p.round(ink, -214, -87, 428, 186, 23)
    p.round('#307456', -209, -137 + press * 52, 418, 225 - press * 52, 19, ink, 8)
    p.round('#74eab3', -198, -143 + press * 52, 396, 166, 17, ink, 7)
    p.line(ice, 9, [-179, -5 + press * 52, -179, -127 + press * 52, 174, -127 + press * 52])
    p.text('ENTER', 0, -59 + press * 52, 101, pine, 352, MONO)
    const y = -393 + 308 * ease(t, .14, 1.07)
    p.round('#fcab75', -63, y - 270, 157, 292, 69, ink, 7)
    p.round('#d63247', -38, y - 125, 105, 111, 28, ink, 6)
    p.line('#ffc19e', 9, [-17, y - 85, -13, y - 49])
    if (press > .54) for (const k of [-1,1]) p.star('#fff2a4', k * 183, -102, 56 + sin(19 * t) * 9, 7, .42, t, ink, 4)
  })
  p.round(ink, 186, 382, 269, 62, 5)
  p.text('23:59:' + (t > .84 ? 59 : 58), 320, 412, 41, '#fff18d', 241, MONO)
}

function saved(p, t, u) {
  midnight(p, t, u, true)
  flecks(p, t, [mint, red, gold, white], 50)
  p.local(320, 243, .61 + .39 * pop(t * 2.5), -.03, () => {
    foil(p, '2000', 0, -25, 213, '#fff9ad', 509, ink, '#dd654d', 12)
    p.round(pine, -195, 90, 390, 76, 8, white, 5)
    p.text('CHANGES SAVED', 0, 128, 40, ice, 358, MONO)
  })
}

function finalTitle(p, t, u) {
  p.wash('#051935', '#086466', '#041526')
  for (let i = 0; i < 24; i++) {
    const x = 28 * i - mod(t * 16, 28)
    p.line('#65d5b629', 2, [x, 0, x, 480])
    if (i < 14) p.line('#65d5b629', 2, [0, i * 40, 640, i * 40])
  }
  p.oval(null, 320, 224, 181, 181, '#ed9b38', 3)
  for (let i = 0; i < 60; i++) {
    const a = i * TAU / 60
    const r = i % 5 ? 174 : 152
    p.line('#ffd776', i % 5 ? 2 : 7, [320 + r * sin(a), 224 + r * cos(a), 320 + 182 * sin(a), 224 + 182 * cos(a)])
  }
  const a = floor(t) * PI / 30
  p.line(red, 7, [320, 224, 320 + sin(a) * 210, 224 - cos(a) * 210])
  p.local(320, 218, 1 + .053 * u, 0, () => {
    const steel = p.grad(0, -111, 0, 68, '#fffed2', '#58d4c6', '#c5fff9', '#346c7a', '#ffe8a5', '#fffefb')
    foil(p, 'Y2K', 0, -45, 252, steel, 475, ink, '#105960', 14)
    p.box('#cb2333', -251, 56, 502, 71, ink, 7)
    p.text('THE FINAL COUNTDOWN', 0, 90, 49, white, 476)
    p.star(white, 145, -122, 10 + wave(t * 6) ** 4 * 24, 4, .21, t)
  })
  p.text('BASED ON A TRUE FORMULA.', 320, 426, 34, ice, 511, SANS, ink, 7)
}

const cuts = [[2.96, date], [5.6, password], [9.4, call], [12.29, payroll], [15.15, spreadsheet], [17, enter], [19.9, saved], [24, finalTitle]]
export const countdown = (p, t) => sequence(p, t, cuts)
