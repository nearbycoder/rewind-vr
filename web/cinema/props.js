// Moving artwork for the shelf previews. Each prop occupies approximately
// 200 × 200 stage units, with its pivot at the origin.
import { TAU, sin, cos, abs, wave, floor, blink, MONO } from './ink.js'

const ink = '#1b1436', white = '#fff9da', gold = '#ffcb35', brass = '#e97928', coral = '#ff654e'
const red = '#e22b54', wine = '#8d2251', teal = '#118a93', mint = '#64edd0', leaf = '#5cba64'
const steel = '#787ab1', silver = '#bbdceb', sky = '#3180e6', purple = '#6f45ab', brown = '#773c39'

function shine(p, t, x, y) {
  const s = wave(t * 3) ** 4
  p.star('#ffffff', x, y, 3 + 24 * s, 4, .19, .24 * t)
}

function dial(p, name, t) {
  const { oval, poly, line, local, box } = p
  oval(brass, 2, 6, 90, 90, ink, 7)
  oval(gold, 0, 0, 88, 88, ink, 5)
  oval(white, 0, 0, 76, 76, brown, 5)
  for (let j = 0; j < 24; j++) local(0, 0, 1, j * TAU / 24, () => box(ink, -2, -69, 4, j % 2 ? 5 : 14))
  if (name === 'compass') {
    for (let j = 0; j < 8; j++) local(0, 0, 1, j * TAU / 8, () => poly(j % 2 ? steel : teal, [-9, 0, 0, -46, 9, 0]))
    local(0, 0, 1, sin(t * 2) * .8 + .4, () => {
      poly(red, [-13, 0, 0, -61, 13, 0], ink, 4)
      poly(silver, [-13, 0, 0, 61, 13, 0], ink, 4)
    })
  } else {
    const a = floor(t * 4) * TAU / 60
    line(ink, 9, [-36, -29, 0, 0, 44, -37])
    line(red, 5, [-16 * sin(a), 16 * cos(a), 60 * sin(a), -60 * cos(a)])
  }
  oval(gold, 0, 0, 9, 9, ink)
  shine(p, t, 66, -57)
}

