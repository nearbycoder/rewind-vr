// My Dad Is a Robot · sunny appliances, curly pigtails and a clip-on tie.
import { PI, TAU, sin, cos, abs, noise, wave, pop, ease, blink, sequence, foil, rays, caption, flecks, SANS } from './ink.js'

const ink = '#342042', teal = '#008782', mint = '#51ddbd', white = '#fff8db'
const hot = '#f93860', peach = '#ff8842', yellow = '#ffdb3a', sky = '#60cdf1'

function nina(p, t, side, mood) {
  const { local, poly, oval, line, round } = p
  const talk = mood === 'talk', groan = mood === 'groan'
  const skin = '#c06343', light = '#ed8955', hair = '#3b1c3d', shine = '#7b3352'
  poly('#fd5592', [-120, 236, -117, 136, [-93, 91, -22, 88], 26, 88, [105, 103, 116, 136], 126, 235], ink, 6)
  poly('#008eb7', [-82, 103, -49, 94, -36, 151, 40, 151, 56, 94, 85, 108, 73, 248, -82, 248], ink, 5)
  oval(yellow, -55, 153, 9, 9, ink, 3)
  oval(yellow, 57, 153, 9, 9, ink, 3)
  p.star('#ffe764', 0, 194, 35, 5, .5, -.1, ink, 4)
  oval(skin, 3, 95, 35, 24, ink, 4)
  local(0, 3 * sin(t * 5), 1, side * (.06 * sin(t * 2.5) + (groan ? -.17 : .05)), () => {
    for (const k of [-1, 1]) {
      local(k * 84, -65, k, .21 * sin(t * 4 + k), () => {
        oval(yellow, -2, 0, 18, 29, ink, 4)
        for (let i = 0; i < 5; i++) oval(hair, 30 + i * 6 + 21 * cos(i * 1.7), i * 17 - 23, 35, 34)
        line(shine, 6, [25, -47, [48, -54, 60, -37]])
        line(shine, 5, [54, 37, [75, 31, 85, 47]])
        p.star(yellow, 1, 15, 22, 5, .58, .3, ink)
      }, 1)
    }
    oval(hair, -3, -14, 101, 105)
    for (const k of [-1, 1]) {
      oval(skin, 87 * k, 31, 20, 22, ink)
      oval(yellow, 90 * k, 51, 7, 7, ink, 3)
    }
    oval(skin, 0, 9, 87, 88, ink, 6)
    oval(light, side * 10, 8, 75, 81)
    poly(hair, [-89, 14, [-110, -91, -10, -102], [93, -117, 91, 19], 68, -19, [18, -20, 4, -55], [-9, -30, -37, -31], -23, -53, [-68, -44, -89, 14]])
    line(shine, 6, [-65, -61, [-31, -98, -2, -89]])
    p.local(-1, -80, 1, .08, () => {
      line('#c91c51', 14, [-87, -2, 89, -2])
      for (const k of [-1, 1]) {
        round('#ffd646', k * 36 - 34, -27, 68, 51, 19, ink, 4)
        round('#2187ab', k * 36 - 27, -19, 54, 36, 14, ink, 3)
        poly('#8bf8ef', [k * 36 - 14, -16, k * 36 + 4, -16, k * 36 - 10, 13, k * 36 - 20, 8])
      }
    })
    local(side * 6, 0, 1, 0, () => {
      for (const k of [-1, 1]) {
        const x = k * 36
        if (!groan) {
          const eye = blink(t)
          oval(white, x, 6, 23, 27 * eye, ink, 3)
          oval(hair, x + side * 9, talk ? 7 : 1, 12, 16 * eye)
          oval(white, x + side * 8 + 4, -4, 4, 4 * eye)
        } else line(ink, 6, [x - k * 16, 6, x + k * 15, -2, x - k * 3, 10, x + 17 * k, 15])
        line(ink, 5, [x - 12, -24, [x, -31, x + 16, -22]])
        for (let j = 0; j < 3; j++) oval('#9f3e44', (j * 9 + 43) * k, 38 + (j % 2) * 7, 2.4)
      }
      line('#a44546', 4, [-2, 21, 6, 27, -2, 29])
      if (groan) line(ink, 6, [-21, 64, [-2, 46, 24, 64]])
      else {
        const d = talk ? 10 + wave(t * 16) * 17 : 21
        poly('#7b2340', [-26, 50, [4, 56, 31, 44], [22, 51 + d, -14, 61 + d, -26, 50]], ink, 3)
        round(white, -9, 53, 12, 8, 2)
        round(white, 8, 51, 10, 8, 2)
      }
    })
  })
}

