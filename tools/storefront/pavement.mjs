import { add, clamp, dice, lerp, mix, noise, ramp, smooth } from './pixels.mjs'
import { facade, heightAt } from './perspective.mjs'

// Uneven water depth in very flat perspective. The long wavelengths place
// the puddles. The short wavelengths tear up the reflected silhouettes.
function swell(x, y, w, h) {
  const i = Math.floor(x / w)
  const j = Math.floor(y / h)
  const fx = smooth(x / w - i)
  const fy = smooth(y / h - j)
  return lerp(
    lerp(noise(i,j), noise(i+1,j), fx),
    lerp(noise(i,j+1), noise(i+1,j+1), fx), fy)
}

const lights = [
  // x, reflected width, color, strength
  [248, 19, 0x7c56b1, .43], [284, 19, 0xd34c86, .33],
  [307, 21, 0xf8a076, .64], [339, 14, 0xff8258, .65], [358, 11, 0xffb65a, .38],
  [379, 23, 0x855acc, .62], [410, 18, 0x7443c2, .53],
  [426, 16, 0xff9846, .69], [450, 24, 0xffac31, .72],
  [474, 11, 0xa155c0, .63], [493, 22, 0xfc266b, .81],
  [511, 10, 0xff9549, .89], [522, 18, 0x466ef7, .91],
  [548, 33, 0xff154e, 1.09], [569, 27, 0xfa1465, 1.16], [593, 22, 0x8052fc, .75],
  [612, 18, 0xff7030, 1.1], [634, 27, 0xffac2e, 1.32], [652, 14, 0xff6b27, .93],
  [678, 32, 0xffb02e, 1.41], [698, 18, 0xff7328, .88], [716, 18, 0xff5e2f, .85],
  [740, 22, 0xb431a5, .46], [756, 21, 0x4657e2, .6],
  [785, 18, 0xf98d45, .73], [813, 23, 0x366ad8, .53],
  [851, 25, 0xff943b, .79], [875, 38, 0x9a63d8, .55],
]

const groundAt = x => Math.round(heightAt(x, 316, facade))
const curbAt = x => Math.round(heightAt(x, 337, 742))

function lightMap(width) {
  const bars = []
  for (let x = 0; x < width; x++) {
    let c = 0x030522
    for (const [pos, radius, hue, power] of lights) {
      const d = Math.abs(x - pos) / radius
      if (d < 1) c = add(c, hue, (1 - d) ** 1.14 * power)
    }
    bars.push(c)
  }
  return bars
}

function paintStripe(p, x, y, dx, dy, width, color, r) {
  const dist = Math.abs(Math.round(dx))
  for (let i = 0; i < dist; i++) {
    const u = Math.round(x + dx * i / dist)
    const v = Math.round(y + dy * i / dist)
    for (let j = 0; j < width; j++) {
      const fade = swell(u,v+j,39,4)
      if (r.chance(1 - fade * .58)) {
        p.dot(u,v+j,color, (.2 + fade * .34) * (j === 0 ? 1.3 : 1))
      }
    }
  }
}