function technology(p, name, t) {
  const { local, line, oval, box, round, poly } = p
  switch (name) {
    case 'record':
      local(0, 0, 1, t * 2, () => {
        oval(ink, 0, 0, 95)
        for (let i = 0; i < 8; i++) oval(null, 0, 0, 44 + i * 6, 44 + i * 6, '#493775', 2)
        for (const k of [-1, 1]) poly('#dbedff55', [0, 0, k * 33, -84 * k, k * 64, -65 * k])
        oval(red, 0, 0, 38)
        p.star(gold, 0, 0, 28, 5, .57)
        oval(ink, 0, 0, 8)
      })
      break
    case 'tape':
      round('#292548', -99, -67, 198, 135, 9, ink, 7)
      round('#faeeb9', -88, -56, 176, 92, 5, ink, 4)
      box(coral, -85, -20, 170, 13)
      box(red, -85, -7, 170, 10)
      round(ink, -70, -24, 140, 48, 20)
      box(steel, -21, -15, 42, 30)
      box(ink, -19, -14, 20 + 11 * sin(t), 28)
      for (const k of [-1, 1]) {
        p.star(white, 46 * k, 0, 18, 8, .72, 4 * t)
        oval(ink, 46 * k, 0, 8)
        oval(silver, k * 42, 50, 6)
      }
      p.text('SIDE B', 0, -41, 20, ink, 145, MONO)
      break
    case 'radio':
      line(ink, 8, [-55, -48, 18, -105])
      line(silver, 3, [-55, -48, 18, -105])
      round(null, -63, -77, 128, 56, 9, ink, 11)
      round(red, -99, -56, 198, 133, 14, ink, 7)
      round('#ffa547', -92, -48, 184, 56, 5, ink, 3)
      box(ink, -77, -39, 154, 33)
      for (let i = 0; i < 16; i++) box(mint, -70 + 9 * i, -14 - 17 * wave(t * 11 + i), 6, 17 * wave(t * 11 + i))
      for (const k of [-1, 1]) {
        oval(ink, k * 53, 37, 34)
        oval(steel, k * 53, 37, 22 + 4 * sin(t * 12))
        oval(ink, k * 53, 37, 11)
      }
      break
    case 'mic':
      round(ink, -23, 12, 46, 100, 11)
      round(steel, -14, 23, 28, 82, 5)
      oval(silver, 0, -35, 59, 59, ink, 7)
      for (let i = 0; i < 6; i++) {
        const x = Math.sqrt(52 * 52 - (i * 14 - 35) ** 2)
        line(steel, 6, [-x, -70 + i * 14, x, -70 + i * 14])
      }
      round(red, -56, 2, 112, 29, 11, ink, 5)
      for (const k of [-1, 1]) for (let j = 0; j < 2; j++) line(gold, 6, [k * (68 + 14 * j), -60, [k * (77 + 16 * j + 9 * sin(t * 7)), -34, k * (68 + 14 * j), -9]])
      break
    case 'camera':
      round(ink, -58, -77, 102, 61, 9)
      round(steel, -98, -53, 196, 124, 13, ink, 7)
      box('#44355e', -94, -18, 188, 72)
      oval(blackLens(t), 10, 8, 57, 57, ink, 7)
      oval(silver, 10, 8, 47)
      oval(ink, 10, 8, 39)
      oval(teal, 10, 8, 32 * (.72 + .25 * wave(t * 5)))
      oval(white, 20, -1, 9)
      round('#f8fcff', -41, -67, 67, 25, 4)
      oval(red, -73, -34, 9)
      shine(p, t * 2, -14, -53)
      break
    case 'phone':
      round(red, -85, -35, 170, 113, 21, ink, 7)
      oval(ink, 0, 23, 50)
      oval(white, 0, 23, 42)
      local(0, 23, 1, wave(t * 4) * 1.7, () => {
        for (let i = 0; i < 10; i++) oval(ink, 30 * sin(i * TAU / 10), 30 * cos(i * TAU / 10), 6)
      })
      oval(red, 0, 23, 18)
      local(0, -57 - 12 * abs(sin(t * 6)), 1, .1 * sin(t * 15), () => {
        line(ink, 43, [-81, 15, -66, -15, 65, -15, 81, 15])
        line(coral, 30, [-81, 15, -66, -15, 65, -15, 81, 15])
        for (const k of [-1, 1]) round(red, k * 75 - 30, 0, 60, 32, 9, ink, 5)
      })
      break
  }
}

function blackLens(t) {
  return wave(t * 4) > .65 ? '#258db6' : '#164063'
}