// Rubber bellows connect metal joints. Shoulders, elbows, wrists and knees
// are posed per shot, so a punch-line can stretch all the way across the set.
function pipe(p, points) {
  p.line(ink, 32, points)
  p.line('#567995', 24, points)
  for (let i = 0; i < points.length - 2; i += 2) {
    const x = points[i], y = points[i + 1], dx = points[i + 2] - x, dy = points[i + 3] - y
    const d = Math.hypot(dx, dy) || 1
    for (let j = 11; j < d; j += 15) {
      const xx = x + dx * j / d, yy = y + dy * j / d
      p.line('#b5e1d7', 5, [xx - dy * 11 / d, yy + dx * 11 / d, xx + dy * 11 / d, yy - dx * 11 / d])
    }
  }
  p.oval(mint, points[2], points[3], 22, 22, ink, 5)
  p.oval(teal, points[2], points[3], 10)
}

function glove(p, x, y, angle) {
  p.local(x, y, 1, angle, () => {
    p.round(teal, -28, -13, 56, 32, 8, ink, 5)
    p.round(mint, -34, -46, 68, 44, 18, ink, 5)
    for (let i = -1; i <= 1; i++) p.round('#bbeec9', -10 + i * 20, -56, 21, 34, 10, ink, 4)
    p.round(mint, -39, -34, 35, 24, 11, ink)
  })
}

function dad(p, t, mode = 'hello', active = 1) {
  const { box, round, line, poly, oval, local } = p
  const dance = mode === 'dance', stuck = mode === 'stuck'
  const beat = t * 6
  for (const k of [-1, 1]) {
    const lift = dance ? 56 * Math.max(0, k * sin(beat)) : 0
    const foot = k * (72 + lift * 1.6)
    pipe(p, [k * 56, 210, k * (57 + lift * .83), 269 - lift * 1.5, foot, 319 - lift])
    round('#22627f', foot - 37 + k * 8, 305 - lift, 76, 45, 18, ink, 6)
    box(ink, foot - 37 + k * 8, 339 - lift, 76, 11)
  }
  local(0, dance ? -13 * abs(sin(beat)) : 0, 1, dance ? .11 * cos(beat) : 0, () => {
    for (const k of [-1, 1]) {
      if (mode === 'joke' && k < 0) {
        const x = -136 + 18 * sin(4 * t), y = 108 + 7 * cos(4 * t)
        pipe(p, [-101, 90, -119, 169, x, y])
        bread(p, x - 12, y - 60, .68, -.12)
        glove(p, x, y, -.21)
        continue
      }
      const high = dance ? wave(beat + k * PI / 2) : mode === 'hello' && k > 0 ? .91 : .09
      const x = k * (stuck ? 173 : 178 + 53 * high)
      const y = stuck ? 42 : 192 - 272 * high
      pipe(p, [k * 103, 98, k * (167 + sin(beat) * 11), 159 - high * 65, x, y])
      glove(p, x, y, k * (stuck ? -.15 : (1 - high) * 2.87 + sin(beat) * high * .52))
    }
    round('#16878c', -111, 57, 222, 173, 32, ink, 7)
    round(mint, -108, 53, 216, 154, 28, ink, 6)
    line('#b5ffd7', 6, [-95, 132, -95, 86, [-91, 67, -74, 67], 63, 67])
    round('#f4eacf', -34, 15, 68, 59, 11, ink, 6)
    for (let i = 0; i < 3; i++) line(teal, 5, [-29, 34 + i * 11, 30, 34 + i * 11])
    for (const k of [-1, 1]) poly(white, [k * 72, 57, k * 55, 107, 0, 74], ink, 4)
    const tie = (dance ? 53 : 7) * sin(beat)
    poly(hot, [-20, 77, 20, 77, 9, 102, tie + 24, 164, tie, 190, tie - 23, 163, -9, 102], ink, 5)
    line(yellow, 8, [tie * .73 - 11, 148, tie * .73 + 12, 126])
    round(teal, 46, 120, 47, 47, 10, ink)
    oval('#ffde39', 70, 144, 13, 13, ink, 3)
    for (let i = 0; i < 3; i++) round('#026076', -83, 137 + i * 13, 38, 7, 3)
    local(0, -38 + 3 * sin(beat), 1, dance ? -.31 * sin(beat) : .047 * sin(t * 3) + .2 * (1 - active), () => {
      line(ink, 7, [23, -63, 48 + 9 * sin(t * 5), -111])
      oval(hot, 48 + 9 * sin(t * 5), -111, 13, 13, ink, 4)
      for (const k of [-1, 1]) {
        round(peach, k * 98 - 17, -30, 34, 63, 11, ink, 6)
        box(yellow, k * 108 - 5, -22, 8, 35)
      }
      round(teal, -99, -76, 198, 155, 33, ink, 7)
      round('#ffefd6', -98, -76, 196, 141, 32, ink, 6)
      round('#143451', -80, -51, 160, 98, 20, ink, 6)
      poly('#25516c', [-70, -38, 20, -44, -49, 38, -70, 31])
      for (const k of [-1, 1]) {
        oval('#a3a687', k * 75, -58, 4)
        oval('#a3a687', k * 75, 51, 4)
        if (active > .15) {
          const h = 17 * blink(t) * active
          oval('#8bffee', k * 36, -12, 8, h)
          if (stuck) line('#ffae53', 6, [k * 20, -27, k * 48, -36])
        } else line('#578393', 4, [k * 24, -6, k * 47, -6])
      }
      if (active > .25) {
        if (mode === 'joke') for (let i = 0; i < 9; i++) {
          const h = 2 + 10 * wave(19 * t + i) * wave(9 * t)
          box('#fff586', -35 + i * 8, 22 - h, 5, h * 2)
        }
        else line('#ffea6e', 6, [-23, 16, [0, stuck ? 1 : 43, 23, 16]])
      }
      p.glow('#5be6d537', 0, -6, 86)
    })
  })
}