function asphalt(p, source, bars) {
  for (let y = 261; y < p.h; y++) {
    const surface = ramp([0x302454,0x1b2350,0x141d43,0x0c1230,0x0a1030], (y - 261) / 139)
    for (let x = 0; x < p.w; x++) {
      const shop = x >= 405
      const foot = shop ? groundAt(x) : Math.round(lerp(258,286,smooth((x-375)/30)))
      if (y < (shop ? foot + 1 : 261)) continue
      const depth = Math.max(2, y - foot)
      const wave = swell(x + 316,y,38,3)
      const grit = noise(x,y)
      const long = swell(x,y+13,96,17)
      const short = swell(x+160,y+70,31,5)
      const f = smooth((long * .48 + short * .33 + wave * .19 - .38) / .16)
      const distortion = (.43 + depth * .012) * (2.4 - 1.5 * f)
      const ripple = (swell(x,y,13,2) - .5) * 4 + (wave - .5) * 10 + (grit - .5) * 1.6
      const u = clamp(Math.round(x + ripple * distortion), 0, p.w - 1)
      const v = Math.round(foot - depth * 1.29 + (short - .5) * 11 + (noise(y,7) - .5) * 5)
      const bar = bars[u]
      const c = source[clamp(v, 0, shop ? foot - 1 : 258) * p.w + u]
      let asphalt = add(surface, 0x443889, long * .41 + (grit - .45) * .16)
      asphalt = mix(asphalt, 0x080d29, .39 * f)
      const glancing = .94 - smooth(depth / 146) * .26
      const bright = Math.max(0, short - .7) * 1.6
      const weight = smooth((u - 383) / 55)
      const falloff = 1 - (1 - weight) * smooth(depth / 125) * .75
      const shine = (.075 + .57 * f + bright) * glancing * falloff
      const lit = mix(c, bar, lerp(.87, .52, weight))
      // Irregular islands of exposed asphalt cut across the big light bands.
      const puddle = smooth((swell(x-97,y,84,9) + wave*.25 + .16 - .42) * 4.2)
      const ink = mix(asphalt, add(0x110e2d, lit, 1.22), shine * (.22 + puddle * .78))
      p.dot(x,y,add(ink,bar,(.02 + .105 * long + .055 * f) * falloff))
    }
  }
  const r = dice(100293)
  paintStripe(p, 491, 326, -310, 78, 4, 0xa5a0a9, r)
  paintStripe(p, 737, 351, -153, 51, 5, 0xe8bd65, r)
  paintStripe(p, 375, 291, -343, 54, 2, 0xa29091, r)
  // Break up long reflections with individual horizontal brush strokes.
  for (let i = 0; i < 1580; i++) {
    const x = r(90,898)
    const min = x < 382 ? 266 : curbAt(x) + 6
    const y = r(min,399)
    const bright = r.chance(.33)
    const length = r.pick([1,2,2,3,4,5,7,11,14,21])
    const c = bright ? add(bars[x],0x624f8f,r(20,81)/100) : r.pick([0x080c21,0x141432,0x1f2355])
    p.span(x,x+length,y,c,r(11,52)/100)
  }
  for (const [x, w, c, power] of lights) {
    for (let i = 0; i < 43 * power; i++) {
      const u = x + Math.round((r(-w,w) + r(-w,w)) * .4)
      const y = r(u < 382 ? 265 : curbAt(u) + 6, 399)
      const t = Math.max(.06,1 - Math.abs(u - x) * .9 / w)
      const hue = r.chance(.22) ? add(c, 0x90604b, .83) : c
      p.span(u-r(1,5), u+r(0,8), y, hue, t * r(17,84) / 100)
      if (r.chance(.09)) p.span(u-1,u+2,y+1,hue,t*.67)
    }
  }
}

function sidewalk(p, bars) {
  const r = dice(18937)
  p.poly([382,298,404,281,433,293,406,307,382,306],0x161834)
  for (let x = 382; x < p.w; x++) {
    const up = x < 405 ? Math.round(lerp(299,286,(x-382)/23)) : groundAt(x)
    const down = curbAt(x)
    const band = bars[x]
    for (let y = up; y <= down; y++) {
      const t = (y - up) / Math.max(1, down - up)
      const base = ramp([0x171029,0x323052,0x41406b,0x35315c], t)
      const reflection = swell(x, y, 8, 3) * .34 + noise(x, y) * .14
      const fade = x < 405 ? .16 : .9
      const c = add(base,band,(reflection + t * .2 + .03) * fade)
      p.dot(x,y,c)
    }
    p.dot(x,up,0x100d25,.91)
    p.dot(x,down-1,add(0x514462,band,.37))
    p.dot(x,down,add(0x70648b,band,.79))
    p.box(x,down+1,1,5,add(0x211831,band,.13))
    p.box(x,down+2,1,2,add(0x473451,band,.39),.73)
    p.box(x,down+5,1,3,0x080e22,.93)
    p.dot(x,down+7,add(0x231c41,band,.56),.75)
    if (r.chance(.47)) p.dot(x,down+r(1,4),0x0f1638,.66)
  }
  for (let i = 0; i < 420; i++) {
    const x = r(406,899)
    const damp = r(0,11)
    const y = curbAt(x) - damp
    const c = r.chance(.3) ? 0x151539 : add(0x66547b,bars[x],.49)
    p.span(x,x+r(0,6),y,c,r(26,69)/100)
  }
  for (const x of [416,457,505,561,628,692,750,801,846,886]) {
    const u = x < 748 ? x - 26 : x + 31
    const y = groundAt(x)
    p.line(x, y+2, u, curbAt(u), 0x181331, .91)
    p.line(x+2, y+2, u+2, curbAt(u), 0x77739c, .53)
    p.box(u, curbAt(u), 1, 5, 0x0d102a)
  }
  // Worn rubber mat with metal edging on the threshold.
  p.poly([616,307,705,313,690,326,595,319],0x130f27)
  p.poly([617,309,702,314,689,323,600,318],0x342133)
  for (let i = 0; i < 28; i++) {
    const x = 620 + 3 * i
    const y = lerp(310,315,i/28)
    p.line(x,y,x-13,y+7,0x17132c,.8)
  }
  p.line(596,319,690,325,0xa36458,.83)
}

