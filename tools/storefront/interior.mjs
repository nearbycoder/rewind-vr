import { dice, lerp, mix, Pixels } from './pixels.mjs'
import { heightAt, facade } from './perspective.mjs'

const brown = 0x4a2231
const dark = 0x26172b
const cream = 0xfff5b8

function ceiling(p) {
  // The two banks of lights compress towards the back corner of the room.
  p.wash(404, 151, 899, 242, [0x9d4333, 0xe36e29, 0xffb541, 0xffe185, 0xffb642])
  const grid = 0xaa4538
  for (let y = 145; y < 204; y += 13) {
    p.line(400, y + 18, 899, y - 8, grid, .46)
    p.line(400, y + 19, 899, y - 7, cream, .39)
  }
  for (let x = 336; x < 919; x += 56) {
    p.line(x, 150, x + (1146 - x) * .7, 210, grid, .38)
  }
  for (const [x, y, w, h] of [
    [426,186,66,4], [510,183,67,4], [597,177,73,5], [692,172,73,5], [795,172,65,5],
    [501,196,56,3], [579,193,46,3], [650,191,47,3], [715,188,51,3], [786,184,55,3], [859,181,50,3],
    [573,201,30,2], [622,200,32,2], [670,198,31,2], [719,196,32,2], [767,194,32,2], [812,191,37,2], [861,189,37,2],
  ]) {
    const b = y - Math.round(w * .058)
    p.poly([x,y-2,x+w,b-2,x+w+9,b+h+1,x+9,y+h+1], 0xdb7227)
    p.poly([x,y,x+w,b,x+w+9,b+h,x+9,y+h], 0xffffcf)
    p.line(x+4,y+1,x+w+2,b+1,0xfffee4)
    p.glow(x + w / 2, y, w * .96, h * 3.7, 0xffbb36, .29)
  }
}

function floor(p) {
  p.wash(404, 254, 899, 320, [0xff9f28, 0xffda65, 0xffefa0, 0xffae42])
  for (const y of [259,264,270,278,289,304,320]) {
    p.line(401, y - 4, 899, y + 7, 0x934631, .38)
    p.line(401, y - 3, 899, y + 8, 0xfffeed, .42)
  }
  for (let x = 234; x < 890; x += 44) {
    p.line(x, 320, x + (1146 - x) * .77, 255, 0xab4c2d, .33)
  }
  // Long faces of light between displays, tapering into the aisle.
  p.poly([637,262,647,263,627,316,597,318], 0xffeda6, .62)
  p.poly([678,261,688,261,713,316,676,317], 0xffeda6, .84)
  p.poly([700,265,708,265,735,311,721,313], 0xffddb1, .76)
}

const boxes = [
  0xb3273b,0x342337,0xf8952b,0x24476a,0xf3bc51,0x632942,0x4c2660,
  0x9e2528,0xd66326,0x5e2631,0x473657,0x1f5563,0x33243d,0xe5bb83,
]

// A line of tapes, placed either spine-out or with the art facing the glass.
function row(p, x0, x1, y0, y1, h, r, display, haze) {
  const slope = x => Math.round(lerp(y0, y1, (x - x0) / (x1 - x0)))
  const color = c => mix(c, 0xffb33c, haze)
  for (let x = x0; x < x1;) {
    const w = display ? r(Math.floor(h * .45), Math.floor(h * .7)) : r(1, Math.max(2, h / 3))
    const y = slope(x)
    const spine = color(r.pick(boxes))
    const face = color(r.pick(boxes))
    const height = h - r(0, Math.floor(h * .17))
    const top = y - height
    p.box(x, top, w, height, spine)
    if (w >= 4) {
      p.box(x + 1, top + 1, w - 1, height - 1, face)
      p.box(x + 1, top + 1, w - 2, r(1,2), color(r.pick([0xffdf87,0x341938,0xffb03b])))
      p.box(x + r(1, w - 2), top + 3, r(1, 2), r(2, height / 3), color(r.pick(boxes)))
      p.box(x + 1, y - 3, w - 1, 1, color(r.pick([cream,0xff7939,0x6dc5bb])))
      p.dot(x + w - 1, y - 2, color(0xffd744))
    } else {
      if (r.chance(.8)) p.span(x, x + w - 1, top + 1, color(0xffeda0), .72)
      if (r.chance(.8)) p.dot(x, y - 2, color(r.pick([0x992a4b,cream])))
    }
    if (r.chance(.57)) p.dot(x, top, color(0xffc079))
    x += w + r.pick([0, 1, 1, 1, 2])
  }
  p.line(x0, y0, x1, y1, color(0x2b1728), 1, 2)
  p.line(x0, y0 - 1, x1, y1 - 1, color(0xf39c43))
  for (let x = x0 + 2; x < x1; x += r(9, 19)) {
    p.span(x, x + r(1, 4), slope(x), color(r.pick([0xfcbb52,0xd44628,0xffee8a])))
  }
}

