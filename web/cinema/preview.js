// The rest of the store gets an animated, illustrated coming attraction.
// The catalogue supplies the actual plot, billing and title, even for new stock.
import { TAU, sin, cos, wave, mod, noise, pop, rays, foil, MONO, SANS, PIXEL, BOLD } from './ink.js'
import { hooks } from './hooks.js'
import { prop } from './props.js'
import { setting, insert } from './sets.js'

// Default prop, deep shadow, sky, horizon, highlight.
const palettes = {
  Action:      ['bolt',    '#1c142e', '#8c1852', '#ff7335', '#ffe25c'],
  Comedy:      ['mask',    '#2e1343', '#a02e94', '#ff6146', '#ffdf60'],
  Horror:      ['eye',     '#09081c', '#261438', '#a11244', '#ff6b69'],
  Family:      ['star',    '#24214a', '#3670cd', '#65e6d0', '#ffdc47'],
  'Sci-Fi':    ['planet',  '#090e36', '#171461', '#5c289f', '#53f5ec'],
  Drama:       ['letter',  '#231d42', '#705182', '#ff965f', '#ffe5a2'],
  Mystery:     ['key',     '#11132b', '#17445a', '#31a496', '#ffd070'],
  Documentary: ['camera',  '#182a37', '#346074', '#eb9e5b', '#fff2b2'],
  Adventure:   ['compass', '#191f3c', '#0e6882', '#ffbf64', '#fff49c'],
  Sports:      ['cup',     '#101738', '#1d4190', '#0989ba', '#ffdb42'],
  Arcade:      ['star',    '#201340', '#5224b6', '#dd53ac', '#fff168'],
  Strategy:    ['crown',   '#13173b', '#0b448e', '#117e8c', '#ffd875'],
}

export function previewCue(item) {
  const genre = Object.hasOwn(palettes, item.genre) ? item.genre : 'Adventure'
  const [icon, ink, sky, horizon, accent] = palettes[genre]
  const id = Number.isInteger(item.id) ? item.id : 0
  const seed = noise(id * 73 + 9)
  const game = item.kind === 'game'
  const [name, hook] = hooks[id] || [icon, game ? 'Ready, player one?' : 'Coming to a screen near you.']
  return { item, genre, id, name, hook, ink, sky, horizon, accent, game, seed }
}

// Keep full sentences together first. For a single continuous sentence, favour
// a conjunction or a natural pause over a purely geometric line break.
export function splitCopy(copy, sentences = false) {
  const words = copy.trim().split(/\s+/)
  if (words.length < 2) return [copy, '']
  let best = 1, score = Infinity, length = 0
  for (let i = 1; i < words.length; i++) {
    length += words[i - 1].length + 1
    const distance = Math.abs(length - copy.length / 2)
    let cost = distance
    if (sentences) {
      if (/[.!?]$/.test(words[i - 1])) cost -= 96
      else if (/[,;]$/.test(words[i - 1])) cost -= 15
      else if (/^(and|but|or|until|while|who|whose|where|when|before|after|to|that|as|if|so)$/i.test(words[i])) cost -= 14
      else if (/^(with|at|by|on|over|under|behind|through|across|from|in|for|against|inside|between|without)$/i.test(words[i])) cost -= 10
      if (/^(the|an?|to|and|for|in|her|his|their|one|of|with|by|from|through|over|across|on|into|was|is|before|this|every|each)$/i.test(words[i - 1])) cost += 15
      if (distance > 19) cost += 14
    }
    if (cost < score) {
      best = i
      score = cost
    }
  }
  return [words.slice(0, best).join(' '), words.slice(best).join(' ')]
}

function subtitle(p, d, copy) {
  const size = 35
  const lines = p.measure(copy, size, BOLD) > 535 ? splitCopy(copy) : [copy]
  const y = 418 - 20 * (lines.length - 1)
  const width = Math.min(565, Math.max(...lines.map(s => p.measure(s, size, BOLD))) + 36)
  p.round('#070923ed', 320 - width / 2, y - 27, width, 54 + 40 * (lines.length - 1), 6)
  p.box(d.accent, 320 - width / 2, y - 19, 5, 38 + 40 * (lines.length - 1))
  lines.forEach((line, i) => p.text(line, 320, y + i * 40, size, '#fffbea', 535, BOLD))
}

