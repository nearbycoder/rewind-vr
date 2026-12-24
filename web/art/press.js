import {TAU} from './ink.js'

// Small, screen-printed studio mark and billing line at the foot of each box.
export function billing(a, ink, accent = ink, y = 513) {
  const {item, group, word, rect, line, poly, fade} = a
  const game = item.kind === 'game'
  const cast = (item.cast || []).join('  •  ').toUpperCase()
  const rating = String(item.rating || 'NR').toUpperCase()
  group(0, y, 0, () => {
    line(ink, 1, 16, 0, 49, 0, 49, 15, 16, 15, 16, 0)
    word(rating, 32.5, 3, Math.min(28, rating.length * 7), 8.7, ink, {font:'bold'})
    if (cast) word(cast, 180, 0, Math.min(cast.length * 5.5, 235), 6.7, ink, {font:'condensed',track:.65})
    fade(.86, () => {
      const line = game ? '1 PLAYER    •    STEREO    •    ' : 'COLOR    •    HI-FI STEREO    •    '
      word(line + (item.year || ''), 180, cast ? 10 : 4, 169, 5.1, ink, {font:'mono',track:.55})
    })
    if (game) {
      a.shape(null,'M313 4 Q315 -1 321 0 L335 0 Q341 -1 342 5 L345 14 Q342 19 335 13 L321 13 Q313 20 311 14Z',ink,1.6)
      line(ink,2.1,317,6.4,324,6.4)
      line(ink,2.1,320.5,3.2,320.5,9.6)
      a.circle(ink,333,8,1.85)
      a.circle(ink,337,5,1.85)
      return
    }
    for (let i = 0; i < 3; i++) {
      const x = 312 + i * 8
      poly(i === 1 ? ink : accent, x, 15, x + 9, 0, x + 15, 0, x + 6, 15)
    }
    rect(accent, 340, 12, 3, 3)
  })
}

export function rays(a, fill, x, y, count = 28, span = .4, r = 750) {
  for (let i = 0; i < count; i++) {
    const p = i * TAU / count
    const q = p + span * TAU / count
    a.poly(fill, x, y, x + Math.cos(p) * r, y + Math.sin(p) * r,
      x + Math.cos(q) * r, y + Math.sin(q) * r)
  }
}

export function stars(a, ink, n = 55, y0 = 0, y1 = 540) {
  for (let i = 0; i < n; i++) {
    const x = a.rand() * 360
    const y = a.between(y0, y1)
    if (i % 14) a.circle(ink, x, y, a.between(.23, .92))
    else a.flare(ink, x, y, a.between(2.2, 6.3))
  }
}

export function city(a, ground, maxHeight, fill, lit, pitch = 23, start = -20, end = 375) {
  const {rect, between, rand, poly, line} = a
  for (let x = start; x < end;) {
    const w = between(.6, 1.5) * pitch
    const h = between(.13, 1) * maxHeight
    const y = ground - h
    rect(fill, x, y, w + .8, h + .5)
    rect(fill, x + w * .17, y - 3, w * .58, 4)
    if (rand() < .36) {
      poly(fill, x + w * .25, y, x + w * .52, y - w * .8, x + w * .75, y)
      line(fill, .88, x + w * .52, y, x + w * .52, y - w * 1.2)
    }
    if (lit) {
      const step = Math.max(3, w / 5)
      for (let j = 0; j < 4; j++) {
        const left = x + w * (.12 + j * .2)
        for (let top = y + 3; top < ground - 3; top += step) {
          if (rand() < .27) rect(lit, left, top, w * .1, 1.4)
        }
      }
    }
    x += w
  }
}

// A figure at the vanishing point gives large architecture a scale cue.
export function witness(a, x, y, h, ink, rim, coat = false) {
  a.group(x, y, 0, () => {
    const {shape, oval, curve} = a
    oval(ink, 0, -90, 7.5, 10)
    shape(ink, 'M-5 -85 -5 -81 -14 -77 -19 -48 -15 -36 -12 -37 -14 -44 -10 -63 -9 -43 -11 -6 -15 -1 -14 0 -6 0 0 -36 6 -3 7 0 15 0 11 -7 10 -49 12 -63 14 -43 12 -36 16 -37 19 -45 15 -74 12 -78 5 -81 4 -86Z')
    if (coat) shape(ink, 'M-12 -73 -17 -31 -30 -17 -4 -24 3 -40 8 -27 16 -25 10 -72Z')
    if (rim) curve(rim, 1.9, 'M5 -96 Q10 -90 5 -81 L14 -76 18 -49 M11 -43 11 -9')
  }, h / 100)
}
