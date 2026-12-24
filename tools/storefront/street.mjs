import { add, clamp, dice, lerp, mix, noise, ramp, smooth } from './pixels.mjs'

const night = 0x090e2b
const cables = 0x111433

// Broad, scalloped cloud banks. Paint separate troughs underneath them so
// only the thinner parts of the cloud catch the very last light at dusk.
function cloud(p, x, y, radius, height, shade, tint, seed) {
  const r = dice(seed)
  const cells = []
  for (let i = 0; i < radius / 4; i++) {
    const offset = r(-radius, radius)
    const scale = Math.sqrt(1 - (offset / radius) ** 2)
    const w = r(12, 43) * scale + 7
    const h = r(4, height) * scale
    cells.push([x + offset, y + r(-5, 2), w, h])
  }
  for (const [cx, cy, w, h] of cells) p.oval(cx, cy + 2, w, h * .55, tint, .68)
  for (const [cx, cy, w, h] of cells) p.oval(cx, cy - h * .25, w, h * .75, shade)
  for (let i = 0; i < radius * .6; i++) {
    const [cx, cy, w, h] = r.pick(cells)
    const pos = cx + r(-w * .7, w * .7)
    const v = cy + h * .42 + r(-1, 5)
    const c = r.pick([shade, shade, tint])
    p.span(pos, pos + r(3, 23), v, c, r(30, 80) / 100)
  }
}

function sky(p) {
  // A break in the rain above the distant shops. The thin edge of the
  // storm is at the right of the painting. Its shadow falls over the left.
  const evening = [0x182669, 0x3847aa, 0x725cca, 0xdc79b7, 0xffb18d]
  const storm = [0x111c4b, 0x253875, 0x483c8c, 0x855396, 0xb6658c]
  for (let y = 0; y < 278; y++) {
    for (let x = 0; x < p.w; x++) {
      const t = (y + Math.sin((x - 280) / 160) * 10) / 220
      const c = mix(ramp(storm, t), ramp(evening, t), smooth((x - 120) / 330))
      p.dot(x, y, add(c, 0x090e20, ((noise(x, y) - .4) * .23)))
    }
  }
  p.glow(416, 172, 142, 124, 0xff7662, .36)
  p.glow(809, 80, 382, 104, 0xbd84e6, .36)
  cloud(p, 281, 161, 75, 13, 0x935194, 0xeb77ae, 140)
  cloud(p, 523, 143, 120, 18, 0x9654af, 0xfd91be, 159)
  cloud(p, 904, 104, 84, 19, 0x8056bf, 0xf28ed2, 187)
  cloud(p, 817, 67, 113, 24, 0x664fba, 0xcc74bc, 148)
  cloud(p, 225, 120, 204, 42, 0x574898, 0xc571bb, 195)
  cloud(p, 565, 81, 114, 24, 0x5244a7, 0xa976d6, 86)
  cloud(p, 868, 36, 144, 26, 0x393989, 0x925acd, 444)
  cloud(p, 255, 74, 201, 49, 0x33367d, 0x8c5bba, 156)
  cloud(p, 479, 16, 158, 43, 0x27377d, 0x5857bc, 477)
  cloud(p, 95, 31, 201, 37, 0x182863, 0x5c5fba, 333)
  cloud(p, 954, -2, 136, 46, 0x242f72, 0x6457c2, 255)
  const r = dice(1066)
  for (let i = 0; i < 78; i++) {
    const x = r(220, 888)
    const y = r(3, 176)
    const c = y > 125 ? 0xffbccb : 0xc397e0
    p.span(x, x + r(3, 37), y, c, r(7, 36) / 100)
  }
}