function backWall(p) {
  const r = dice(2784)
  for (const [a, b, y, end] of [[404,666,191,207],[666,899,207,199]]) {
    const line = x => Math.round(lerp(y, end, (x - a) / (b - a)))
    const wall = (t, h, c) => p.poly([a,y+t,b,end+t,b,end+t+h,a,y+t+h], c)
    wall(0, 58, 0xe5762c)
    wall(1, 13, 0xffc963)
    wall(12, 1, 0xffec88)
    wall(14, 3, 0xb03b2c)
    wall(17, 2, 0xffab34)
    wall(19, 40, 0x934021)
    for (let x = a + 1; x < b - 12; x += 30) {
      const y0 = line(x)
      const y1 = line(x + 29)
      if (r.chance(.76)) {
        p.box(x + 3, y0 + 4, 22, 5, r.pick([0xd84623,0xee8031,0xe16c25]))
        p.box(x + 6, y0 + 6, 11, 1, cream, .76)
        p.box(x + 19, y0 + 6, 3, 1, cream, .76)
      }
      for (let k = 0; k < 5; k++) {
        row(p, x, x + 27, y0 + 25 + k * 7, y1 + 25 + k * 7, 6, r, false, .35)
      }
      p.box(x + 28, y0 + 16, 2, 39, 0xffb431)
    }
  }
  // A few bright slabs of ceiling lighting sit just in front of the wall.
  for (const [x, y, width] of [[437,198,39],[491,201,40],[560,204,31],[615,207,29],[687,206,33],[742,204,32],[803,202,34],[865,200,35]]) {
    p.box(x, y, width, 2, 0xffefa7)
    p.glow(x + width / 2, y, width * .8, 10, 0xffdf5e, .45)
  }
  p.glow(661, 217, 170, 88, 0xff8a22, .42)
}

// Display shelves that approach the viewer from the back of the store.
function island(p, x, y, width, depth, height, r) {
  const dx = x + depth
  const endTop = y + 2
  const bottom = y + height
  const farBottom = bottom - 16
  p.poly([x,y,x+width,y-1,dx+width,endTop,dx+width,farBottom,x+width,bottom,x,bottom], dark)
  p.poly([x+width,y-1,dx+width,endTop,dx+width,farBottom,x+width,bottom], brown)
  for (let k = 0; k < 4; k++) {
    const t = (k + 1) * .22
    const a = lerp(y, bottom, t)
    const b = lerp(endTop, farBottom, t)
    row(p, x + width, dx + width, a, b, Math.floor(height * .14), r, false, .17)
  }
  p.box(x, y, width, height, 0x51212b)
  p.box(x + 2, y + 3, width - 5, height - 7, 0x32182b)
  for (let k = 1; k <= 4; k++) {
    const a = Math.round(y + (height - 4) * .245 * k)
    row(p, x + 1, x + width - 3, a, a + 1, Math.floor(height * .17), r, true, .08)
  }
  p.box(x, y, 2, height, 0xe4742c)
  p.box(x + width - 2, y - 1, 2, height, 0xc54d20)
  p.box(x - 1, y - 3, width + 2, 4, 0xc14325)
  p.box(x - 1, y - 3, width + 2, 1, 0xffdf6e)
  p.line(x + width, y - 3, dx + width, endTop - 1, cream)
  p.line(x + width, y - 1, dx + width, endTop + 1, 0xe2742b)
  p.box(x + 2, y - 2, width * .6, 1, 0xffb933)
  p.box(x + 1, bottom - 3, width, 3, 0x39192e)
  p.line(x, bottom + 1, x + width, bottom + 2, 0x99302b, .65, 2)
}