function splash(p, x, y, width, c, a) {
  const h = width > 10 ? 2 : 1
  p.span(x - width + 2, x - 2, y - h, c, a * .46)
  p.span(x + 2, x + width - 3, y + h, c, a)
  p.dot(x - width,y,c,a)
  p.span(x + width - 1,x + width,y,c,a*.73)
  if (h === 2) {
    p.span(x - width - 1,x - width + 2,y + 1,c,a*.6)
    p.span(x - 6,x - 2,y + 2,c,a*.44)
    p.span(x + width - 3,x + width - 1,y - 1,c,a*.8)
  }
  if (width < 7) {
    p.dot(x,y-1,c,a)
    p.dot(x-1,y-3,c,a*.55)
    p.dot(x+2,y-2,c,a*.81)
  }
}

export function puddles(p) {
  const bars = lightMap(p.w)
  const r = dice(3038425)
  for (let i = 0; i < 120; i++) {
    const x = r(22,898)
    const y = r(x < 382 ? 275 : curbAt(x) + 9,399)
    if (x > 734 && y < 358) continue
    const w = r.pick([3,4,5,6,7,8,10,13,15])
    const c = add(bars[x],0x916dcd,r(36,93)/100)
    splash(p,x,y,w,c,r(35,87)/100)
  }
  for (const [x,y,w,c] of [[574,372,17,0xfb658f],[726,384,14,0xff9f65],[487,360,12,0xf369af],[420,331,7,0xffbd8b],[369,381,19,0x7357b7],[635,346,6,0xffec94]]) {
    splash(p,x,y,w,c,.92)
  }
}

export function pavement(p) {
  const bars = lightMap(p.w)
  asphalt(p,p.data.slice(),bars)
  sidewalk(p,bars)
}

// A few larger areas where the asphalt stands proud of the water. Keep
// their edges irregular, with a lit rim facing the windows.
export function highGround(p) {
  const color = 0x111530
  const surfaces = [
    [[316,332,349,328,368,329,385,327,401,330,422,329,440,333,456,334,430,338,411,338,394,341,363,339,332,340], 0x78458a],
    [[333,373,371,371,407,373,420,377,451,378,468,381,450,384,430,383,417,385,398,382,352,383], 0x864b87],
    [[492,363,512,361,519,358,533,359,553,357,585,359,602,358,623,361,609,363,581,362,564,364,536,363,505,365], 0xdc296e],
    [[572,397,596,394,610,395,622,393,639,395,668,394,686,399,653,404,567,404], 0x8c4b83],
    [[622,357,637,353,656,351,660,353,674,352,696,356,683,358,654,359], 0xe58843],
    [[674,380,691,377,699,374,715,373,724,372,740,373,749,371,769,374,759,378,739,379,711,382], 0x884076],
    [[809,390,829,389,849,385,884,383,893,382,918,382,920,393,886,391,873,395,839,392], 0x6a3770],
  ]
  const r = dice(715356)
  for (const [shape, highlight] of surfaces) {
    p.poly(shape,color,.67)
    for (let i=2;i<shape.length;i+=2) {
      const x = shape[i]
      const y = shape[i+1]
      const u = shape[i-2]
      const v = shape[i-1]
      if (x>u) {
        p.line(u,v,x,y,highlight,.65)
        p.span(x-r(1,11),x+r(1,13),y-1,highlight,.43)
      }
      for (let j=0;j<12;j++) {
        const a = r(-12,11) + x
        const b = r(-2,2) + y
        p.span(a,a+r(0,4),b,r.chance(.82)?color:highlight,r(25,59)/100)
      }
    }
  }
  // Flat glints between the bigger concentric ripples.
  for (const [x,y,w,c] of [
    [373,329,29,0x855089],[461,333,16,0xff9563],[443,341,31,0xc56c78],
    [461,368,21,0xfcaa75],[482,377,13,0xf24f9a],[550,355,21,0xff558a],
    [560,389,12,0xff72aa],[588,367,19,0x975eea],[603,385,14,0xff6d54],
    [641,368,23,0xffcc5a],[678,366,17,0xff9145],[693,390,7,0xffd76c],
    [736,361,11,0xc55f99],[810,386,17,0xff264c],[838,379,6,0xff9c7c],
  ]) {
    p.span(x-w/2,x+w/2,y,0x1a1430,.74)
    p.span(x-w*.42,x+w*.35,y+1,c,.74)
    p.span(x-w*.18,x+w*.63,y+3,c,.46)
    p.dot(x-w*.52,y+1,c)
  }
}