// Layer small clusters of leaves rather than tracing a smooth silhouette.
// The light source always hits one side of the crown.
export function leaves(p, x, y, radius, height, palette, seed, fromLeft = false) {
  const r = dice(seed)
  const base = palette[0]
  const side = fromLeft ? -1 : 1
  p.oval(x, y, radius * .83, height * .7, base)
  const tufts = []
  for (let i = 0; i < radius * 1.7; i++) {
    const a = r(-314, 314) / 100
    const d = Math.sqrt(r(9, 100) / 100)
    const cx = x + Math.sin(a) * radius * d
    const cy = y - Math.cos(a) * height * d
    const size = Math.max(2, r(9, 22) * Math.sqrt(radius / 78))
    tufts.push([cx, cy, size])
    p.oval(cx, cy, size * .68, size * .55, base)
  }
  for (const [cx, cy, size] of tufts) {
    const t = ((cx - x) / radius * side + (y - cy) / height + 2) / 4
    const c = r.chance(t) ? palette[1] : base
    for (let i = 0; i < 13; i++) {
      const u = cx + r(-size * .6, size * .6)
      const v = cy + r(-size * .5, size * .5)
      p.oval(u, v, Math.max(1, r(1, size * .28)), Math.max(1, r(1, size * .22)), c)
      if (r.chance(Math.max(0, t - .23) * .82)) {
        p.span(u, u + side * r(1, 3) + 2, v - 2, palette[2], .78)
        p.dot(u + side * 2, v - 3, palette[2])
        if (r.chance(.23)) p.dot(u + side, v - 2, palette[3])
      }
    }
  }
}

function fir(p, x, bottom, h, c, r) {
  const w = Math.ceil(h / 7)
  p.box(x, bottom - h, 1, h, c)
  for (let j = 0; j < h - 5; j++) {
    const z = j / h
    const b = z * w * (.75 + .25 * Math.sin(j / 2)) + .7
    const y = bottom - h + j
    p.span(x - r(0, b), x + r(0, b), y, c)
    if (r.chance(.6)) {
      const dir = r.pick([-1, 1])
      p.line(x, y, x + dir * b, y + r(0, 3), c)
    }
  }
}

function distantTrees(p) {
  const r = dice(25827)
  for (let x = 0; x <= 430; x += r(4, 9)) {
    const height = 46 + Math.sin(x / 23) * 9 + Math.sin(x / 74) * 13 + r(-6, 15)
    fir(p, x, 240, height, 0x624388, r)
  }
  for (let x = -20; x < 424; x += r(14, 41)) {
    const h = 205 + Math.sin(x / 18) * 5 + r(-4, 4)
    const c = r.pick([0x392e6c, 0x443170, 0x412b68])
    p.box(x, h, 48, 62, c)
    p.box(x + 5, h - r(2, 6), r(6, 15), 12, c)
    for (let k = 0; k < 10; k++) p.box(x + 1 + k * 4, h + 4, 2, 2, r.pick([0xe98695, 0x624579, 0xffc99e]), .57)
  }
  for (let x = 0; x < 414; x += r(9, 20)) {
    const h = x < 298 ? r(26, 70) : r(9, 27)
    fir(p, x, 234, h, r.pick([0x302963, 0x342661, 0x2a2757]), r)
  }
  for (let x = 796; x < 926; x += r(10, 21)) {
    fir(p, x, 167, r(51, 105), r.pick([0x403383, 0x382f74]), r)
  }
  const purple = [0x211d50, 0x2f235f, 0x492c70, 0x65519c]
  leaves(p, 333, 215, 30, 24, purple, 929)
  leaves(p, 391, 206, 19, 29, purple, 940, true)
  leaves(p, 277, 201, 45, 38, purple, 356)
}

