import { add, dice, noise, rgb, smooth } from './pixels.mjs'

// Repeated short box filters spread only the luminous paint. Silhouettes,
// highlights and the actual image underneath stay on the original grid.
function soften(src, width, height, radius, horizontal) {
  const result = new Float32Array(src.length)
  const span = horizontal ? width : height
  const lines = horizontal ? height : width
  const stride = horizontal ? 3 : width * 3
  const lineStride = horizontal ? width * 3 : 3
  const k = 1 / (2 * radius + 1)
  for (let row = 0; row < lines; row++) {
    for (let channel = 0; channel < 3; channel++) {
      const first = row * lineStride + channel
      let sum = 0
      for (let j = -radius; j <= radius; j++) sum += src[first + Math.max(0,j) * stride]
      for (let j = 0; j < span; j++) {
        result[first + j * stride] = sum * k
        sum -= src[first + Math.max(0, j - radius) * stride]
        sum += src[first + Math.min(span - 1, j + radius + 1) * stride]
      }
    }
  }
  return result
}

export function diffusion(p, strength = 1) {
  const colors = p.data
  let emission = new Float32Array(colors.length * 3)
  for (let i = 0; i < colors.length; i++) {
    const c = colors[i]
    const r = c >> 16
    const g = c >> 8 & 255
    const b = c & 255
    const t = smooth((Math.max(r,g,b)-175) / 83)
    emission[i*3] = t * Math.max(0, r - 33)
    emission[i*3+1] = t * Math.max(0, g - 47)
    emission[i*3+2] = t * Math.max(0, b - 27)
  }
  for (const [radius, amount] of [[2,.17],[6,.19],[17,.14]]) {
    for (let pass = 0; pass < 2; pass++) {
      emission = soften(emission, p.w, p.h, radius, true)
      emission = soften(emission, p.w, p.h, radius, false)
    }
    for (let i = 0; i < colors.length; i++) {
      const c = colors[i]
      const spread = rgb(emission[i*3],emission[i*3+1],emission[i*3+2])
      colors[i] = add(c, spread, amount * strength)
    }
  }
}

export function colorSteps(p, steps = 35) {
  // Smaller steps near black leave room for subtle color in the shadows.
  const quantize = (value, dither) => {
    const t = Math.round((value/255)**.78 * steps + dither)
    return 255 * (Math.max(0,t)/steps)**(1/.78)
  }
  for (let y=0;y<p.h;y++) {
    for (let x=0;x<p.w;x++) {
      const c = p.sample(x,y)
      const t = (noise(x+33,y)-.5) * .18 + (((x+y)&1)-.5) * .21
      p.dot(x,y,rgb(quantize(c>>16,t),quantize(c>>8&255,t),quantize(c&255,t)))
    }
  }
}

// A handful of pinpoint reflections carry the eye from the wet lot up to
// the lettering. The rest of the glass stays dark enough to see through.
export function highlights(p) {
  p.glow(649,243,104,96,0xff8f21,.13)
  p.glow(668,312,88,39,0xff861c,.22)
  p.glow(549,219,86,61,0xff1132,.18)
  p.glow(802,132,105,64,0x2c3dfe,.13)
  p.glow(475,102,150,87,0x2c77fe,.09)
  p.glow(840,66,160,87,0x7d3eb2,.14)
  p.glow(495,61,160,75,0x8b48d9,.21)
  for (const [x,y,r,c] of [
    [497,108,6,0xffbf4d],[649,85,5,0xffd248],[715,116,4,0xffbe38],
    [755,134,4,0xff5595],[617,227,3,0xff764a],[664,248,3,0xffce66],
    [637,337,4,0xffb647],[618,371,5,0xff993d],[568,382,4,0xff6ba7],
    [462,321,3,0xd797b1],[856,349,3,0xff3943],[799,289,4,0xff7a72],
  ]) p.glint(x,y,r,c)
  // Tiny flying beads on the edge of the gutter.
  const r = dice(426)
  for (const [x,y] of [[391,179],[438,176],[536,168],[703,153],[753,149],[859,170]]) {
    for (let i=0;i<5;i++) {
      const px=x+r(-4,4)
      const py=y+r(0,5)
      p.dot(px,py,0xff8cb6,.58)
      if (i===2) {
        p.box(px,py+1,1,r(2,4),0x88cbff,.55)
        p.dot(px,py+r(6,11),0x9bcfff,.69)
      }
    }
  }
}
