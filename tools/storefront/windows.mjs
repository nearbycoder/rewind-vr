import { loadFonts, scene } from '../paint.mjs'
import { catalog } from '../../content/catalog.mjs'
import { drawCover } from '../../web/art/covers.js'
import { dice, mix, Pixels, rgb, smooth } from './pixels.mjs'
import { facade, heightAt, project } from './perspective.mjs'

const ink = 0x0a1028
const steel = 0x253454
const gold = 0xffbe4f
const light = 0xfff3af

// Draw the game's actual box fronts in memory. Average a small footprint
// into every poster pixel, then print the image on a warm tinted surface.
function poster(p, x, y, w, h, id) {
  const cover = scene(360, 540)
  const ctx = cover.getContext('2d')
  drawCover(ctx, catalog[id], 360, 540)
  const src = ctx.getImageData(0, 0, 360, 540).data
  p.box(x - 3, y - 3, w + 6, h + 6, ink)
  p.box(x - 2, y - 2, w + 4, h + 4, 0x673245)
  p.box(x - 1, y - 1, w + 2, h + 2, 0xffcd83)
  for (let j = 0; j < h; j++) {
    for (let i = 0; i < w; i++) {
      let r = 0, g = 0, b = 0
      for (let sy = 0; sy < 5; sy++) {
        for (let sx = 0; sx < 5; sx++) {
          const u = Math.floor(360 * (i + (sx + .5) / 5) / w)
          const v = Math.floor(540 * (j + (sy + .5) / 5) / h)
          const ix = 4 * (v * 360 + u)
          r += src[ix]
          g += src[ix+1]
          b += src[ix+2]
        }
      }
      const c = rgb(9 + r * .04, 4 + g * .038, 19 + b * .033)
      p.dot(x + i, y + j, c)
    }
  }
  for (const u of [x + 6, x + w - 9]) {
    p.box(u, 164, 1, y - 164, 0x632331)
    p.box(u - 2, y - 3, 5, 4, 0x241a30)
    p.box(u - 1, y - 2, 3, 1, 0xf3b56b)
  }
}

function glass(p) {
  const r = dice(28844)
  const skyBands = [
    [435, 13, .13], [450, 3, .22], [492, 29, .18], [535, 3, .13], [567, 20, .12],
    [597, 5, .17], [631, 8, .15], [667, 13, .07], [727, 2, .22], [797, 36, .17],
    [839, 7, .24], [883, 29, .24], [921, 8, .12],
  ]
  for (let x = 406; x < p.w; x++) {
    const top = heightAt(x, 167, facade)
    const door = x >= 612 && x < 710
    const bottom = heightAt(x, door ? 312 : 296, facade)
    for (let y = Math.round(top); y < bottom; y++) {
      const t = (y - top) / (bottom - top)
      const shade = (x < 525 || x > 770) ? .16 : door ? .015 : .05
      let c = mix(p.sample(x, y), 0x141641, shade + .22 * smooth((t - .65) / .38))
      c = mix(c, 0x8c2440, .27 * smooth(1 - t * 6))
      const angle = x + (y - 179) * .41
      for (const [a, width, opacity] of skyBands) {
        if (angle >= a && angle < a + width) c = mix(c, t < .42 ? 0xffedcf : 0x7996db, opacity)
      }
      p.dot(x, y, c)
    }
  }
  // The street and power lines in the upper glass.
  for (const [a,b,y,drift] of [[411,605,208,-19],[617,702,199,-7],[770,899,186,28]]) {
    for (const dy of [0,3,14]) {
      for (let x = a; x < b; x++) {
        const t = (x - a) / (b - a)
        const v = y + drift * t + 19 * t * (1 - t) + dy
        p.dot(x, v, 0x4b2e65, .28)
      }
    }
  }
  for (let i = 0; i < 170; i++) {
    const x = r(414, 899)
    const y = r(Math.round(heightAt(x,171,facade)),Math.round(heightAt(x,287,facade)))
    p.dot(x,y,0x320f2d,.32)
    p.dot(x+1,y+1,0xffffdc,r(32,68)/100)
    if (r.chance(.12)) p.box(x,y-5,1,5,0x7174b0,.22)
  }
}

