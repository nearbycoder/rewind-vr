// The Last Rewind · two-colour night lighting, a tape and an unreliable newscast.
import { TAU, sin, cos, abs, mod, floor, ease, mix, noise, blink, sequence, caption, MONO, BOLD, SANS } from './ink.js'

const night = '#07091b', shadow = '#271734', violet = '#53406a'
const sea = '#78e7e3', pale = '#cef8dc', red = '#ff2747', blood = '#9a153d'

function tracking(p, t, amount = 1) {
  const frame = floor(t * 15)
  const y = mod(489 - t * 157, 518) - 19
  p.alpha(amount, () => {
    for (let i = 1; i <= 38; i++) {
      const x = noise(frame * i) * 780 - 85
      p.box(i % 3 ? '#b0fbff79' : '#ff344ba6', x, y + noise(i * frame + 6) * 18, 4 + noise(i * 19) * 142, 1 + i % 3)
    }
    for (let i = 0; i < 14; i++) p.box('#9df2ff80', noise(i * 251 + frame) * 640, noise(i * 147 + frame) * 480, 1 + i % 3, 2)
  })
}

function reel(p, x, y, r, a) {
  p.local(x, y, r / 60, a, () => {
    p.oval('#17172b', 0, 0, 77, 77, '#605372', 3)
    p.oval('#0a0b1b', 0, 0, 69, 69, '#23223b', 3)
    p.oval('#756a85', 0, 0, 57, 57, night, 4)
    p.oval('#bbc9c4', 0, 0, 48)
    p.oval(night, 0, 0, 24)
    for (let i = 0; i < 6; i++) p.local(0, 0, 1, i * TAU / 6, () => {
      p.round('#bbc9c4', -6, -30, 12, 14, 2)
      p.oval('#50465b', 0, -39, 6)
    })
  })
}

function tape(p, t) {
  const { box, round, line, poly, text } = p
  round('#06061b', -232, -111, 464, 262, 9, '#020413', 6)
  round(p.grad(-196, -115, 174, 134, '#354563', '#0e1734', '#292543'), -235, -132, 470, 262, 9, '#080a1a', 7)
  line('#7adade', 3, [-229, 88, -229, -124, 228, -124])
  box('#0a0e21', -232, -94, 464, 9)
  for (let i = 0; i < 16; i++) box('#4f516a66', -213, -77 + i * 12, 426, 3)
  round(night, -207, -66, 414, 157, 23, '#454868', 5)
  for (const k of [-1, 1]) {
    const x = k * 144
    reel(p, x, 13, 46, t * 2)
    poly('#7bf4ee2b', [x - 36, -56, x - 5, -56, x + 42, 78, x + 14, 78])
    p.oval(night, k * 210, 107, 9)
    p.line('#495774', 2, [k * 210 - 5, 107, k * 210 + 5, 107])
  }
  round(night, -104, -76, 208, 179, 5)
  round('#e2dfba', -99, -68, 198, 161, 4, '#334253', 3)
  box('#97213b', -96, -59, 192, 32)
  text('CHANNEL 13', 0, -42, 23, '#fff4da', 175, SANS)
  for (let i = 0; i < 3; i++) box('#778184', -91, -14 + i * 42, 182, 1.6)
  p.local(0, 13, 1, -.1, () => text('TOMORROW', 0, 0, 43, night, 181))
  text('11 PM NEWS', 0, 56, 23, '#8a1d36', 169, MONO)
  poly('#ef2d45', [-17, -117, 17, -117, 0, -99])
  for (let i = 0; i < 19; i++) box('#5f618266', -192 + i * 20, 135, 6, 6)
}