function valuables(p, name, t, item) {
  const { oval, round, poly, line, box, local } = p
  switch (name) {
    case 'ticket':
      poly(gold, [-100,-57, 100,-57, 100,-18, [68,0,100,18], 100,57, -100,57, -100,18, [-68,0,-100,-18]], ink, 7)
      box(null, -77, -42, 153, 84, wine, 4)
      p.text('ADMIT', 0, -14, 44, ink, 141)
      p.text('ONE', 0, 21, 32, wine, 124, MONO)
      shine(p, t, 70, -47)
      break
    case 'coin':
      local(0, 0, .14 + .86 * abs(cos(t * 2)), 0, () => {
        oval(brass, 10, 5, 87, 87, ink, 7)
        oval(gold, 0, 0, 87, 87, ink, 6)
        oval('#ffae14', 0, 0, 72, 72, white, 4)
        if (item.id === 28) {
          p.local(0,-4,.63,0,() => {
            oval(brass,0,22,58,73,brown,5)
            for (const k of [-1,1]) oval(brown,k * 21,19,6,12)
            line(brown,7,[-17,54,[0,67,17,54]])
            poly(gold,[-64,-72,-21,-50,0,-93,30,-47,67,-77,48,-13,-51,-13],brown,7)
            oval(red,0,-43,11)
          })
        } else p.text('$', 0, -3, 126, white, 140, MONO, brown, 5)
        shine(p, t, 54, -58)
      }, 1)
      break
    case 'key':
      local(0, 0, 1, .7 + .11 * cos(t * 3), () => {
        poly(gold, [-14,-50, -14,96, 48,96, 48,70, 31,70, 31,55, 49,55, 49,33, 15,33, 15,-50], ink, 7)
        line(white, 5, [-4, -24, -4, 86])
        oval(gold, 0, -53, 48, 48, ink, 7)
        oval(brown, 0, -53, 25, 25, ink, 5)
        shine(p, t, -43, -62)
      })
      break
    case 'cup':
      for (const k of [-1, 1]) {
        const handle = [47 * k, -66, [129 * k, -94, 90 * k, 3, 41 * k, 7]]
        line(ink, 22, handle)
        line(brass, 12, handle)
      }
      round(brown, -65, 71, 130, 29, 6, ink, 6)
      poly(gold, [-67,-87, 67,-87, [64,21,14,30], 14,53, 46,72, -46,72, -14,53, -14,30, [-64,21,-67,-87]], ink, 7)
      oval(brass, 0, -85, 67, 11, ink, 4)
      line(white, 6, [-51,-63, [-47,-9,-24,4]])
      p.star(white, 0, -30, 32, 5, .54, 0, brown, 3)
      shine(p, t, 59, -86)
      break
    case 'crown':
      poly(gold, [-98,-53, -43,-20, 0,-82, 43,-20, 98,-53, 75,65, -75,65], ink, 7)
      for (let i = -1; i <= 1; i++) {
        oval(gold, i * 95, i ? -57 : -80, 11, 11, ink, 5)
        oval(i ? red : teal, 48 * i, 12, 13, 18, ink)
      }
      round(brass, -82, 47, 164, 26, 8, ink, 6)
      line(white, 5, [-71,54, 69,54])
      shine(p, t, 0, -85)
      break
    case 'case':
      round(null, -42, -90, 84, 50, 8, ink, 15)
      round('#ae5135', -98, -63, 196, 142, 15, ink, 7)
      round('#df8244', -98, -63, 196, 59, 14, ink, 6)
      for (const k of [-1, 1]) round(gold, 54 * k - 11, -23, 22, 40, 4, ink, 5)
      p.star(white, -18, 34, 26, 5, .56, sin(t) * .4, wine)
      shine(p, t, 52, -19)
      break
    case 'die':
      round(white, -75, -75, 150, 150, 25, ink, 8)
      for (const k of [-1, 1]) for (const j of [-1, 1]) oval(ink, 42 * k, 42 * j, 13)
      oval(red, 0, 0, 16)
      break
  }
}

