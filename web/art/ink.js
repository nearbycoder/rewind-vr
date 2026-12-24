// Coordinates in a 360 × 540 design space. Each plate can be painted at any resolution.
export const TAU = Math.PI * 2

export function randomStream(seed) {
  let state = seed >>> 0
  return () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0
    return state / 4294967296
  }
}

const fonts = {
  black: ['900', '"Barlow Condensed", sans-serif'],
  condensed: ['700', '"Barlow Condensed", sans-serif'],
  bold: ['700', '"Barlow", sans-serif'],
  mono: ['700', '"Space Mono", monospace'],
  serif: ['700', 'Georgia, "Times New Roman", serif'],
}

function gradient(g, stops) {
  stops.forEach((s, i) => Array.isArray(s)
    ? g.addColorStop(s[0], s[1])
    : g.addColorStop(i / (stops.length - 1), s))
  return g
}

// A compact notation for hand-drawn paths. Absolute coordinates only. An M can
// be followed by additional pairs for a polyline. No DOM or Path2D needed.
function trace(c, d) {
  const t = d.match(/[MLQCZ]|-?(?:\d+\.?\d*|\.\d+)/g)
  c.beginPath()
  let op
  for (let i = 0; i < t.length;) {
    if ('MLQCZ'.includes(t[i])) op = t[i++]
    switch (op) {
      case 'M': c.moveTo(+t[i++], +t[i++]); op = 'L'; break
      case 'L': c.lineTo(+t[i++], +t[i++]); break
      case 'Q': c.quadraticCurveTo(+t[i++], +t[i++], +t[i++], +t[i++]); break
      case 'C': c.bezierCurveTo(+t[i++], +t[i++], +t[i++], +t[i++], +t[i++], +t[i++]); break
      case 'Z': c.closePath(); op = null; break
      default: throw new TypeError('Unrecognized drawing command in ' + d)
    }
  }
}