function found(p, t, u) {
  p.wash('#152c51', '#28152e', '#060914')
  p.glow('#418ab5ab', 111, 82, 352)
  p.glow('#ea124592', 609, 328, 357)
  for (let i = 0; i < 4; i++) p.poly('#14091d8a', [104 + i * 192, 0, 148 + i * 192, 0, -174 + i * 192, 480, -218 + i * 192, 480])
  const end = 577 + sin(t) * 25
  p.line('#03060c', 23, [28, 556, [41, 371, end, 486, 554, 329], [493, 202, 549, 144, 583, 95], [622, 4, 422, 10, 412, 186]])
  p.line('#ba2b4e', 3, [28, 545, [41, 360, end, 475, 554, 318], [493, 191, 549, 133, 583, 84], [622, -7, 422, 0, 412, 175]])
  p.local(309, 214, .92 + u * .22, -.224 + .112 * u, () => {
    tape(p, t)
    p.clip([-230, -127, 230, -127, 230, 124, -230, 124], () => {
      const x = mix(-520, 384, u)
      p.poly('#cef7fb24', [x, -166, x + 96, -166, x + 291, 155, x + 195, 155])
    })
  })
  caption(p, 'IT WAS DUE YESTERDAY.', '#def7dc', 428, 36)
}

function shelves(p, t) {
  const { box, grad, glow } = p
  p.wash('#170f27', '#0a1022')
  for (let row = 0; row < 3; row++) {
    const y = row * 154 + 109
    for (let i = 0; i < 22; i++) {
      const x = i * 32 - 15
      const n = row * 22 + i, h = 95 + 27 * noise(n)
      box(['#1b2642', '#352044', '#18203c', '#4b1d3a'][n % 4], x, y - h, 28, h)
      box('#93d8fb29', x + 3, y - h, 4, h)
      box('#74959f5b', x + 6, y - 26, 17, 19)
      box('#01082580', x + 5, y - h + 9, 17, 5)
    }
    box(grad(0, y, 0, y + 15, '#65526c', '#140f25', '#0d0a22'), 0, y, 640, 17)
  }
  glow('#ec114755', 591, 132, 345 + 8 * sin(t * 4))
  p.box(p.radial(302, 202, 450, '#0a0a1c00', '#050513d9'), 0, 0, 640, 480)
}

// The same clerk appears live and in the reporter's inset photograph.
function clerk(p, t, fear) {
  const { local, poly, line, oval, round } = p
  const shade = '#206481', skin = '#74c6cb', hair = '#16122a'
  poly('#463865', [-166, 241, [-173, 138, -107, 108], -28, 76, 36, 67, 125, 116, [174, 151, 159, 241]], night, 7)
  poly('#0c1733', [49, 99, 12, 240, 157, 234, 133, 128])
  poly(shade, [-47, 49, -48, 98, -8, 151, 37, 97, 37, 24], night, 5)
  poly('#bacad0', [-51, 82, -5, 139, -54, 156, -76, 98], night)
  poly('#3a7187', [37, 80, -5, 139, 45, 137, 57, 103], night)
  round('#dad6bd', -125, 174, 98, 38, 5, night)
  p.text('BESS', -76, 193, 27, '#2e2337', 82, MONO)
  local(-2, -6 * sin(t * 2), 1, -.04 + .055 * sin(t * 1.8), () => {
    poly(hair, [-130, 99, [-101, 57, -134, -53, -85, -105], [-19, -181, 92, -132, 104, -60], [124, 24, 86, 53, 128, 103], 59, 111, 37, 76, 46, 117, -70, 92, -103, 108], night, 5)
    poly(shade, [-75, -57, [6, -127, 81, -42], 66, 39, [36, 99, -12, 103], [-76, 76, -79, -15]], night)
    poly(skin, [-71, -42, [-37, -48, 12, -77], 1, -34, -5, 7, -21, 31, -6, 45, 7, 40, 8, 93, [-8, 108, -40, 78], [-73, 49, -71, -42]])
    poly('#163751', [5, -37, 55, -53, 74, -21, 67, 2, 20, -7])
    for (const k of [-1, 1]) {
      const x = k * 37 - 4
      local(x, -6, 1, k * .09, () => {
        const h = 8 + fear * 9
        poly(k < 0 ? '#effbe0' : '#8adfe1', [-26, 2, [-6, -h * 2, 24, -2], [5, h * 1.7, -26, 2]], night, 3)
        oval(night, -3, -1, 7 - fear * 2, 8 - fear)
        oval(pale, -6, -4, 2)
      }, blink(t))
      line(night, 6, [x - k * 18, -32 - fear * 13, [x, -37 - fear * 9, x + k * 24, -27]])
      line('#173a59', 3, [x - 12, 16, x + 9, 21])
    }
    poly(hair, [-93, -23, [-20, -35, 1, -82], 9, -50, 25, -75, [74, -53, 78, 34], 86, -67, 27, -111, -77, -93])
    line(sea, 5, [-100, -3, [-106, -95, -43, -118], [-14, -130, 14, -122]])
    line(red, 4, [59, -117, [111, -94, 105, -29], [98, 62, 120, 91]])
    line('#254366', 3, [-22, 35, -12, 38, -5, 34])
    oval('#431639', -9, 60, 16, 3 + fear * (8 + 2 * sin(t * 3)), night, 3)
    line(pale, 2, [-17, 57 - fear * 4, -2, 57 - fear * 5])
    oval(red, -83, 40, 6, 11, night, 3)
  })
}

