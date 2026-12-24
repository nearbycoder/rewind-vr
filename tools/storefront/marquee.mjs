import { dice, mix, Pixels, ramp } from './pixels.mjs'
import { corner, heightAt, project } from './perspective.mjs'

const ink = 0x080e29

// A forward leaning channel letter alphabet, drawn specifically for the sign.
// The second contour of each bowl cuts right through the face.
const glyphs = [
  [65, [0,0,21,0,32,44,45,0,65,0,43,64,20,64]],
  [21, [0,0,21,0,21,64,0,64]],
  [61, [0,0,37,0,47,2,54,7,59,14,61,23,61,41,59,50,54,57,47,62,37,64,0,64],
       [20,15,32,15,38,17,41,23,41,41,38,47,32,49,20,49]],
  [52, [0,0,52,0,52,15,20,15,20,24,47,24,47,39,20,39,20,49,52,49,52,64,0,64]],
  [64, [21,0,43,0,52,3,60,10,64,21,64,43,60,54,52,61,43,64,21,64,12,61,4,54,0,43,0,21,4,10,12,3],
       [27,15,37,15,42,18,44,24,44,40,42,46,37,49,27,49,22,46,20,40,20,24,22,18]],
]

function letters() {
  const face = new Pixels(340, 90, 0)
  let x = 9
  for (const [width, ...paths] of glyphs) {
    paths.forEach((points, i) => {
      face.poly(points.map((v, j) => j % 2 ? v + 8 : v + x), i ? 0 : 1)
    })
    x += width + 13
  }
  return face
}

function channelLetters(board) {
  const mask = letters()
  const die = dice(17031)
  // Offset the enamel cans below the face. Use the outline at rounded
  // pixel distances for the dark gasket, copper trim and raised white edge.
  for (let y = 0; y < 89; y++) {
    for (let x = 0; x < 340; x++) {
      let d = 66
      let shadow = false
      let bevel = 0
      const on = mask.sample(x, y) === 1
      for (let i = -6; i <= 6; i++) {
        for (let j = -6; j <= 6; j++) {
          if (i * i + j * j > 36) continue
          if (!on && mask.sample(x + i - 4, y + j - 8) === 1) shadow = true
          if (mask.sample(x + i, y + j) === (on ? 0 : 1) && i * i + j * j < d) {
            d = i * i + j * j
            bevel = i - j
          }
        }
      }
      const top = (y - 8) / 64
      let c = null
      if (shadow) c = 0x0b123b
      if (d <= 32 && !on) c = 0x36133a
      if (d <= 18 && !on) c = bevel < 0 ? 0xf16518 : 0xaf2723
      if (d <= 10 && !on) c = bevel < 0 ? 0xffb022 : 0xe34a12
      if (d <= 4 && !on) c = bevel < 0 ? 0xffffae : 0xff9108
      if (on) {
        c = ramp([0xfffca7,0xffdf40,0xffce20,0xffad14,0xff7e15], top)
        if (d < 7) c = mix(c, bevel > 0 ? 0xffffd3 : 0xffea56, .84)
        if (d <= 1) c = 0xffffb8
      }
      const v = Math.round(54 + y * .91)
      const u = Math.round(203 + x * 1.09 + (70 - y) * .17)
      if (c !== null) board.span(u, u + 1, v, c)
      else if (d <= 36) board.dot(u, v, 0xe96e45, .2)
      if (on && d > 8 && die.chance(.02)) board.dot(u, v, 0xffffba, .32)
    }
  }
}

function rewind(board) {
  // Two folded chevrons picked out in the same warm enamel as the letters.
  for (const x of [53, 117]) {
    const points = [x,92,x + 65,63,x + 54,122]
    board.poly(points.map((v, i) => v + (i % 2 ? 6 : 4)), 0x101742)
    board.poly(points, 0xb54324)
    board.poly([x - 2,90,x + 64,62,x + 54,118], 0xff9c1d)
    board.poly([x,89,x + 62,63,x + 58,88], 0xffdf39)
    board.path([x,89,x + 63,62,x + 53,117], 0xffffae, 1, 2)
    board.line(x, 90, x + 52, 117, 0xffca2d, 1, 2)
    board.glow(x + 44, 90, 68, 52, 0xff781c, .36)
  }
}

function tape(board) {
  // A second face on the projecting corner carries a two-reel pictogram.
  const frame = [51,67,57,61,170,61,176,67,176,118,170,124,57,124,51,118,51,67]
  board.poly(frame, 0x0e1a54)
  board.path(frame, 0x391846, 1, 11)
  board.path(frame, 0xf0752e, 1, 7)
  board.path(frame, 0xffde63, 1, 4)
  board.path([63,124,69,109,158,109,164,124], 0xffc248, 1, 4)
  board.box(74, 75, 79, 23, 0x111c56)
  board.box(91, 75, 45, 23, 0xffbc30)
  board.box(94, 79, 39, 5, 0xffec86)
  board.box(94, 89, 39, 2, 0xc4443a)
  for (const x of [77, 150]) {
    board.oval(x, 86, 12, 12, 0xffc83e)
    board.oval(x, 86, 6, 6, 0x202064)
    board.oval(x, 86, 2, 2, 0xffe969)
  }
  board.glow(113, 92, 119, 52, 0xff6235, .29)
}