function checkout(p) {
  // Night clerk with a ponytail, bent over the keyboard.
  p.poly([670,246,671,237,676,234,676,230,681,227,684,235,688,238,690,249,679,251], 0x382039)
  p.poly([678,225,682,222,686,226,687,229,689,230,687,231,686,234,683,234,682,236,678,234], 0xdc6530)
  p.poly([677,234,674,230,675,224,678,221,684,222,687,226,684,225,682,229,680,229,680,234], dark)
  p.poly([675,224,672,224,670,227,669,236,672,234,673,229,677,227], brown)
  p.path([673,224,677,222,684,222,687,224], 0xff9d3c)
  p.path([681,235,681,239,684,241,685,246,676,246,673,241], 0x295878, 1, 2)
  p.box(683, 239, 2, 1, 0xffde7a)
  p.path([686,237,687,241,690,244,697,245], 0xf59548, 1, 2)
  // Beige CRT, monitor stand, register, little stack of returns.
  p.box(691, 233, 14, 10, 0x5b2d31)
  p.box(691, 233, 13, 7, 0xffbd61)
  p.box(690, 232, 3, 11, 0xffdc79)
  p.box(692, 233, 1, 9, 0xc3552a)
  p.box(695, 236, 7, 4, 0xc75c2c)
  p.box(696, 243, 6, 3, brown)
  p.box(693, 245, 11, 2, 0xffd772)
  p.box(670, 245, 10, 2, dark)
  p.box(669, 243, 10, 2, 0xf19926)
  p.box(671, 241, 9, 2, dark)
  p.box(663, 247, 66, 22, 0x7d2924)
  p.box(661, 246, 68, 3, dark)
  p.box(661, 246, 68, 1, cream)
  p.box(664, 250, 60, 13, 0xb13b24)
  p.box(681, 252, 12, 10, 0xffc13f)
  p.box(683, 254, 7, 2, 0xce3929)
  p.box(684, 257, 7, 3, 0x794441)
  p.box(663, 267, 64, 3, 0x542131)
  p.box(666, 270, 63, 2, 0xbd5127)
}

function frontShelves(p) {
  const r = dice(4094)
  island(p, 439, 230, 32, 48, 48, r)
  island(p, 552, 225, 24, 46, 46, r)
  island(p, 585, 226, 31, 30, 55, r)
  island(p, 703, 223, 30, 30, 61, r)
  island(p, 779, 224, 32, 35, 55, r)
  island(p, 853, 226, 25, 41, 44, r)
  // Low display of face-out rentals under the neon window sign.
  for (const [x0, x1] of [[422,502],[506,588],[825,888]]) {
    const y0 = 241
    const y1 = 242
    p.poly([x0,y0,x1,y1,x1,291,x0,285], 0x291728)
    for (let i = 0; i < 3; i++) {
      const y = 255 + i * 14
      row(p, x0 + 2, x1 - 2, y, y + i + 1, 12, r, true, .06)
      p.line(x0, y, x1, y + i + 1, 0x542332)
      p.line(x0, y + 1, x1, y + i + 2, 0x171630)
    }
    p.line(x0, y0, x1, y1, 0xffc363, 1, 2)
    p.line(x0, y0 + 1, x1, y1 + 1, 0x67252a)
    for (let x = x0; x <= x1; x += 40) p.box(x, y0, 2, 47, 0x7b2925)
  }
}

export function interior(p) {
  // Preserve the sky above the awning for the stippled eaves to overdraw.
  const room = new Pixels(p.w, 322, 0xd16a29)
  ceiling(room)
  floor(room)
  backWall(room)
  checkout(room)
  frontShelves(room)
  for (const [x,y,w,h,t] of [[473,205,136,62,.45],[568,192,87,53,.43],[650,206,89,55,.42],[641,283,54,54,.5],[804,195,95,49,.48]]) {
    room.glow(x, y, w, h, 0xffaa2d, t)
  }
  for (let x = 405; x < p.w; x++) {
    const start = Math.round(heightAt(x, 160, facade))
    const end = Math.round(heightAt(x, 315, facade))
    for (let y = start; y <= end; y++) p.dot(x, y, room.sample(x, y))
  }
}