function anchor(p, t) {
  const { poly, line, oval, box, local } = p
  poly('#30334d', [-159, 176, -150, 104, [-126, 87, -62, 75], 51, 73, [135, 82, 147, 123], 160, 176], night, 5)
  poly('#9fcbce', [-54, 72, 47, 73, 16, 169, -17, 174], night, 4)
  poly(night, [-19, 106, 19, 106, 9, 128, 18, 171, -18, 171, -10, 126])
  poly('#122f4b', [-92, 81, -49, 67, -11, 175, -76, 139, -62, 125, -91, 117])
  poly('#121633', [82, 81, 45, 67, 11, 175, 76, 139, 62, 125, 91, 117])
  local(0, 2 * sin(t * 4), 1, .04 * sin(t * 2), () => {
    for (const k of [-1, 1]) oval('#59819a', k * 69, 5, 11, 26, night, 3)
    poly('#498096', [-68, -48, -58, 47, -24, 92, 29, 88, 59, 44, 67, -69, 2, -97], night, 6)
    poly('#93ceca', [-61, -47, 27, -73, -1, -34, -18, 14, -3, 24, 3, 35, -18, 52, 4, 85, -23, 86, -53, 44])
    poly(night, [-66, 0, [-117, -91, -56, -98], [22, -129, 62, -103], [100, -92, 65, -6], 52, -59, [-1, -44, -41, -74], -61, -49])
    line('#73aebc', 4, [-72, -61, [-60, -112, -1, -102]])
    for (const k of [-1, 1]) {
      const x = k * 31
      poly('#153253', [x - 22, -25, x + 21, -24, x + 14, 4, x - 14, 2])
      oval(pale, x, -9, 15, 6 * blink(t))
      oval(night, x, -9, 5)
      line(night, 5, [x - 19 * k, -17, x + 20 * k, -28])
    }
    line(night, 3, [0, -14, -12, 19, 6, 23])
    const mouth = 2 + abs(sin(t * 14) * cos(t * 9)) * 11
    oval('#220f29', 4, 48, 23, mouth)
    box(pale, -13, 46 - mouth * .4, 34, 3)
    line('#17304c', 4, [12, 65, 29, 55])
  })
}

