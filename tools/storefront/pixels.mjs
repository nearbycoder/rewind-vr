// The artwork lives on an integer grid, including all diagonal strokes.
// Colors are packed RGB. Transparent pixels on unpainted layers use -1.
import { createCanvas } from '@napi-rs/canvas'
import { random } from '../paint.mjs'

export const clamp = (t, min = 0, max = 1) => Math.max(min, Math.min(max, t))
export const lerp = (a, b, t) => a + (b - a) * t
export function smooth(t) {
  t = clamp(t)
  return t * t * (3 - 2 * t)
}
export const rgb = (r, g, b) =>
  (clamp(Math.round(r), 0, 255) << 16) | (clamp(Math.round(g), 0, 255) << 8) | clamp(Math.round(b), 0, 255)

export function mix(a, b, t) {
  if (t <= 0) return a
  if (t >= 1) return b
  return rgb(
    lerp(a >> 16, b >> 16, t),
    lerp((a >> 8) & 255, (b >> 8) & 255, t),
    lerp(a & 255, b & 255, t),
  )
}

export function add(a, b, t) {
  return rgb(
    (a >> 16) + (b >> 16) * t,
    ((a >> 8) & 255) + ((b >> 8) & 255) * t,
    (a & 255) + (b & 255) * t,
  )
}

export function ramp(colors, t) {
  const u = clamp(t) * (colors.length - 1)
  const ix = Math.min(colors.length - 2, Math.floor(u))
  return mix(colors[ix], colors[ix + 1], u - ix)
}

export function dice(seed) {
  const fraction = random(seed)
  const die = (lo, hi) => lo + Math.floor(fraction() * (hi - lo + 1))
  die.pick = array => array[die(0, array.length - 1)]
  die.chance = probability => fraction() < probability
  return die
}

// Integer hash for grain and ripples whose placement should survive repaints.
export function noise(x, y) {
  const n = Math.imul(x | 0, 104395301) + Math.imul(y | 0, 122949829)
  const v = Math.imul(n ^ (n >>> 15), 2146121005)
  return ((v ^ (v >>> 16)) >>> 0) / 4294967296
}

export class Pixels {
  constructor(w, h, fill = -1) {
    this.w = w
    this.h = h
    this.data = new Int32Array(w * h).fill(fill)
  }

  sample(x, y) {
    x = Math.round(x)
    y = Math.round(y)
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return -1
    return this.data[x + y * this.w]
  }

  dot(x, y, color, opacity = 1) {
    x = Math.round(x)
    y = Math.round(y)
    if (x < 0 || y < 0 || x >= this.w || y >= this.h || color < 0) return
    const i = x + y * this.w
    this.data[i] = opacity >= 1 || this.data[i] === -1 ? color : mix(this.data[i], color, opacity)
  }

  // Bounding coordinates on operations except box are inclusive.
  span(x0, x1, y, c, opacity = 1) {
    y = Math.round(y)
    if (y < 0 || y >= this.h) return
    const a = y * this.w + Math.max(0, Math.round(x0))
    const b = y * this.w + Math.min(this.w, Math.round(x1) + 1)
    if (b <= a) return
    if (opacity >= 1) this.data.fill(c, a, b)
    else for (let i = a; i < b; i++) this.data[i] = mix(this.data[i], c, opacity)
  }

  box(x, y, w, h, c, opacity = 1) {
    for (let row = 0; row < Math.round(h); row++) this.span(x, x + w - 1, y + row, c, opacity)
  }

  wash(x0, y0, x1, y1, colors, opacity = 1) {
    for (let y = y0; y <= y1; y++) {
      this.span(x0, x1, y, ramp(colors, (y - y0) / (y1 - y0 || 1)), opacity)
    }
  }

  line(x0, y0, x1, y1, c, opacity = 1, thickness = 1) {
    const n = Math.max(Math.abs(Math.round(x1) - Math.round(x0)), Math.abs(Math.round(y1) - Math.round(y0)), 1)
    const ext = Math.floor(thickness / 2)
    for (let i = 0; i <= n; i++) {
      const x = lerp(x0, x1, i / n)
      const y = lerp(y0, y1, i / n)
      if (thickness === 1) this.dot(x, y, c, opacity)
      else this.box(x - ext, y - ext, thickness, thickness, c, opacity)
    }
  }

  path(points, c, opacity = 1, thickness = 1) {
    for (let i = 2; i < points.length; i += 2) {
      this.line(points[i - 2], points[i - 1], points[i], points[i + 1], c, opacity, thickness)
    }
  }

  poly(points, c, opacity = 1) {
    const ys = points.filter((_, i) => i % 2)
    const y0 = Math.max(0, Math.ceil(Math.min(...ys)))
    const y1 = Math.min(this.h - 1, Math.floor(Math.max(...ys)))
    for (let y = y0; y <= y1; y++) {
      const row = []
      for (let j = points.length - 2, i = 0; i < points.length; j = i, i += 2) {
        const a = points[j + 1]
        const b = points[i + 1]
        if ((a <= y && b > y) || (b <= y && a > y)) {
          row.push(lerp(points[j], points[i], (y - a) / (b - a)))
        }
      }
      row.sort((a, b) => a - b)
      for (let k = 0; k < row.length; k += 2) this.span(row[k], row[k + 1], y, c, opacity)
    }
  }

  oval(x, y, rx, ry, c, opacity = 1) {
    if (!ry) return this.span(x - rx, x + rx, y, c, opacity)
    for (let i = -Math.floor(ry); i <= ry; i++) {
      const extent = Math.round(rx * Math.sqrt(1 - (i / ry) ** 2))
      this.span(x - extent, x + extent, y + i, c, opacity)
    }
  }

  // Soft spill between hard-edged areas. The emitting shape is drawn separately.
  glow(x, y, rx, ry, c, power = 1) {
    const x0 = Math.max(0, Math.floor(x - rx))
    const x1 = Math.min(this.w - 1, Math.ceil(x + rx))
    for (let j = Math.max(0, Math.floor(y - ry)); j <= Math.min(this.h - 1, Math.ceil(y + ry)); j++) {
      const y2 = ((j - y) / ry) ** 2
      for (let i = x0; i <= x1; i++) {
        const d2 = y2 + ((i - x) / rx) ** 2
        const k = j * this.w + i
        if (d2 < 1 && this.data[k] >= 0) this.data[k] = add(this.data[k], c, (1 - Math.sqrt(d2)) ** 2 * power)
      }
    }
  }

  glint(x, y, r, tint = 0xffc899, core = 0xfffee1) {
    this.glow(x, y, r * 2, r * 2, tint, 0.44)
    for (let i = 1; i <= r; i++) {
      const a = (1 - i / (r + 1)) ** 1.6
      this.dot(x + i, y, tint, a)
      this.dot(x - i, y, tint, a)
      this.dot(x, y + i, tint, a)
      this.dot(x, y - i, tint, a)
    }
    this.dot(x, y, core)
  }

  canvas() {
    const surface = createCanvas(this.w, this.h)
    const ctx = surface.getContext('2d')
    const image = ctx.createImageData(this.w, this.h)
    for (let i = 0; i < this.data.length; i++) {
      const c = this.data[i]
      if (c < 0) throw new Error('Unpainted pixel at ' + i % this.w + ', ' + Math.floor(i / this.w))
      image.data[4 * i] = c >> 16
      image.data[4 * i + 1] = (c >> 8) & 255
      image.data[4 * i + 2] = c & 255
      image.data[4 * i + 3] = 255
    }
    ctx.putImageData(image, 0, 0)
    return surface
  }
}
