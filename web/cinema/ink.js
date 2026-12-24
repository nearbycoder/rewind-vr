// All sets are painted on a 640 × 480 stage. Coordinates in a path are x, y
// pairs. An embedded [cx, cy, x, y] is a quadratic, six numbers a cubic.
export const PI = Math.PI, TAU = PI * 2
export const { sin, cos, floor, abs } = Math
export const mix = (a, b, u) => a + (b - a) * u
export const mod = (a, n) => ((a % n) + n) % n
export const clamp = x => Math.max(0, Math.min(1, x))
export function ease(x, start = 0, end = 1) {
  const u = clamp((x - start) / (end - start))
  return u * u * (3 - 2 * u)
}
export const out = x => 1 - (1 - clamp(x)) ** 3
export const pop = x => 1 + 2.6 * (clamp(x) - 1) ** 3 + 1.6 * (clamp(x) - 1) ** 2
export const wave = x => sin(x) * .5 + .5
export const blink = x => 1 - .94 * Math.max(0, 1 - Math.abs(mod(x, 3.65) - 2.8) * 9)

// Stateless noise. Seek, pause, drop frames or render multiple tapes at once.
export function noise(seed) {
  let n = Math.imul(seed ^ 0x358ab4f, 0x45d9f3b)
  n = Math.imul(n ^ (n >>> 16), 0x45d9f3b)
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296
}

export const DISPLAY = '900 %px "Barlow Condensed", Impact, "Arial Black", sans-serif'
export const BOLD = '700 %px "Barlow Condensed", "Arial Narrow", sans-serif'
export const SANS = '700 %px Barlow, Arial, sans-serif'
export const MONO = '700 %px "Space Mono", monospace'
export const PIXEL = '400 %px "Press Start 2P", monospace'

function stops(gradient, colors) {
  for (let i = 0; i < colors.length; i++) gradient.addColorStop(i / (colors.length - 1), colors[i])
  return gradient
}

export function ink(c) {
  function path(points) {
    c.beginPath()
    c.moveTo(points[0], points[1])
    for (let i = 2; i < points.length;) {
      const x = points[i++]
      if (typeof x === 'number') c.lineTo(x, points[i++])
      else if (x.length === 4) c.quadraticCurveTo(x[0], x[1], x[2], x[3])
      else c.bezierCurveTo(x[0], x[1], x[2], x[3], x[4], x[5])
    }
  }
  function finish(color, edge, width) {
    if (color) {
      c.fillStyle = color
      c.fill()
    }
    if (edge) {
      c.strokeStyle = edge
      c.lineWidth = width
      c.stroke()
    }
  }
  function poly(color, points, edge, width = 4) {
    path(points)
    c.closePath()
    finish(color, edge, width)
  }
  function line(color, width, points) {
    path(points)
    finish(null, color, width)
  }
  function box(color, x, y, w, h, edge, width = 4) {
    if (color) {
      c.fillStyle = color
      c.fillRect(x, y, w, h)
    }
    if (edge) {
      c.strokeStyle = edge
      c.lineWidth = width
      c.strokeRect(x, y, w, h)
    }
  }
  function round(color, x, y, w, h, radius, edge, width = 4) {
    c.beginPath()
    c.roundRect(x, y, w, h, radius)
    finish(color, edge, width)
  }
  function oval(color, x, y, rx, ry = rx, edge, width = 4) {
    c.beginPath()
    c.ellipse(x, y, rx, ry, 0, 0, TAU)
    finish(color, edge, width)
  }
  function local(x, y, scale, angle, draw, scaleY = scale) {
    c.save()
    c.translate(x, y)
    if (angle) c.rotate(angle)
    c.scale(scale, scaleY)
    draw()
    c.restore()
  }
  // Magnify around a fixed point. A scale >= 1 keeps the frame covered.
  function zoom(x, y, scale, draw) {
    local(x * (1 - scale), y * (1 - scale), scale, 0, draw)
  }
  function alpha(a, draw) {
    if (a <= 0) return
    c.save()
    c.globalAlpha *= Math.min(1, a)
    draw()
    c.restore()
  }
  function clip(points, draw) {
    c.save()
    path(points)
    c.closePath()
    c.clip()
    draw()
    c.restore()
  }
  const grad = (x1, y1, x2, y2, ...colors) => stops(c.createLinearGradient(x1, y1, x2, y2), colors)
  const radial = (x, y, radius, ...colors) => stops(c.createRadialGradient(x, y, 0, x, y, radius), colors)
  function glow(color, x, y, radius) {
    box(radial(x, y, radius, color, color.slice(0, 7) + '00'), x - radius, y - radius, 2 * radius, 2 * radius)
  }
  function wash(...colors) {
    box(colors.length === 1 ? colors[0] : grad(0, 0, 0, 480, ...colors), -1, -1, 642, 482)
  }
  function fontSize(size, font) {
    c.font = font.replace('%', String(Math.round(size * 100) / 100))
  }
  function measure(value, size, font = DISPLAY) {
    fontSize(size, font)
    return c.measureText(value).width
  }
  // y denotes the centre of the capital letters, regardless of the descenders.
  function text(value, x, y, size, color, maxWidth = 640, font = DISPLAY, edge, width = 4, align = 'center') {
    fontSize(size, font)
    c.textAlign = align
    const baseline = y + size * (font === PIXEL ? .34 : .35)
    if (edge) {
      c.strokeStyle = edge
      c.lineWidth = width
      c.strokeText(value, x, baseline, maxWidth)
    }
    c.fillStyle = color
    c.fillText(value, x, baseline, maxWidth)
  }
  function star(color, x, y, radius, n = 4, ratio = .2, angle = 0, edge, width = 3) {
    const points = []
    for (let i = 0; i < n * 2; i++) {
      const a = angle + i * PI / n
      const r = i % 2 ? radius * ratio : radius
      points.push(x + sin(a) * r, y - cos(a) * r)
    }
    poly(color, points, edge, width)
  }
  return { c, poly, line, box, round, oval, local, zoom, alpha, clip, grad, radial, glow, wash, measure, text, star }
}