function broadcast(p, t, topStory) {
  const { box, round, local, poly, text } = p
  p.wash('#163972', '#286c93', '#070c21')
  for (let i = 0; i < 11; i++) poly('#7bacc23f', [i * 79 - 60, 0, i * 79, 0, i * 79 - 176, 442, i * 79 - 213, 442])
  round('#41304b', 345, 79, 231, 230, 4, pale, 5)
  if (topStory) {
    p.clip([347, 82, 573, 82, 573, 306, 347, 306], () => local(460, 188, .79, 0, () => clerk(p, 1, .15)))
  } else {
    p.oval(night, 463, 176, 66, 73)
    poly(night, [353, 307, [357, 209, 454, 221], [558, 213, 571, 307]])
    text('?', 466, 180, 125, pale)
  }
  local(207, 185, 1.18, .013, () => anchor(p, t))
  box('#0b1034', 0, 320, 640, 120)
  box('#b41b41', 0, 318, 640, 18)
  box('#ff4559', 0, 318, 640, 5)
  poly('#d42646', [0, 338, 152, 338, 127, 440, 0, 440])
  text('13', 82, 383, 85, pale, 84)
  text(topStory ? 'CLERK FOUND DEAD' : 'NIGHT CLERK MISSING', 373, 380, topStory ? 58 : 54, pale, 449)
  text('OCT 25   11:00 PM', 425, 57, 30, pale, 311, MONO, '#122449', 4)
  box('#b5163c', 0, 273, 162, 46)
  text(topStory ? 'BREAKING' : 'NEWS', 91, 297, 31, pale, 126)
  tracking(p, t, .76)
}

function news(p, t, u) {
  shelves(p, t)
  p.zoom(309, 232, 1 + .17 * ease(u), () => {
    p.round('#19172e', 22, 6, 595, 459, 24, night, 10)
    p.round('#625975', 33, 17, 572, 420, 22, '#2c253c', 7)
    p.round(night, 44, 26, 550, 398, 18, night)
    const screen = [73, 50, [315, 19, 566, 50], [593, 221, 566, 398], [311, 422, 73, 398], [44, 222, 73, 50]]
    p.clip(screen, () => {
      p.local(61, 28, .814, 0, () => broadcast(p, t, false))
      p.box(p.radial(312, 217, 319, '#10163400', '#0d163406', '#140e27d6'), 32, 20, 570, 430)
      p.poly('#e4f9ff1a', [78, 32, 235, 29, 83, 383])
    })
    p.oval(red, 534, 450, 5)
    p.glow('#f22651a1', 532, 451, 31)
  })
}

function tomorrow(p, t, u) {
  shelves(p, t)
  p.zoom(228, 173, 1 + .19 * u, () => {
    p.local(436, 176, .95, .09, () => {
      p.line(night, 4, [-85, -80, 0, -184, 88, -80])
      p.round('#d1e4c1', -100, -89, 200, 200, 4, night, 6)
      p.box('#c11243', -98, -88, 196, 62)
      p.text('OCTOBER', 0, -58, 40, '#fff2ce', 185)
      p.text('24', 0, 39, 141, '#17112c', 180)
    })
    p.local(196, 232, 1.26, 0, () => clerk(p, t, ease(t, .2, 1.5)))
    p.glow('#4dbcee45', 96, 315, 302)
  })
  caption(p, '“THAT’S TOMORROW.”', pale, 417, 41)
}

function reverse(p, t, u) {
  p.wash('#120719', '#23162b')
  const hit = ease(t, .44, .58)
  p.local(321, 222, 1 + .24 * u, -.072, () => {
    p.round('#222538', -393, -164, 780, 330, 17, night, 12)
    p.round('#050918', -372, -127, 760, 139, 15, '#494257', 6)
    p.text(hit ? 'REW' : 'PLAY', -171, -56, 55, hit ? red : sea, 122, MONO)
    const frame = 670 - floor(hit * Math.max(0, t - .51) * 270)
    p.text('0:' + String(floor(frame / 60)).padStart(2, '0') + ':' + String(frame % 60).padStart(2, '0'), 86, -56, 67, sea, 317, MONO)
    for (let i = -2; i <= 2; i++) {
      p.round('#34344a', i * 139 - 61, 43, 123, 91, 9, night, 8)
      p.round(i === 0 && hit ? '#93142b' : '#736d81', i * 139 - 61, 39 + (i === 0 ? hit * 11 : 0), 123, 74, 9, night, 4)
    }
    p.box(night, -154, 59, 32, 32)
    p.poly(night, [124, 57, 165, 77, 124, 98])
    for (let i = 0; i < 2; i++) p.poly(pale, [i * 35 - 38, 77 + hit * 8, i * 35 - 5, 55 + hit * 8, i * 35 - 5, 99 + hit * 8])
    p.local(-21, 385 - 299 * (ease(t, .04, .56) - ease(t, .79, 1.26)), 1, -.23, () => {
      p.round('#416b89', -35, 0, 70, 278, 33, night, 6)
      p.round('#92bfc0', -29, 9, 44, 70, 21)
      p.line('#224462', 5, [-21, 96, 16, 106])
    })
    if (hit) p.glow('#ff174863', 0, 89, 181)
  })
  if (t > .55) tracking(p, t * 4, .8)
}