function coldOpen(p, d, t) {
  setting(p, d, t, 0, true)
  const s = 1.17 + .071 * t
  const x = 320 + sin(t * 1.75) * 35
  p.glow(d.accent + '64', x, 176, 207)
  p.oval('#10091b61', x, 312, 108 + 17 * sin(t * 4), 13)
  prop(p, d.name, t, d.item, x, 173 + sin(t * 4) * 9, s, .12 * sin(t * 2.1))
  for (let i = 0; i < 4; i++) {
    const a = t * .48 + i * TAU / 4
    p.star('#fffde7', x + 184 * cos(a), 172 + 129 * sin(a), 3 + 16 * wave(i + 5 * t) ** 4, 4, .16, a)
  }
  const text = d.hook.toUpperCase()
  const lines = text.length > 22 ? splitCopy(text) : [text]
  const y = 391 - (lines.length - 1) * 24
  p.local(320, y, 1 + .021 * sin(t * 3), d.game ? -.046 : -.02, () => {
    lines.forEach((s, i) => foil(p, s, 0, i * 51, 55, i ? d.accent : '#fff9dc', 537, d.ink, d.sky, 5))
  })
}

// The cast gets its own cutaway. The camera winds as the names come up.
// Game voice credits share the same layout, with a working controller.
function creditsArt(p, d, t) {
  const { ink, sky, accent } = d
  const { round, oval, box, line, poly } = p
  if (d.game) {
    const cord = [0,-17, [0,-101,-108,-51,-81,-109], [-66,-146,6,-83,34,-172]]
    line(ink,16,cord)
    line('#d0e2e8',6,cord)
    p.local(0,5,1,.09 * sin(t * 5),() => {
      round('#6672a5',-124,-51,248,139,35,ink,8)
      round('#fff9dc',-125,-66,250,136,35,ink,8)
      round(ink,-108,-49,216,102,20)
      const pad = [-95,-11,-71,-11,-71,-37,-45,-37,-45,-11,-23,-11,-23,16,-45,16,-45,38,-71,38,-71,16,-95,16]
      poly('#696899',pad,'#bdcaf7',3)
      const angle = Math.floor(t * 4) * TAU / 4
      oval(accent,-58 + 23 * cos(angle),2 + 23 * sin(angle),6)
      for (const k of [-1,1]) {
        const held = sin(t * 11) * k > .4
        oval(held ? accent : '#f04859',61 + k * 22,-k * 14,held ? 14 : 18,held ? 14 : 18,'#ffd0b0',3)
        round('#c5c9df',-5 + k * 10,21,16,7,3)
      }
    })
  } else {
    for (const k of [-1,1]) {
      p.local(k * 49 - 15,-47,1,t * 2.63,() => {
        oval('#d4d5c9',0,0,48,48,ink,7)
        for (let i = 0; i < 5; i++) oval(sky,28 * cos(i * TAU / 5),28 * sin(i * TAU / 5),11,11,ink,3)
        oval(ink,0,0,9)
      })
      line(ink,17,[-16,61,-16 + k * 58,119])
      line('#8994bc',7,[-16,61,-16 + k * 58,119])
    }
    poly('#91a4c8',[45,16,110,-21,110,72,46,44],ink,7)
    round(ink,88,-18,13,89,5)
    round('#d5d8ce',-99,-10,156,90,14,ink,7)
    round(sky,-87,1,133,66,9,ink,5)
    oval(accent,-63,21,8)
    p.text('35 MM',-18,43,25,'#fffcea',111,MONO)
    p.star('#fffbe7',106,21,7 + wave(t * 4) ** 8 * 23,4,.18,t)
  }
}