function brick(p, u, width, side) {
  const r = dice(74638 + u)
  const palette = side
    ? [0x1c193e,0x231939,0x251c43,0x2e1b42,0x201e45]
    : [0x643040,0x6c3339,0x523046,0x73333b,0x843c3b]
  p.box(u, 159, width, 157, 0x181431)
  for (let j = 0; j < 20; j++) {
    const y = 160 + j * 8
    for (let i = -(j % 2) * 10; i <= width; i += 20) {
      const a = u + Math.max(0, i)
      const b = u + Math.min(width - 1, i + 18)
      if (b <= a) continue
      const c = mix(r.pick(palette), ink, Math.max(0, (y - 165) / 167) * .7)
      p.box(a, y, b-a+1, 7, c)
      p.span(a, b, y, side ? 0x58417b : 0xe37756, .28)
      p.span(a, b, y + 6, ink, .36)
      p.box(a, y + 1, 1, 5, 0xff8c58, side ? .13 : .2)
      p.span(r(a,b), b, y + r(1,5), ink, .13)
      p.dot(r(a,b), y + r(1,5), 0xff9961, side ? .12 : .24)
    }
  }
  p.box(u, 310, width, 7, 0x0c0f24)
  p.span(u, u + width - 1, 310, 0x493457)
  p.box(u + 1, 170, 3, 139, ink, .31)
  p.box(u + width - 2, 165, 2, 144, ink, .52)
}

function rail(p, u, top, bottom, width) {
  const h = bottom - top + 1
  p.box(u, top, width, h, ink)
  p.box(u + 2, top, width - 4, h, steel)
  p.box(u + 1, top + 1, 1, h - 2, 0x99666d)
  p.box(u + width - 2, top + 2, 1, h - 3, 0xe48b43)
  p.box(u + 2, top + 2, 1, Math.round(h * .6), 0x5982ac)
  p.box(u + 1, top + 7, 1, 19, gold)
  p.box(u + width - 2, bottom - 31, 1, 17, 0x7f5982)
}

function sill(p, u, end) {
  const width = end - u + 1
  p.box(u, 165, width, 9, ink)
  p.box(u, 167, width, 2, 0x394065)
  p.box(u, 172, width, 1, 0xb6604c)
  p.box(u, 290, width, 27, ink)
  p.box(u, 290, width, 1, gold)
  p.box(u, 292, width, 1, 0x624060)
  p.box(u, 295, width, 2, 0x36476a)
  p.box(u, 298, width, 2, 0x202447)
  p.box(u, 301, width, 8, 0x131836)
  p.box(u, 302, width, 1, 0x2c3253)
  p.box(u, 310, width, 2, 0x232748)
  p.box(u, 313, width, 1, 0x434666)
  for (let i = u; i < end; i += 47) p.box(i, 301, 2, 9, ink)
}

function doors(p) {
  const left = 380
  const right = 493
  p.box(left, 165, 115, 9, ink)
  p.box(left, 167, 115, 2, steel)
  p.box(left, 173, 115, 1, 0xb45b45)
  p.box(left, 186, 115, 8, ink)
  p.box(left, 188, 115, 2, 0x43304b)
  p.box(left, 192, 115, 1, 0xffca65)
  p.box(left, 302, 115, 15, ink)
  p.box(left, 303, 115, 1, 0x7980a6)
  p.box(left, 306, 115, 4, 0x344365)
  p.box(left, 310, 115, 1, 0x945a5e)
  p.box(left, 314, 115, 1, gold)
  p.box(left, 316, 115, 1, steel)
  rail(p, left, 166, 315, 8)
  rail(p, 433, 166, 314, 9)
  rail(p, right - 5, 166, 315, 8)
  p.box(437, 194, 1, 120, 0x090c24)
  p.box(440, 194, 1, 118, 0xffc66e)
  for (const x of [386, 444]) {
    p.box(x, 195, 42, 1, 0x934130)
    p.box(x + 1, 196, 41, 1, 0xffc956)
    p.box(x, 266, 47, 4, ink)
    p.box(x, 266, 47, 1, 0x905454)
    p.box(x, 269, 47, 1, 0xbc913b)
    p.box(x, 300, 46, 2, 0x985640)
    for (const y of [197, 253, 295]) p.box(x, y, 2, 5, 0xffdd91)
  }
  // Brushed aluminium pulls on both sides of the central mullion.
  for (const x of [426, 446]) {
    p.box(x, 250, 5, 25, 0x24122b)
    p.box(x - 1, 251, 3, 23, 0x656383)
    p.box(x, 252, 1, 20, 0xffeda0)
    p.box(x - 1, 254, 3, 1, 0xffedb8)
    p.box(x, 268, 1, 5, 0xa37377)
    p.dot(x + 1, 272, 0xffc867)
  }
  // Taped hours card and the little group of card payment decals.
  p.box(395, 229, 20, 21, 0x473040)
  p.box(396, 230, 18, 19, 0xffdb91)
  p.box(397, 231, 16, 4, 0xcf2e30)
  p.box(400, 232, 9, 1, light)
  for (const j of [237,240,243,246]) {
    p.box(399, j, 4, 1, steel)
    p.box(406, j, 6, 1, 0x6c3347)
  }
  p.box(402, 227, 5, 4, 0xe5ad6a)
  for (const [x,c] of [[393,0x32598e],[400,0xd84238],[407,0x34627f]]) {
    p.box(x, 253, 6, 5, light)
    p.box(x, 254, 6, 3, c)
    p.box(x + 1, 255, 3, 1, 0xffc856)
  }
  p.box(469, 270, 13, 14, ink)
  p.box(470, 271, 11, 12, 0xffcf57)
  p.oval(475, 276, 4, 4, 0xc63533)
  p.oval(475, 276, 3, 3, 0xffd55b)
  p.line(472, 273, 478, 279, 0xc63533)
}