function creature(p, name, t, item) {
  const { line, oval, local, poly, round } = p
  const black = ink
  const open = blink(t)
  switch (name) {
    case 'bird': {
      const duck = /duck|goose/i.test(item.title + item.description)
      const color = duck ? gold : /flamingo/i.test(item.title + item.description) ? '#f46aa3' : silver
      const dark = duck ? brass : steel
      poly(dark, [-32,-18, -103,-37, -84,1, -96,19, -33,33], black, 6)
      oval(color, -14, 8, 67, 56, ink, 6)
      oval(white, 6, 26, 40, 29)
      oval(color, 33, -29, 50, 51, ink, 6)
      local(-11, 0, 1, sin(t * 8) * .77, () => {
        poly(dark, [4,-15, [-26,-6,-98,-48], [-98,-19,-76,3], -92,1, [-42,51,-9,22]], ink, 6)
        line(white, 4, [-23, 5, -60, -4])
      })
      oval(white, 54, -42, 16, 19 * open, ink, 3)
      oval(ink, 60, -41, 7, 11 * open)
      poly(gold, [66,-24, 108,-11, 61,-2], ink, 5)
      poly(brass, [60,-4, 98,-9, 63,4 + 10 * wave(t * 5)], ink, 4)
      break
    }
    case 'dog': {
      const rabbit = /rabbit|bunny|wallaby/i.test(item.title + item.description)
      for (const k of [-1, 1]) local(61 * k, -38, 1, k * (.42 + .18 * sin(t * 4)), () => {
        oval(brown, 0, rabbit ? -20 : 25, 27, 62, ink, 6)
        oval('#dd815a', 0, rabbit ? -19 : 23, 10, 38)
      })
      oval('#f79652', 0, -3, 76, 73, ink, 6)
      oval(white, 0, 33, 62, 45, ink, 5)
      for (const k of [-1, 1]) oval(ink, k * 33, -15, 8, 16 * open)
      oval(ink, 0, 12, 23, 14)
      oval(white, 8, 8, 5)
      round(coral, -7, 44, 31, 29 + wave(t * 8) * 19, 15, ink, 4)
      line(ink, 5, [-29,33, [-7,64,31,37]])
      break
    }
    case 'fish':
      local(-54, 0, 1, .3 * sin(t * 7), () => poly(coral, [15,0,-47,-48,-35,0,-47,48], ink, 5))
      poly(red, [-33,-33, [-46,-99,42,-72,48,-29]], ink, 6)
      oval(gold, 14, -2, 76, 59, ink, 6)
      poly(brass, [3,-55, [-31,-4,4,51], -20,43, [-52,5,-19,-49]])
      oval(white, 51, -12, 23, 25 * open, ink, 4)
      oval(ink, 57, -11, 11, 14 * open)
      line(ink, 4, [57,27, [67,34,81,25]])
      for (let i = 0; i < 3; i++) oval(null, 90 - i * 9, -38 - i * 19 - 12 * wave(t * 2 + i), 7 + i, 7 + i, white, 3)
      break
    case 'bug':
      if (item.id === 24) {
        for (const k of [-1, 1]) {
          line(ink, 8, [k * 18,-32,k * 43,-82])
          oval(ink,k * 43,-82,10)
          for (let i = 0; i < 3; i++) line(ink,8,[0,8 + i * 21,k * 52,i * 20,k * 79,12 + i * 22 + k * 12 * sin(t * 8 + i)])
        }
        oval(wine,0,61,32,36,ink,6)
        oval(red,0,17,30,25,ink,6)
        oval(coral,0,-30,51,43,ink,6)
        for (const k of [-1,1]) {
          oval(white,k * 19,-32,16,18 * open)
          oval(ink,k * 19 + 4,-32,7,9 * open)
        }
        break
      }
      for (const k of [-1, 1]) {
        const x = k * 37
        local(0, 0, k, .28 * k * sin(t * 15), () => {
          oval(silver, 43, -33, 50, 47, ink, 5)
          oval(white, 51, -45, 25, 20)
        }, 1)
        line(ink, 5, [0,-26,x,-91])
        oval(ink, x,-92, 8)
        for (let j = 0; j < 3; j++) line(ink, 6, [x * .6, 15 + j * 21, x * 1.4, 18 + j * 22 + k * 8 * sin(j + t * 8)])
      }
      oval(ink, 0, 29, 41, 59)
      round(gold, -37, 15, 74, 19, 9)
      round(gold, -29, 48, 58, 19, 9)
      oval(ink, 0, -34, 47)
      for (const k of [-1, 1]) {
        oval(white, k * 19, -32, 15, 17 * open)
        oval(ink, k * 19 + 4, -32, 7, 9 * open)
      }
      break
    case 'fangs': {
      const bite = wave(6 * t) * 19
      oval(wine, 0, 0, 99, 63 + bite, ink, 7)
      oval(ink, 0, 0, 86, 48 + bite)
      oval(red, 0, 28 + bite, 47, 16)
      for (const k of [-1, 1]) poly(white, [31 * k, -32 - bite, 68 * k, -23 - bite, 48 * k, 34 - bite], ink, 4)
      for (let i = -2; i <= 2; i++) round(white, -14 + i * 27, -52 - bite + abs(i) * 5, 27, 28, 7, ink, 3)
      break
    }
    case 'eye':
      local(0, 0, 1, 0, () => {
        poly(white, [-102, 0, [0,-127,102,0], [0,127,-102,0]], ink, 8)
        oval(teal, 18 * sin(t * 2), 0, 47, 55, ink, 4)
        oval(ink, 22 * sin(t * 2), 0, 25, 32)
        oval(white, 15 + 25 * sin(t * 2), -18, 12)
        for (const k of [-1,1]) for (let i = 0; i < 3; i++) line(wine, 3, [k * (63 + 7 * i), -24 + i * 27, k * (52 + 6 * i), -16 + i * 19])
      }, open)
      line(ink, 7, [-65,-49, [1,-106,68,-54]])
      break
    case 'ghost':
      poly(iceGlow(t), [-78,71, -70,-28, [-63,-112,63,-117,72,-21], 85,76, 45,55, 21,91, -16,62, -57,88, -56,58], ink, 7)
      for (const k of [-1,1]) oval(ink, k * 29, -25, 13, 21 * open)
      oval(wine, 0, 22, 13, 10 + 11 * wave(t * 5))
      break
    case 'mask':
      poly(white, [-78, -82, [0,-59,78,-82], 72,10, [57,83,0,96], [-66,77,-73,8]], ink, 7)
      for (const k of [-1,1]) {
        poly(ink, [k * 10,-15, k * 53,-32, [k * 52,9,k * 10,-15]])
        oval(coral, k * 51, 7, 12)
      }
      poly(wine, [-39,22, [3,36,37,19], [0,80 + 14 * sin(t * 3),-39,22]], ink, 4)
      break
  }
}