export function studio(c, item) {
  const rand = randomStream(Math.imul(item.id + 1, 0x9e3779b1))
  const pick = values => values[Math.floor(rand() * values.length)]
  const between = (lo, hi) => lo + (hi - lo) * rand()
  const grad = (x, y, u, v, ...stops) => gradient(c.createLinearGradient(x, y, u, v), stops)
  const vertical = (y, v, ...stops) => grad(0, y, 0, v, ...stops)
  const radial = (x, y, r, ...stops) => gradient(c.createRadialGradient(x, y, 0, x, y, r), stops)

  function finish(fill, stroke, width) {
    if (fill) {
      c.fillStyle = fill
      c.fill()
    }
    if (stroke) {
      c.lineWidth = width
      c.strokeStyle = stroke
      c.stroke()
    }
  }
  function shape(fill, d, stroke, width = 1) {
    trace(c, d)
    finish(fill, stroke, width)
  }
  function curve(stroke, width, d) {
    shape(null, d, stroke, width)
  }
  function poly(fill, ...coords) {
    c.beginPath()
    c.moveTo(coords[0], coords[1])
    for (let i = 2; i < coords.length; i += 2) c.lineTo(coords[i], coords[i + 1])
    c.closePath()
    finish(fill)
  }
  function line(stroke, width, ...coords) {
    c.beginPath()
    c.moveTo(coords[0], coords[1])
    for (let i = 2; i < coords.length; i += 2) c.lineTo(coords[i], coords[i + 1])
    finish(null, stroke, width)
  }
  function rect(fill, x, y, w, h) {
    c.fillStyle = fill
    c.fillRect(x, y, w, h)
  }
  function circle(fill, x, y, r, stroke, width = 1) {
    c.beginPath()
    c.arc(x, y, r, 0, TAU)
    finish(fill, stroke, width)
  }
  function oval(fill, x, y, rx, ry, angle = 0, stroke, width = 1) {
    c.beginPath()
    c.ellipse(x, y, rx, ry, angle, 0, TAU)
    finish(fill, stroke, width)
  }
  function glow(x, y, radius, color) {
    const clear = color.length === 4 ? color + '0' : color.slice(0, 7) + '00'
    circle(radial(x, y, radius, color, clear), x, y, radius)
  }
  function layer(fn) {
    c.save()
    try { fn() } finally { c.restore() }
  }
  function group(x, y, angle, fn, sx = 1, sy = sx) {
    layer(() => {
      c.translate(x, y)
      if (angle) c.rotate(angle)
      if (sx !== 1 || sy !== 1) c.scale(sx, sy)
      fn()
    })
  }
  function fade(amount, fn) {
    layer(() => { c.globalAlpha *= amount; fn() })
  }
  function clip(d, fn) {
    layer(() => {
      trace(c, d)
      c.clip()
      fn()
    })
  }
  function star(fill, x, y, r, points = 5, inner = .46, angle = 0) {
    const coords = []
    for (let i = 0; i < points * 2; i++) {
      const a = angle + i * Math.PI / points
      const d = i % 2 ? r * inner : r
      coords.push(x + Math.sin(a) * d, y - Math.cos(a) * d)
    }
    poly(fill, ...coords)
  }
  function flare(fill, x, y, r, angle = 0, aspect = 1) {
    group(x, y, angle, () => {
      star(fill, 0, 0, r, 4, .125)
      circle(fill, 0, 0, r * .105)
    }, aspect, 1)
  }

  // Fit to a cap-height and width, including the tracking. Text stays centered
  // on x and keeps the same Y axis as the artwork for foil/ink gradients.
  function word(str, x, y, width, cap, fill, options = {}) {
    if (!str || cap <= 0 || width <= 0) return
    const {font = 'black', slant = 0, edges = [], depth} = options
    // Even an unusually long cast or credit must leave room for the glyphs.
    const track = Math.min(options.track || 0, width / (str.length * 2))
    const [weight, family] = fonts[font]
    layer(() => {
      c.font = weight + ' ' + (cap / (font === 'serif' ? .67 : .7)) + 'px ' + family
      const letters = track ? Array.from(str) : [str]
      const widths = letters.map(l => c.measureText(l).width)
      const total = widths.reduce((a, b) => a + b, 0)
      const scale = (width - track * (letters.length - 1)) / (total || 1)
      if (scale <= 0) return
      c.translate(x - width / 2 + slant * (y + cap / 2), 0)
      c.transform(scale, 0, -slant, 1, 0, 0)
      function paint(ink, lineWidth, dx = 0, dy = 0) {
        if (lineWidth) {
          c.strokeStyle = ink
          c.lineWidth = lineWidth
        } else c.fillStyle = ink
        let left = (dx + dy * slant) / scale
        for (let i = 0; i < letters.length; i++) {
          if (lineWidth) c.strokeText(letters[i], left, y + cap + dy)
          else c.fillText(letters[i], left, y + cap + dy)
          left += widths[i] + track / scale
        }
      }
      if (depth) {
        const [ink, dx, dy, w = 2] = depth
        const steps = Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)))
        for (let i = steps; i > 0; i--) paint(ink, w, dx * i / steps, dy * i / steps)
      }
      for (const [ink, w] of edges) paint(ink, w)
      if (fill) paint(fill)
    })
  }
  return {c, item, rand, pick, between, grad, vertical, radial, shape, curve, poly,
    line, rect, circle, oval, glow, layer, group, fade, clip, star, flare, word}
}

// Tapered ink dots for contoured half-tone shadows.
export function dots(a, ink, x, y, w, h, step = 5, radius = 1.65) {
  const {c} = a
  c.fillStyle = ink
  c.beginPath()
  for (let row = 0; row * step < h; row++) {
    const cy = row * step
    const r = radius * (1 - cy / h)
    for (let dx = step / 2 * (row % 2); dx < w; dx += step) {
      c.moveTo(x + dx + r, y + cy)
      c.arc(x + dx, y + cy, r, 0, TAU)
    }
  }
  c.fill()
}

export function paper(a) {
  const {c, rect, item} = a
  const rnd = randomStream(item.id * 917 + 420)
  // Fibres in two inks. Plate wear is fixed to the art, even at atlas scale.
  for (const ink of ['#fff8d732', '#0c052431']) {
    c.fillStyle = ink
    for (let i = 0; i < 1800; i++) {
      const r = .22 + rnd() * .76
      c.fillRect(rnd() * 360, rnd() * 540, r * (1 + rnd() ** 9 * 4), r)
    }
  }
  for (let i = 0; i < 17; i++) {
    rect('#fffcde16', rnd() * 360, rnd() * 540, 3 + rnd() * 23, .35)
  }
}