function cladding(board, side) {
  const r = dice(side ? 9460 : 2756)
  const w = board.w
  board.wash(0, 37, w, 150, side
    ? [0x151c4c,0x132561,0x213689,0x192c76,0x121c47]
    : [0x1a2354,0x2149a6,0x3366cf,0x244fb4,0x15245a])
  for (let i = 0; i < w; i += 49) {
    board.box(i, 46, 1, 89, 0x10143d, .58)
    board.box(i + 1, 46, 1, 89, 0x8cdcff, .32)
    for (let j = 0; j < 8; j++) board.box(i + r(0, 47), 48, r(1, 3), r(8, 83), 0x0f103a, r(3, 12) / 100)
  }
  for (let i = 0; i < 360; i++) board.box(r(0, w), r(46, 142), r(1, 2), r(1, 4), 0x76badc, .09)
  for (const y of [60, 75, 90, 105, 120]) {
    board.span(0, w, y, 0x091043, .61)
    board.span(0, w, y + 1, 0x7bcfff, .26)
  }
  // Cap flashing and the thin turquoise neon along the top edge.
  board.box(0, 37, w, 8, ink)
  board.span(0, w, 38, side ? 0x3f5484 : 0x7863ae)
  board.span(0, w, 41, 0x3f55a1)
  board.box(0, 44, w, 5, 0x1064c2)
  board.box(0, 45, w, 2, side ? 0x42b8ee : 0x45dafa)
  board.span(0, w, 45, side ? 0x9be6ff : 0xaaeeff)
  board.span(0, w, 49, 0x5e9ab6)
  board.span(0, w, 50, ink)
  board.span(0, w, 51, 0x528adb)
  // Double cranberry tube on the lip, with cobalt steel between the tubes.
  board.box(0, 132, w, 19, ink)
  board.box(0, 132, w, 5, 0xad1c5a)
  board.box(0, 133, w, 3, 0xff265f)
  board.span(0, w, 134, 0xffc4be)
  board.box(0, 137, w, 3, 0x711552)
  board.box(0, 141, w, 4, 0x303a83)
  board.span(0, w, 141, 0x6681de)
  board.box(0, 144, w, 4, 0x9f1345)
  board.box(0, 144, w, 2, 0xff386e)
  board.span(0, w, 145, 0xffb2bd)
  board.span(0, w, 149, 0x761847)
  for (let i = 0; i < w; i += 34) {
    board.glow(i, 46, 62, 20, 0x398aff, .47)
    board.glow(i, 137, 78, 25, 0xe91b54, .56)
  }
  for (let i = 66; i < w; i += 117) {
    board.box(i, 38, 2, 5, ink)
    board.box(i, 132, 2, 8, 0x3a1748, .52)
    board.box(i + 1, 144, 1, 4, 0x440d3a, .67)
  }
}

function roof(p) {
  // Most machinery is hidden by the parapet.
  p.poly([437,121,437,97,505,80,530,85,530,113], 0x181b43)
  p.poly([434,97,503,79,533,84,533,89,503,84,434,101], 0x101332)
  for (let j = 0; j < 4; j++) p.line(442, 102 + j * 3, 488, 90 + j * 3, 0x37306b)
  p.box(465, 86, 7, 7, 0x161b43)
  p.box(536, 73, 18, 12, 0x151636)
  p.box(534, 72, 22, 3, 0x0f102d)
  p.box(601, 50, 4, 26, 0x131433)
  p.box(598, 49, 10, 3, 0x101331)
  for (const [x, h] of [[624, 57], [673, 40]]) {
    p.poly([x,h,x + 37,h - 8,x + 74,h + 5,x + 74,h + 28,x,h + 28], 0x191b43)
    p.poly([x + 37,h - 8,x + 74,h + 5,x + 74,h + 28,x + 37,h + 28], 0x0f1334)
    p.line(x, h, x + 37, h - 8, 0x9b6aad)
    for (let y = 3; y < 17; y += 3) p.line(x + 4, h + y, x + 34, h - 6 + y, 0x2c3369)
  }
  // Bent TV aerial and its feed emerging above the service stair.
  p.box(566, 37, 2, 48, 0x151634)
  p.path([544,51,566,42,583,38], 0x171437)
  for (const [x,y] of [[546,49],[554,46],[564,42],[573,40],[581,38]]) {
    p.line(x - 3, y - 3, x + 5, y + 5, 0x161635)
  }
  p.path([551,48,553,57,562,62,567,66,568,76], 0x191637)
}

export function marquee(p) {
  roof(p)
  const front = new Pixels(591, 155)
  const side = new Pixels(275, 155)
  cladding(front, false)
  cladding(side, true)
  channelLetters(front)
  rewind(front)
  tape(side)
  for (const x of [2, 37, 583]) {
    front.box(x, 52, 2, 79, 0x15245c, .62)
    front.box(x + 2, 52, 1, 79, 0x769bff, .36)
  }
  front.box(0, 39, 4, 113, 0x121445)
  side.box(0, 37, 4, 113, 0x090e31, .53)
  side.box(3, 42, 2, 89, 0x588aee, .46)
  project(p, front, 590, false)
  project(p, side, 0, true)
  const r = dice(78334)
  // One-pixel droplets along the parapet and hanging from the gutter.
  for (let i = 0; i < 222; i++) {
    const x = r(391, 899)
    const v = r.pick([38, 39, 148, 150])
    p.dot(x, heightAt(x, v), v < 42 ? 0x9ba8ef : 0xff92ab, r(35, 77) / 100)
  }
  for (let x = 400; x < 900; x += 17) {
    p.glow(x, heightAt(x, 45), 39, 12, 0x2985ff, .24)
    p.glow(x, heightAt(x, 141), 37, 19, 0xff145a, .28)
  }
  for (let x = 503; x < 730; x += 26) p.glow(x, heightAt(x, 90), 65, 57, 0xff7e13, .19)
  for (const x of [452, 527, 667, corner, 859]) {
    const y = heightAt(x, x === 527 || x === 859 ? 144 : 45)
    if (x === 527 || x === 859) p.glint(x, y, 5, 0xff5a9e)
    else p.glint(x, y, 4, 0x78deff)
  }
}