function iceGlow(t) {
  return wave(t * 5) > .8 ? '#fff6db' : '#afebe1'
}

function nature(p, name, t) {
  const { line, oval, local, poly, box, round } = p
  switch (name) {
    case 'snow':
      for (let i = 0; i < 6; i++) local(0, 0, 1, t * .58 + i * TAU / 6, () => {
        for (const x of [-1, 1]) {
          line(ink, 16, [0, -21, 0, -67, x * 23, -87])
          line(mint, 9, [0, -21, 0, -67, x * 23, -87])
        }
        line(white, 9, [0, 0, 0, -96])
        line(white, 7, [-24,-56, 0,-38, 24,-56])
      })
      p.star(mint, 0, 0, 39, 6, .68, t * .58, ink, 4)
      oval(white, 0, 0, 12)
      break
    case 'flower':
      line(ink, 16, [0, 94, [11, 81, 0, -19]])
      line(leaf, 9, [0, 94, [11, 81, 0, -19]])
      for (const k of [-1, 1]) poly(leaf, [4,81, [21 * k,39,71 * k,48], [58 * k,84,4,81]], ink)
      for (let i = 0; i < 8; i++) local(0, -18, 1, .23 * t + i * TAU / 8, () => oval(coral, 0, -53, 25, 29, ink, 5))
      oval(gold, 0, -18, 39, 39, ink, 6)
      shine(p, t, 14, -28)
      break
    case 'drop':
      poly(sky, [0,-104, [23,-56,78,-15,72,31], [68,120,-69,120,-75,30], [-78,-14,-22,-55,0,-104]], ink, 7)
      line(mint, 11, [-33,-15, [-73,38,-25,63]])
      shine(p, t, -44, 11)
      break
    case 'flame':
    case 'candle': {
      const candle = name === 'candle'
      if (candle) {
        round(white, -42, -12, 84, 109, 10, ink, 6)
        box(gold, 21, -6, 12, 93)
        oval('#f3d879', 0, -10, 42, 12, ink, 4)
        line(ink, 7, [0,-8, 0,-29])
      }
      local(0, candle ? -60 : -3, candle ? .48 : 1, sin(t * 8) * .11, () => {
        poly(red, [-68,21, [-52,-21,-33,-12,-44,-58], -18,-38, [13,-62,8,-82,-3,-101], [47,-77,47,-22,37,-8], 57,-31, [130,86,-50,153,-68,21]], ink, 6)
        poly(gold, [-36,59, [-46,15,4,2,5,-29], [36,16,55,72,7,86], [-23,84,-36,59]])
      })
      break
    }
    case 'heart':
      local(0, 0, .93 + .11 * wave(t * 9) ** 4, 0, () => {
        poly(red, [0,89, [-39,45,-121,-16,-81,-70], [-55,-98,-14,-81,0,-48], [28,-107,94,-85,94,-30], [92,11,16,79,0,89]], ink, 7)
        line('#ffa581', 9, [-75,-27, [-78,-53,-54,-60]])
      })
      break
    case 'bolt':
      poly(gold, [-16,-98, 61,-98, 17,-28, 79,-28, -47,101, -20,18, -75,18], ink, 7)
      shine(p, t, 37, -90)
      break
    case 'star':
      p.star(gold, 0, 0, 100, 5, .56, .23 * sin(t * 3), ink, 7)
      p.star(white, 0, 0, 60, 5, .56, .23 * sin(t * 3))
      shine(p, t, 38, -33)
      break
    case 'planet':
      oval(p.grad(-67,-62,75,61, gold, coral, purple), 0, 0, 73, 73, ink, 7)
      line(white, 9, [-75,-29, [-158,18,-76,32,49,4], [130,-17,131,-57,62,-38]])
      line(brass, 6, [-74,29, [35,32,101,-18]])
      shine(p, t, -29, -56)
      break
  }
}