function workshop(p, t, u) {
  p.wash('#4abee4', '#6796cc', '#8a5ca9')
  for (let i = 0; i < 60; i++) p.oval('#326ba371', 6 + i % 12 * 57, 18 + Math.floor(i / 12) * 57, 6)
  for (let i = 0; i < 5; i++) {
    p.local(76 + i * 129, 58, 1, sin(i) * .38, () => {
      p.round('#24587f', -9, 0, 18, 112, 8, ink, 4)
      p.oval('#b5efe1', 0, 11, 24, 24, ink, 5)
      p.oval('#5698bd', 0, 11, 10, 10, ink, 4)
    })
  }
  p.zoom(355, 237, 1 + .075 * u, () => {
    p.local(463, 218, 1.07, .07, () => dad(p, t, 'sit', 0))
    p.local(160, 225, 1.08, 0, () => nina(p, t, 1, 'smile'))
    p.box('#d37a59', 0, 339, 640, 180, ink, 6)
    p.box('#ffaf53', 0, 342, 640, 42)
    p.round('#1b6e91', 218, 323, 139, 59, 12, ink, 6)
    p.oval(ink, 288, 335, 32, 12)
    const angle = -.1 + .59 * ease(t, 1.6, 2.1)
    const arm = [205, 323, [262, 357, 268 + 103 * sin(angle), 329 - 103 * cos(angle)]]
    p.line(ink, 39, arm)
    p.line('#e98753', 28, arm)
    p.round('#fd5592', 169, 299, 60, 42, 20, ink, 5)
    p.local(288, 329, 1, angle, () => {
      p.round('#d4ead6', -9, -121, 18, 124, 6, ink)
      p.oval(hot, 0, -109, 28, 28, ink, 5)
      p.oval('#ffabad', 9, -119, 7)
      for (let i = 0; i < 3; i++) p.round('#efa268', -35, -128 + i * 14, 41, 19, 9, ink, 4)
    })
    if (t > 2.06) {
      for (let i = 0; i < 10; i++) {
        const a = i * TAU / 10 + t * .7
        p.star('#fcff9e', 451 + 131 * cos(a), 159 + 114 * sin(a), 6 + 27 * wave(i + t * 14), 4, .19, a)
      }
    }
  })
  caption(p, 'PARENTS’ NIGHT. 7 PM.', '#fff8b3')
}