function stripMall(p) {
  const r = dice(91248)
  const roofs = [
    [0, 119, 196, 0x38355e, 0xee7890],
    [116, 204, 206, 0x2d265d, 0x87bdff],
    [204, 285, 214, 0x372a58, 0xfe95b2],
    [282, 347, 222, 0x443063, 0xef477c],
    [347, 405, 224, 0x48366c, 0x86bdff],
  ]
  for (const [x0, x1, y, c, neon] of roofs) {
    const w = x1 - x0
    p.box(x0, y - 3, w, 270 - y, 0x191b43)
    p.box(x0 - 2, y, w + 3, 10, c)
    p.box(x0 - 2, y + 3, w + 2, 1, neon)
    p.box(x0 - 2, y + 5, w + 3, 1, neon, .55)
    p.box(x0 + 7, y - 6, 12, 5, 0x241f4d)
    p.glow((x0 + x1) / 2, y + 5, w, 10, neon, .2)
    for (let x = x0 + 3; x < x1 - 8; x += r(9, 12)) {
      const glass = r.pick([0xf8a269, 0xb1578d, 0xed8c9c, 0x7183e8, 0x4a438c, 0x453065])
      p.wash(x, y + 13, x + 7, 253, [glass, mix(glass, 0x1e1b43, .77)])
      p.box(x, y + 14, 5, 1, 0xffdda7, .68)
      p.box(x + 1, y + 17, 3, 4, c, .75)
      p.box(x, 248, 4, 4, 0x2d2753, .8)
      p.span(x, x + 7, y + 16, c)
    }
    p.span(x0, x1, 254, c)
  }
  // Parked cars and a pair of headlights on the far side of the road.
  for (const x of [37, 95, 128, 199, 223, 281, 315, 357, 380]) {
    const y = r(249, 256)
    const c = r.pick([0x171438, 0x191535, 0x2c2052, 0x27204c])
    p.box(x - 6, y - 3, 15, 5, c)
    p.poly([x - 5,y - 2,x - 2,y - 7,x + 4,y - 7,x + 7,y - 2], c)
    p.span(x - 2, x + 3, y - 7, 0x7e639e)
    p.span(x - 5, x - 4, y - 2, 0xe84277)
    p.span(x + 6, x + 8, y - 2, 0xff8b66)
    p.span(x - 8, x + 11, y + 2, 0x0c102c)
  }
  for (const x of [337, 343]) {
    p.glow(x, 254, 15, 9, 0xff5f65, .69)
    p.span(x, x + 1, 254, 0xffedb4)
  }
  for (const x of [118, 244, 307, 355]) {
    const y = x > 330 ? 211 : 183
    p.box(x, y, 2, 256 - y, 0x171938)
    p.line(x - 5, y + 1, x + 6, y + 1, 0x161433)
    for (const n of [-6, 6]) {
      p.box(x + n - 2, y, 5, 2, 0x181734)
      p.box(x + n - 1, y + 2, 3, 1, 0xffedc1)
      p.glow(x + n, y + 2, 15, 13, 0xffb367, .67)
    }
  }
}

export function wire(p, x0, y0, x1, y1, slump, color, w = 1) {
  let prev = y0
  for (let x = x0; x <= x1; x++) {
    const t = (x - x0) / (x1 - x0)
    const y = lerp(y0, y1, t) + slump * t * (1 - t) * 4
    p.line(x - 1, prev, x, y, color, 1, w)
    prev = y
  }
}

function utilityPole(p, x, top, height, scale, c) {
  const r = dice(4245)
  const k = scale
  const v = (a, b) => [x + a * k, top + b * k]
  const path = points => p.path(points.flatMap(([a, b]) => v(a, b)), c)
  p.poly([...v(-3, 0), ...v(3, 0), x + 6 * k, top + height, x - 4 * k, top + height], c)
  p.line(...v(3, 2), x + 6 * k, top + height - 6, 0x7b517d, .65)
  for (const y of [12, 29]) {
    p.box(...v(-26, y), 55 * k, Math.max(2, 3 * k), c)
    path([[-18, y + 2],[0, y + 18],[18, y + 2]])
    for (const a of [-22, -10, 13, 24]) {
      p.box(...v(a - 1, y - 6), 3 * k, 7 * k, c)
      p.box(...v(a - 2, y - 4), 5 * k, 2 * k, c)
      p.dot(...v(a + 2, y - 6), 0x874977)
    }
  }
  // Can transformer, brackets, porcelain bushings and the service loop.
  p.box(...v(3, 46), 14 * k, 24 * k, c)
  p.box(...v(2, 46), 16 * k, 2 * k, c)
  p.box(...v(15, 49), Math.max(1, k * 2), 18 * k, 0x393067)
  p.box(...v(-11, 60), 8 * k, 18 * k, c)
  path([[8, 48],[8, 39],[12, 36],[18, 40],[18, 44]])
  path([[-21, 28],[-16, 43],[2, 47],[11, 44],[13, 31]])
  path([[-9, 31],[-14, 52],[-12, 71],[-3, 86],[1, 85]])
  for (let i = 0; i < 3; i++) {
    const a = 71 + i * 4
    path([[-12, a],[-16, a + 3],[-16, a + 9],[-12, a + 11],[1, a + 10]])
  }
  for (let y = 88; y < height / k; y += r(9, 24)) {
    p.box(...v(-5, y), 10 * k, 2, c)
    p.span(x + 2, x + 5 * k, top + y * k, 0x67406e, .74)
  }
}