function vehicle(p, name, t) {
  const { local, poly, line, oval, box, round } = p
  switch (name) {
    case 'rocket':
      local(0, -9, 1, .74, () => {
        poly(coral, [-28,32, 0,102 + 14 * wave(t * 15), 26,32], ink, 6)
        poly(gold, [-23,37, 0,80 + 12 * wave(t * 15), 22,37])
        poly(red, [-31,-16, [-69,7,-78,74], -35,52, 35,52, 78,74, [69,7,31,-16]], ink, 6)
        poly(white, [-36,45, [-56,-14,-33,-76,0,-97], [34,-76,57,-14,36,45]], ink, 6)
        poly(coral, [-31,-56, [0,-111,3,-98,31,-56]], ink, 4)
        oval(sky, 0,-10, 24,24, ink,6)
        shine(p, t, -9, -21)
      })
      break
    case 'car':
      round(gold, -65,-79, 128,97, 30, ink, 6)
      round(teal, -53,-65, 102,65, 19, ink, 5)
      poly(mint, [-41,-57, -16,-57, -34,-21, -49,-21])
      box(ink, -9,-67, 8,53)
      round(gold, -99,-28, 198,85, 22, ink, 7)
      round(red, -106,16, 23,24, 5, ink, 4)
      round(white, 72,-9, 29,25, 4, ink, 4)
      for (const k of [-1, 1]) {
        oval(ink, 58 * k, 51, 31)
        oval(silver, 58 * k, 51, 19)
        oval(ink, 58 * k + 9 * cos(t * 9), 51 + 9 * sin(t * 9), 6)
      }
      break
    case 'train':
      round(red, -95,-67, 83,126, 8, ink, 6)
      round(white, -81,-49, 55,48, 4, ink, 5)
      round(ink, -103,-81, 101,21, 5)
      poly(ink, [26,-67, 76,-67, 64,-42, 64,13, 37,13, 37,-42])
      round(sky, -23,-18, 112,71, 16, ink, 6)
      box(gold, 40,-13, 19,60)
      round(brass, -97,29, 194,24, 8, ink, 5)
      for (let i = 0; i < 3; i++) {
        oval(ink, -62 + i * 61, 58, 30)
        oval(red, -62 + i * 61, 58, 20)
      }
      line(silver, 8, [-62 + cos(t * 8) * 11,58 + sin(t * 8) * 11,60 + cos(t * 8) * 11,58 + sin(t * 8) * 11])
      for (let i = 0; i < 3; i++) oval(white, 47 - i * 21, -82 - i * 9, 6 + wave(t * 6 + i) * 6)
      break
    case 'plane':
      poly(steel, [-28,-9, -61,-82, -35,-82, 39,-11], ink, 6)
      poly(gold, [-94,-42, -70,-42, -46,-14, [70,-48,79,-11], [95,40,8,31], -78,13], ink, 6)
      poly(sky, [-11,-23, [11,-62,44,-22]], ink, 4)
      poly(coral, [-24,4, -53,78, -26,78, 46,9], ink, 6)
      line(ink, 8, [78,-4, 95,-4])
      oval(silver, 95,-4, 7, 8 + abs(sin(t * 20)) * 54, ink, 3)
      p.star(white, -51,0,14,5,.46)
      break
    case 'boat':
      local(0, 1, 1, .14 * sin(t * 4), () => {
        line(ink, 9, [0,-91, 0,45])
        poly(white, [-6,-76, -85,22, -6,22], ink, 5)
        poly(coral, [9,-65, [58,-43,80,21], 9,21], ink, 5)
        poly(gold, [4,-80, 4,-98, 47,-95], ink, 3)
        poly(brass, [-91,33, 101,33, 61,79, -60,79], ink, 6)
        line(white, 6, [-66,49, 71,49])
      })
      line(ink, 14, [-96,77, [-74,94,-56,77], [-30,93,-4,77], [18,95,43,77], [64,94,94,77]])
      line(mint, 7, [-96,77, [-74,94,-56,77], [-30,93,-4,77], [18,95,43,77], [64,94,94,77]])
      break
  }
}