function headline(p, t, u) {
  p.zoom(402, 216, 1 + .069 * u, () => broadcast(p, t, true))
  if (u < .14) tracking(p, 2.42 + t * 8)
}

function live(p, t, u) {
  const { local, oval, poly, line } = p
  shelves(p, t)
  const reveal = ease(t, .2, 1.9)
  p.local(159 + reveal * 227, 201 - reveal * 39, 1.23, -.22, () => {
    poly('#030516', [-171, 278, [-146, 154, -65, 68], [-163, -231, 151, -187, 85, 59], [117, 82, 195, 196, 223, 303]])
    p.alpha(reveal, () => {
      for (const k of [-1, 1]) {
        const x = 35 * k
        p.glow('#ff193aa3', x, -13, 40)
        poly(red, [x - 19, -15, x, -20, x + 17, -16, x, -9])
        oval('#ffe5bb', x, -14, 3)
      }
      line('#dd3357', 3, [-53, 11, [0, 77 + reveal * 11, 60, 9]])
      for (let i = 0; i < 9; i++) line('#bd1f43', 2, [-42 + i * 10, 23 + sin(i * .36) * 16, -46 + i * 11, 30 + sin(i * .36) * 29])
    })
  })
  local(244 - u * 74, 217 + u * 32, 1.41 + u * .3, -.05, () => clerk(p, t, 1))
  local(443 - 96 * reveal, 504 - 139 * reveal, 1, -.48, () => {
    for (let i = 0; i < 4; i++) {
      const x = i * 26
      line('#24132f', 24, [x, 120, x, 13, x - 19, -19 + i * 5, x - 48, -32 + i * 6])
      line('#b52a55', 3, [x + 9, 61, x + 9, 6, x - 12, -26 + i * 5])
    }
  })
  p.box('#ac1237', 452, 361, 137, 64)
  p.text('LIVE', 520, 394, 58, pale, 114)
  tracking(p, t, .52)
  if (u > .83) tracking(p, 4.9 + t * 2)
}

function rewindTitle(p, t, u) {
  p.wash('#050616', '#200c26', '#040312')
  p.glow('#ae0a396f', 297, 228, 310)
  for (const k of [-1, 1]) p.alpha(.25, () => reel(p, 320 + k * 278, 216, 139, -t * .75))
  p.local(320, 219, 1 + .064 * u, 0, () => {
    const flicker = noise(121 + floor(t * 12)) > .92 ? 5 : 1.8
    p.text('THE LAST', 0, -84, 88, pale, 444, BOLD, night, 8)
    for (let i = 0; i < 2; i++) {
      p.poly(red, [-242 + i * 35, -84, -209 + i * 35, -107, -209 + i * 35, -61])
      p.poly(red, [177 + i * 35, -84, 210 + i * 35, -107, 210 + i * 35, -61])
    }
    p.text('REWIND', flicker * 1.5, 30, 180, '#57dee2', 517)
    p.text('REWIND', -flicker, 31, 180, p.grad(0, -38, 0, 98, '#fe606b', '#ff1337', '#ac0027'), 517, undefined, '#170b22', 3)
    p.box(night, -272, 62, 540, 4)
    p.box(red, -243, 115, 489, 3)
  })
  tracking(p, t, .43)
  p.text('BAD NEWS TRAVELS BACKWARDS.', 320, 401, 35, pale, 531, BOLD, night, 5)
}

const cuts = [[3.4, found], [7.2, news], [10.45, tomorrow], [12.65, reverse], [15.78, headline], [19.6, live], [24, rewindTitle]]
export const rewind = (p, t) => sequence(p, t, cuts)