// Time is local to each shot. u always runs from 0 to 1 for camera moves.
export function sequence(p, time, cuts, item) {
  let start = 0
  for (const [end, draw] of cuts) {
    if (time < end) return draw(p, time - start, (time - start) / (end - start), item)
    start = end
  }
}

export function caption(p, words, color = '#fffef1', y = 417, size = 40) {
  const w = Math.min(536, Math.ceil(p.measure(words, size, BOLD))) + 32
  p.round('#09081ce0', 320 - w / 2, y - size * .645, w, size * 1.29, 6)
  p.text(words, 320, y, size, color, w - 30, BOLD)
}

export function rays(p, x, y, color, count = 20, angle = 0, radius = 850) {
  for (let i = 0; i < count; i++) {
    const a = angle + i * TAU / count
    const b = a + PI / count * (.5 + noise(i) * .6)
    p.poly(color, [x, y, x + cos(a) * radius, y + sin(a) * radius, x + cos(b) * radius, y + sin(b) * radius])
  }
}

export function speed(p, t, color, count = 24, from = 0, to = 480) {
  for (let i = 0; i < count; i++) {
    const x = mod(i * 121 - t * (550 + 870 * noise(i)), 1000) - 200
    const y = mix(from, to, noise(i * 7 + 15))
    p.poly(color, [x, y, x + 40 + 140 * noise(199 + i), y - 2, x + 15, y + 3 * noise(i)])
  }
}

export function foil(p, value, x, y, size, color, maxWidth, edge, shade, depth = 8, font = DISPLAY) {
  p.text(value, x + depth * .25, y + depth, size, shade, maxWidth, font, edge, 13)
  p.text(value, x, y, size, color, maxWidth, font, edge, 11)
}

// Slivers of flying confetti / debris, wrapped outside the frame.
export function flecks(p, t, colors, count = 65) {
  for (let i = 0; i < count; i++) {
    const y = mod(noise(i * 29) * 600 + (60 + noise(i) * 130) * t, 600) - 50
    const x = i * 97 % 717 - 32 + sin(t * 4 + i) * 42
    const a = i + t * 6 * noise(i)
    const r = 5 + noise(i * 11) * 8
    p.line(colors[i % colors.length], 2 + abs(cos(t * 3 + i)) * 4, [x, y, x + cos(a) * r, y + sin(a) * r])
  }
}