function household(p, name, t, item) {
  const { poly, box, line, local, round, oval } = p
  switch (name) {
    case 'bell':
      oval(null, 0, -76, 16, 16, ink, 7)
      oval(brass, 28 * sin(t * 7), 76, 20, 20, ink, 5)
      poly(gold, [-84,54, [-56,40,-62,-16,-49,-38], [-32,-85,35,-81,49,-38], [66,-12,42,25,84,54]], ink, 7)
      round(gold, -87, 46, 174, 29, 12, ink, 6)
      line(white, 7, [-45,12, [-46,-32,-20,-43]])
      shine(p, t, 38, -42)
      break
    case 'ball': {
      const copy = item.title + ' ' + item.description
      local(0, 0, 1, t * 2.37, () => {
        if (/basketball|backboard/i.test(copy)) {
          oval(brass, 0,0,83,83, ink,7)
          line(ink, 6, [-81,0, 81,0])
          line(ink, 6, [0,-81, 0,81])
          for (const k of [-1,1]) line(ink, 6, [62 * k,-52, [3 * k,1,62 * k,53]])
        } else if (/bowl|pinball|marble|wrecking|rubber|packing/i.test(copy)) {
          oval(p.radial(-33,-37,128, '#d0fffa', teal, '#193b85'), 0,0,85,85, ink, 7)
          if (/bowl/i.test(copy)) for (let i = 0; i < 3; i++) oval(ink, [-16,21,3][i], [-39,-38,4][i], 13)
          oval(white,-40,-41,17,9)
        } else {
          oval(white,0,0,85,85, ink,7)
          for (const k of [-1,1]) {
            line(red, 6, [52 * k,-64,[0,0,52 * k,65]])
            for (let j = -3; j <= 3; j++) line(red, 4, [(19 + j * j * 2) * k,j * 15, (39 + j * j * 2) * k,j * 15])
          }
        }
      })
      break
    }
    case 'book':
      for (const k of [-1,1]) local(0,0,k,0,() => {
        poly(red, [0,-42, 95,-59, 95,79, 0,86], ink,6)
        poly(white, [0,-53, [35,-84,85,-76], 85,56, [30,56,0,78]], ink,5)
        for (let j = 0; j < 5; j++) line(steel, 4, [13,-39 + 21 * j, [44,-56 + j * 21,68,-53 + j * 21]])
      },1)
      local(0,0,cos(t * 3),0,() => poly('#ffc88b', [0,-55, [34,-98,77,-93], 77,38, [24,39,0,77]], ink,3),1)
      break
    case 'letter':
      round(white,-96,-60,192,130,7,ink,7)
      poly('#ffc27d',[-95,65,0,-20,95,65],ink,4)
      poly(white,[-92,-57,0,28,92,-57],ink,5)
      oval(red,0,12,25,25,ink,4)
      p.star(gold,0,12,16,5,.46,t * .29)
      break
    case 'crate':
      box(brass,-75,-75,150,150,ink,7)
      for (let j = -1; j < 2; j++) line(brown,5,[j * 32,-67,j * 32,67])
      line(ink,24,[-55,-57,55,56])
      line(gold,14,[-55,-57,55,56])
      for (const k of [-1,1]) box(gold,-82,k * 64 - 13,164,26,ink,5)
      p.text('UP', 1, 0, 44, white, 94, MONO, ink, 7)
      break
    case 'house':
      box('#e3a35f',-72,-30,144,111,ink,6)
      box(brown,39,-81,28,76,ink,5)
      poly(coral,[-101,-18,0,-89,101,-18,78,-9,0,-58,-78,-9],ink,7)
      box(brown,-21,23,42,60,ink)
      oval(gold,10,55,5)
      for (const k of [-1,1]) {
        box(wave(t * 3 + k) > .25 ? gold : ink, k * 46 - 14,0,28,36,ink,4)
        line(ink,3,[k * 46 - 14,17,k * 46 + 14,17])
      }
      break
    case 'glove':
      round(red,-67,-92,128,126,45,ink,7)
      round(coral,-79,-34,52,83,27,ink,6)
      round(wine,-57,26,119,64,13,ink,7)
      round(white,-44,37,94,38,7)
      p.star(gold,1,55,18,5,.52,t * .42,ink)
      line(coral,7,[-44,-60,[-27,-80,8,-76]])
      break
    case 'sock':
      poly(white,[-74,-94,5,-94,6,11,[46,-2,78,18],[112,54,59,77],[21,99,-40,83],[-70,76,-69,43]],ink,7)
      round(red,-83,-96,95,30,6,ink,5)
      line(sky,10,[-67,-47,-1,-47])
      line(red,9,[-67,-29,-1,-29])
      poly(coral,[48,11,[103,0,111,62,57,75],31,53],ink,4)
      p.star(gold,-30,31,29,5,.46,t * .6,ink)
      break
  }
}