function startup(p, t, u) {
  p.wash('#fff49d', '#ffae3d', '#ff685a')
  rays(p, 308, 226, '#fff1a970', 22, t * .31)
  const on = ease(t, .09, .46)
  p.local(313, 225 + u * 8, 1.31 - .18 * u, -.045, () => dad(p, t, 'hello', on))
  for (let i = 0; i < 9; i++) {
    p.star(white, 302 + cos(i * TAU / 9) * 250, 218 + sin(i * TAU / 9) * 188, 5 + wave(i + t * 5) * 21, 4, .3, .4)
  }
  caption(p, '6:59 PM. DAD’S READY.', white)
}

function doorway(p, t, u) {
  const { box, round, line } = p
  p.wash('#ffc394', '#ffe898')
  for (let i = 0; i < 8; i++) {
    box(i % 2 ? '#659ec5' : '#59bad1', i * 99 - 38, 44, 97, 341, ink, 4)
    for (let j = 0; j < 4; j++) round('#305577', i * 99 - 18, 76 + j * 12, 55, 6, 3)
    box('#ffda8b', i * 99 + 26, 211, 17, 38, ink, 3)
    p.oval(ink, i * 99 + 33, 242, 12)
  }
  box('#f9907a', 0, 389, 640, 120)
  box('#644278', 229, 75, 224, 338, ink, 5)
  for (const k of [-1, 1]) box('#90558a', 341 + k * 112 - 10, 80, 20, 335, ink)
  const effort = sin(t * 5)
  p.local(341 + 5 * effort, 194, .78 + .03 * cos(t * 5), .045 * effort, () => dad(p, t, 'stuck'))
  for (const k of [-1, 1]) {
    for (const [y, h] of [[78, 119], [320,92]]) {
      round('#ef7755', 341 + k * 100 - 14, y, 28, h, 5, ink, 4)
      line('#ffdc88', 5, [343 + k * 100, y + 9, 343 + k * 100, y + h - 9])
    }
    for (let i = 0; i < 3; i++) {
      const x = 341 + k * 170, y = 201 + i * 31
      line(yellow, 7, [x, y, x + k * (18 + 14 * wave(t * 8)), y + (i - 1) * 12])
    }
  }
  round('#fff0c4', 115, 24, 473, 73, 5, ink, 5)
  for (let j = 0; j < 3; j++) p.star([teal, hot, sky][j], 146 + 40 * j, 60, 19, 5, .51, .19 * sin(t * 4 + j))
  p.text('PARENTS’ NIGHT', 415, 61, 53, '#bc2256', 309)
  p.local(96, 337, .75 + .035 * u, 0, () => nina(p, t, 1, 'groan'))
  caption(p, 'SOME ASSEMBLY REQUIRED.', white, 430, 37)
}

function kitchen(p, t) {
  p.wash('#ffdc9c', '#f29c77')
  for (let i = 0; i < 11; i++) {
    p.box('#ed9462', i * 78, 0, 2, 340)
    if (i < 5) p.box('#ed9462', 0, i * 78, 640, 2)
  }
  p.round('#fff8dc', 288, 22, 319, 265, 16, ink, 6)
  p.box(sky, 303, 38, 287, 234)
  p.oval('#fffbc3', 507, 125, 63)
  for (let i = 0; i < 4; i++) p.oval('#88cc67', 343 + i * 67, 266, 58, 67 + 23 * noise(i))
  p.box(white, 439, 35, 12, 240)
  p.box(white, 303, 149, 287, 11)
  p.box('#f67c5e', 292, 256, 324, 90, ink, 5)
  p.round('#f0fff0', -45, 20, 279, 345, 13, ink, 6)
  p.round(teal, 191, 161, 18, 125, 9, ink)
  p.line(ink, 5, [0, 129, 231, 129])
  p.box('#73d8b1', 0, 326, 640, 155, ink, 5)
  p.box('#fee2a5', 0, 361, 640, 122, ink, 6)
  p.glow('#fff5896b', 589, 124 + sin(t) * 3, 234)
}

function bread(p, x, y, s, a) {
  p.local(x, y, s, a, () => {
    p.poly('#c94a24', [-44, 52, -43, -17, [-85, -66, 5, -69], [78, -68, 43, -13], 43, 52], ink, 5)
    p.poly('#ffb552', [-35, 42, -34, -20, [-69, -55, 5, -59], [61, -55, 34, -17], 34, 42])
    p.round('#fff287', -19, -23, 39, 32, 5, '#f09039', 3)
  })
}