function openSign(p) {
  const sign = 0x240d2d
  const cx = 558
  const cy = 218
  for (const x of [534,580]) {
    p.box(x, 185, 1, 23, 0x28192d)
    for (let y = 186; y <= 207; y += 4) p.box(x+1,y,1,2,0x582836)
  }
  for (let j = -20; j <= 20; j++) {
    const dx = Math.sqrt(1 - (j / 20) ** 2) * 38
    for (let i = -Math.floor(dx); i <= dx; i++) p.dot(cx + i, cy + j - i * .06, sign, .94)
  }
  p.glow(cx, cy, 62, 33, 0xc81246, .61)
  for (const [radius,c,a] of [[20,0x1d1888,.75],[19,0x297bff,1],[18,0x75e3ff,1],[17,0x3434c8,.86]]) {
    for (let i = 0; i < 480; i++) {
      const angle = Math.PI * i / 240
      const x = Math.cos(angle) * (radius + 17)
      p.dot(cx + x, cy + Math.sin(angle) * radius - x * .06, c, a)
    }
  }
  const letters = [
    [529,213,532,210,537,210,540,213,540,222,537,225,532,225,529,222,529,213],
    [545,225,545,210,553,210,556,212,556,216,553,218,545,218],
    [571,210,561,210,561,225,571,225], [561,217,569,217],
    [576,225,576,210,586,225,586,210],
  ]
  for (const [thick, tint, a] of [[7,0xea0029,.24],[5,0xff003a,.6],[3,0xff215c,1],[1,0xffebe1,1]]) {
    for (const shape of letters) {
      const points = shape.map((v,i) => i % 2 ? v - (shape[i - 1] - cx) * .06 : v)
      p.path(points,tint,a,thick)
    }
  }
  p.glow(cx,cy,60,29,0xff0b37,.28)
  p.glint(530, 209, 4, 0xff5194)
  p.glint(578, 232, 3, 0x54cdff)
}

export function windows(p) {
  loadFonts()
  const front = new Pixels(538, 317)
  const side = new Pixels(252, 317)
  poster(front, 75, 198, 63, 78, 0)
  poster(front, 163, 198, 56, 78, 5)
  poster(side, 50, 193, 53, 76, 1)
  project(p, front, 537, false, facade)
  project(p, side, 0, true, facade)
  glass(p)
  front.data.fill(-1)
  side.data.fill(-1)
  brick(front,0,59,false)
  brick(front,363,22,false)
  brick(front,493,45,false)
  brick(side,0,30,true)
  brick(side,163,17,true)
  sill(front,58,363)
  sill(side,30,251)
  for (const x of [57, 147, 224, 356]) rail(front,x,165,296,8)
  for (const x of [29, 116, 156, 179, 246]) rail(side,x,165,296,8)
  doors(front)
  project(p,front,537,false,facade)
  project(p,side,0,true,facade)
  openSign(p)
}

export function soffit(p) {
  // The canopy projects out in front of the glass.
  p.poly([390,177,755,143,900,177,900,194,750,166,405,192],0x241331)
  p.poly([390,179,755,149,750,164,405,190],0x49213a)
  p.poly([755,148,900,179,900,192,750,164],0x2b1d3d)
  p.line(391,181,753,152,0xb4355c)
  p.line(753,152,900,182,0x992953)
  p.line(401,189,750,163,0x200f2c,1,2)
  p.line(750,163,900,191,0x181432,1,2)
  for (let x = 393; x < 900; x += x < 700 ? 24 : 30) {
    const y = heightAt(x, 149)
    const n = x < 745 ? Math.round(14 - (x - 393) / 19) : -6
    p.line(x, y, x + n, heightAt(x+n,163,facade), 0x10122c)
  }
  for (const x of [424, 510, 612, 716, 785, 868]) {
    const y = Math.round(heightAt(x, 157))
    const width = x > 570 && x < 780 ? 11 : 8
    p.oval(x, y, width + 1, 3, 0x2a172b)
    p.oval(x, y, width - 1, 2, 0xd45625)
    p.oval(x, y, width - 2, 1, 0xffed92)
    p.span(x - width + 3, x + width - 3, y, 0xffffe9)
    p.glow(x,y,35,15,0xff9b39,.74)
    p.glow(x,y+6,26,53,0xff9420,.32)
    p.glint(x + 2,y,4,0xffef9a)
  }
  p.line(390,180,402,191,0x12132d,1,2)
}