function food(p, name, t) {
  const { poly, line, oval, box, round, local } = p
  switch (name) {
    case 'apple':
      line(ink,10,[-4,-36,4,-89])
      poly(leaf,[3,-66,[23,-104,67,-81],[53,-49,3,-66]],ink,5)
      for (const k of [-1,1]) oval(red, k * 23,16,59,70,ink,6)
      oval(red, 0, 16, 52,58)
      line('#ffb078',9,[-56,17,[-60,-16,-37,-27]])
      shine(p,t,-53,1)
      break
    case 'toast':
      poly('#ec842e',[-68,81,-68,-14,[-137,-91,-4,-89],[127,-92,68,-14],68,81],ink,7)
      poly('#ffdb81',[-55,67,-55,-23,[-111,-76,1,-74],[109,-74,53,-23],53,67])
      local(2,3,1,.18 * sin(t * 3),() => round('#fff9b0',-33,-29,64,58,9,'#ec842e',4))
      break
    case 'pizza':
      poly(gold,[-58,-85,87,-12,-43,96],ink,7)
      line(ink,37,[-57,-79,[31,-84,88,-11]])
      line(brass,25,[-57,-79,[31,-84,88,-11]])
      for (const [x,y] of [[-23,-36],[31,-14],[-20,27]]) oval(red,x,y,16,16,brown,4)
      line(gold,9,[-11,62,-11,81 + 5 * sin(t * 5)])
      break
    case 'pickle':
      local(0,0,1,-.54,() => {
        poly(leaf,[-45,-44,[-44,-120,57,-123,43,-33],[23,10,61,73,12,94],[-43,104,-66,14,-45,-44]],ink,7)
        line('#d2ea6c',8,[-28,-32,[-23,-71,4,-74]])
        for (let i = 0; i < 7; i++) oval('#25834f',-5 + sin(i * 2) * 23, -26 + i * 17,5)
      })
      break
    case 'cake':
      for (let i = 0; i < 3; i++) {
        const w = 92 - i * 21, y = 33 - i * 44
        local(i * sin(t * 6) * 4,y,1,.023 * i * sin(t * 6),() => {
          round('#ff8c91',-w,0,w * 2,45,6,ink,5)
          box(white,-w + 3,20,w * 2 - 6,9)
          round(white,-w - 3,-9,w * 2 + 6,20,8,ink,4)
        })
      }
      oval(red,4,-83,16,16,ink)
      break
  }
}

const illustrators = {
  clock: dial, compass: dial,
  mic: technology, record: technology, tape: technology, camera: technology, phone: technology, radio: technology,
  coin: valuables, key: valuables, case: valuables, crown: valuables, die: valuables, cup: valuables, ticket: valuables,
  bird: creature, dog: creature, fish: creature, bug: creature, fangs: creature, eye: creature, ghost: creature, mask: creature,
  flame: nature, candle: nature, drop: nature, snow: nature, flower: nature, heart: nature, star: nature, bolt: nature, planet: nature,
  car: vehicle, plane: vehicle, train: vehicle, boat: vehicle, rocket: vehicle,
  bell: household, ball: household, book: household, letter: household, crate: household, house: household, glove: household, sock: household,
  cake: food, apple: food, toast: food, pizza: food, pickle: food,
}

export function prop(p, name, t, item, x, y, scale, angle = 0) {
  p.local(x, y, scale, angle, () => illustrators[name](p, name, t, item))
}