function neighborhood(p) {
  const far = 0x302559
  utilityPole(p, 270, 133, 127, .47, far)
  utilityPole(p, 197, 171, 93, .28, far)
  for (const z of [-10, 0, 12]) {
    wire(p, 197 + z * .65, 173, 270 + z, 137, 8, far)
    wire(p, 270 + z, 137, 348 + z * 1.96, 55, 12, far)
  }
  for (const z of [0, 13]) wire(p, 268, 159 + z, 347, 107 + z, 15, far)
  wire(p, 616, -33, 988, 56, 30, cables)
  wire(p, 638, -38, 987, 55, 28, cables)
  wire(p, 779, -32, 944, 79, 14, cables)
  wire(p, 798, -32, 963, 84, 14, cables)
  for (const [u, v, bend] of [[-22, -6, 43],[-10,-3,41],[13, 3,44],[24,6,46]]) {
    wire(p, -102, -66 + v, 348 + u, 55 + v, 46, cables)
    wire(p, 348 + u, 55 + v, 625, -89 + v, bend, cables)
  }
  wire(p, -60, -21, 336, 116, 59, cables, 2)
  wire(p, -70, -11, 333, 123, 64, cables)
  wire(p, -70, -21, 333, 119, 62, cables)
  wire(p, 339, 120, 732, -43, 46, cables, 2)
  wire(p, 346, 118, 734, -51, 52, cables)
  wire(p, 349, 126, 740, -45, 55, cables)
  utilityPole(p, 348, 49, 212, 1, 0x10132f)
  const r = dice(90983)
  for (let i = 0; i < 22; i++) {
    const x = r(352, 512)
    const t = (x - 339) / 393
    const y = lerp(120, -43, t) + 184 * t * (1 - t)
    p.dot(x, y + 1.5, 0xd283c9, .44)
  }
}

function nearTrees(p) {
  const ivy = [0x0b1130, 0x12193d, 0x232858, 0x3d3a73]
  const plum = [0x111536, 0x191d49, 0x2b285d, 0x584080]
  p.path([910,174,893,90,863,66], 0x101536, 1, 7)
  p.path([891,105,871,86,840,77], 0x101536, 1, 4)
  leaves(p, 890, 80, 55, 26, plum, 666, true)
  leaves(p, 897, 46, 28, 22, ivy, 350, true)
  leaves(p, 879, 71, 31, 21, ivy, 440, true)
  leaves(p, 866, 88, 27, 12, ivy, 335, true)
  leaves(p, 826, 92, 23, 13, plum, 831, true)
  // Maples in the foreground frame the darker, empty side of the painting.
  p.poly([68,282,71,205,52,125,73,154,86,177,103,139,139,85,117,135,95,189,89,239,98,280], 0x060b24)
  p.path([53,159,74,212,155,126,172,118], 0x070b23, 1, 8)
  p.path([76,216,136,176,187,164,229,148], 0x070b23, 1, 4)
  p.path([81,238,49,195,-9,177], 0x070b23, 1, 6)
  p.path([84,188,88,134,45,79], 0x070b23, 1, 5)
  for (const [x, y, w, h] of [[5,135,91,61],[171,117,83,49],[211,74,67,30],[42,65,138,86],[126,35,124,69],[222,6,101,38]]) {
    leaves(p, x, y, w, h, ivy, x + 1)
  }
  const ink = [0x070b22, 0x0a102b, 0x151c40, 0x202858]
  for (const [x, y, w, h] of [[93,131,91,35],[81,44,109,81],[181,4,105,47],[8,215,46,29],[60,251,98,19],[161,268,48,15]]) {
    leaves(p, x, y, w, h, ink, x + 3342)
  }
}

export function street(p) {
  sky(p)
  distantTrees(p)
  stripMall(p)
  neighborhood(p)
  nearTrees(p)
  p.wash(0, 256, 446, 274, [0x171738,0x292351,0x111333])
  p.span(0, 449, 257, 0x60507a)
}

// The store spills light onto the right edge of the road. Its falloff
// also protects the legibility of the title on the shadowed left.
export function shade(p) {
  for (let y = 0; y < p.h; y++) {
    for (let x = 0; x < p.w; x++) {
      const light = smooth((x - 204 + Math.sin(y / 67) * 22) / 235)
      const edge = smooth((x - 185) / 318)
      const vignette = smooth((Math.hypot((x - 563) / 600, (y - 200) / 365) - .55) * 2)
      const shadow = (1 - light) * .61 + (1 - edge) * .17
      const c = p.sample(x, y)
      const overcast = .22 * smooth((411-x)/53) * smooth((y-24)/68) * smooth((257-y)/72)
      const dark = mix(c, night, clamp(shadow + overcast * (1-shadow)))
      p.dot(x, y, mix(dark, 0x04071b, vignette * .32))
    }
  }
}