function breakfast(p, t, u) {
  kitchen(p, t)
  p.local(186, 208, 1.13 + .08 * u, .07, () => nina(p, t, 1, 'talk'))
  p.box('#ffdeab', 0, 361, 640, 127, ink, 5)
  const f = ease(t, .78, 1.75), arc = sin(f * PI)
  bread(p, 459 - 22 * arc, 301 - 145 * arc - 51 * f, 1, -.27 * arc)
  p.round(teal, 357, 248, 207, 123, 35, ink, 6)
  p.round(mint, 358, 248, 188, 103, 35, ink, 5)
  p.line(white, 6, [371, 281, [376, 258, 415, 261]])
  p.oval('#20496b', 500, 305, 25, 25, ink, 4)
  p.oval('#ffda5a', 500, 305, 17)
  p.line(ink, 4, [500, 304, 508, 294])
  p.line(ink, 6, [584, 278, 584, 333])
  p.round(hot, 560, 317 - f * 48, 46, 20, 9, ink)
  for (let i = 0; i < 4; i++) p.round(teal, 381 + i * 18, 289, 9, 41, 4)
  if (arc > .16) {
    p.star(yellow, 368, 129, 19 * arc, 4, .27)
    p.star(yellow, 519, 170, 39 * arc, 4, .27)
  }
  caption(p, '“I’M HUNGRY.”', white)
}

function joke(p, t, u) {
  kitchen(p, t)
  p.local(422, 246, 1.18 + .16 * u, -.06, () => dad(p, t, 'joke'))
  p.local(110, 317, .87, .06, () => nina(p, t, 1, u > .36 ? 'groan' : 'smile'))
  caption(p, '“HI, HUNGRY. I’M DAD.”', '#fff098')
}

function disco(p, t, u) {
  const { line, poly, oval } = p
  p.wash('#3f158b', '#ff66a3', '#591573')
  for (let i = 0; i < 5; i++) {
    const x = i * 172 + 181 * sin(t * 2 + i)
    poly(i % 2 ? '#52ffee63' : '#fffbad77', [101 + i * 106, -33, x - 80, 427, x + 80, 427])
  }
  for (let i = 0; i < 7; i++) line('#ffb7da', 3, [0, 375 + i * i * 4, 640, 375 + i * i * 4])
  for (let i = -7; i <= 7; i++) line('#ffabda', 3, [320 + 61 * i, 375, 320 + 132 * i, 482])
  p.local(322 + 69 * sin(t * 3), 146 + sin(t * 6) * 10, .72 + .075 * u, .05, () => {
    oval('#6a1957a0', 0, 335, 169, 29)
    dad(p, t, 'dance')
  })
  p.local(75, 379, .6, .1, () => nina(p, t, 1, 'groan'))
  flecks(p, t, [yellow, '#61f3f7', '#ff8ea5'], 46)
  caption(p, 'THE TOASTER TAUGHT HIM THAT.', white, 430, 35)
}

function dadTitle(p, t, u) {
  p.wash('#ffed85', '#ffbb4b', '#ff8652')
  rays(p, 318, 236, '#fff9ab5c', 21, -.1 * t)
  flecks(p, t, [mint, hot, white, sky], 56)
  p.local(320, 211, 1 + .039 * u, -.062 + .02 * sin(t * 3), () => {
    foil(p, 'MY DAD', 0, -88, 108, white, 431, ink, teal)
    p.round(ink, -104, -19, 208, 54, 27)
    p.text('IS A', 0, 8, 44, '#ffdc45', 144, SANS)
    for (const k of [-1, 1]) {
      p.star(white, k * 160, 6, 26, 5, .48, t * k, ink, 4)
      p.line(ink, 6, [k * 196, 6, k * 247, 6])
    }
    p.local(0, 101, 1 - .36 * (1 - pop(t * 2.8)), 0, () => foil(p, 'ROBOT', 0, 0, 163, hot, 512, ink, '#b61751', 10))
  })
  p.text('BATTERIES AND BAD JOKES INCLUDED.', 320, 424, 30, ink, 542, SANS)
}

const cuts = [[3.15, workshop], [6.07, startup], [9.63, doorway], [12.91, breakfast], [16.32, joke], [19.72, disco], [24, dadTitle]]
export const dadComedy = (p, t) => sequence(p, t, cuts)