function billing(p, d, t, u) {
  p.wash(d.ink, d.sky, d.ink)
  rays(p, 115, 215, d.horizon + '34', 23, t * .11)
  for (let j = 0; j < 3; j++) {
    const r = 139 + mod(t * 37 + j * 58, 174)
    p.oval(null, 104, 233, r, r, d.accent + '45', 6)
  }
  p.local(154, 218 + sin(t * 3) * 20, 1.15 + .12 * u, -.17 + .12 * u, () => {
    p.oval(d.ink, 0, 0, 118, 118, d.accent, 4)
    p.local(0, 0, .87, 0, () => creditsArt(p, d, t))
  })
  const cast = d.item.cast?.slice(0, 3) || []
  const names = cast.length ? cast : [d.item.title || d.genre]
  const start = 239 - 34 * (names.length - 1)
  p.text(d.game ? 'FEATURING' : 'STARRING', 446, start - 68, 28, d.accent, 255, MONO, d.ink, 4)
  p.line(d.accent, 3, [316, start - 43, 583, start - 43])
  names.forEach((name, i) => {
    const entry = pop((t - i * .13) / .45)
    if (entry > 0) p.local(448, start + 68 * i, .69 + .31 * entry, -.03, () => {
      p.text(name.toUpperCase(), 0, 0, 47, '#fffbea', 287, undefined, d.ink, 7)
    })
  })
  if (d.game) p.text('PRESS START', 320, 413, 23, d.accent, 345, PIXEL, d.ink, 7)
  else p.text(d.hook, 320, 414, 32, '#fff4cb', 530, SANS, d.ink, 5)
}

function titleCard(p, d, t, u) {
  setting(p, d, t + 3, .9, true)
  p.box(d.ink + '8f', 0, 0, 640, 480)
  const title = (d.item.title || d.genre).toUpperCase()
  const lines = title.length > 12 ? splitCopy(title) : [title]
  const angle = d.game || ['Action', 'Family', 'Comedy', 'Sports'].includes(d.genre) ? -.064 : 0
  const single = lines.length === 1
  const size = single ? 127 : Math.min(108, 1590 / Math.max(...lines.map(l => l.length)))
  const metadata = [d.genre.toUpperCase(), d.item.year, d.item.rating].filter(Boolean).join('  /  ')
  p.local(320, 231, .97 + .047 * u, angle, () => {
    p.text(d.game ? 'GAME PREVIEW' : 'FEATURE PRESENTATION', 0, -135, d.game ? 20 : 27, '#fff9dc', 492, d.game ? PIXEL : MONO, d.ink, 7)
    p.line(d.accent, 4, [-252, -112, 252, -112])
    p.line(d.accent, 4, [-252, 127, 252, 127])
    lines.forEach((line, i) => {
      const y = single ? -2 : (i - .5) * size * .92
      const swing = (i ? 1 : -1) * (1 - pop(t * 2.6)) * 41
      foil(p, line, swing, y, size, i || single ? d.accent : '#fff8e6', 536, d.ink, d.sky, 8)
    })
    p.text(metadata, 0, 162, 30, '#fffbea', 516, MONO, d.ink, 6)
  })
  p.star('#fffbea', 493, 111 - angle * 90, 3 + wave(t * 4) ** 4 * 22, 4, .18, .49 * t)
}

export function preview(p, t, item) {
  const d = previewCue(item)
  if (t < 3.45) return coldOpen(p, d, t)
  if (t < 15.6) {
    const [first, second] = splitCopy(item.description || d.hook, true)
    if (t < 9.55) setting(p, d, t - 3.45, (t - 3.45) / 6.1, false)
    else insert(p, d, t - 9.55, (t - 9.55) / 6.05)
    return subtitle(p, d, t < 9.55 ? first : second || d.hook)
  }
  if (t < 19.5) return billing(p, d, t - 15.6, (t - 15.6) / 3.9)
  return titleCard(p, d, t - 19.5, (t - 19.5) / 4.5)
}
