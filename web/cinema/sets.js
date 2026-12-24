// Modular sets for the catalogue. Wide shots are fully layered scenes. Inserts
// are genre-specific close-ups of the prop, or a second gameplay sequence.
import { PI, TAU, sin, cos, abs, mod, floor, noise, wave, ease, mix, rays, speed, flecks, MONO, PIXEL } from './ink.js'
import { counterShots, heckler, openingSuitcase, seaCargo, snowShovels } from './counter.js'
import { prop } from './props.js'
import { rain } from './circuit.js'
import { stars } from './dial.js'

const cream = '#fff6d8', yellow = '#ffcb2f', hot = '#ff4347', blue = '#2386da', mint = '#69f6df'

function clouds(p, t, seed, color) {
  for (let i = 0; i < 9; i++) {
    const n = i + seed
    const x = mod(1621 * noise(n) - t * (16 + n % 4 * 4), 1070) - 212
    const y = 24 + noise(n * 71) * 156
    p.poly(color, [x - 69, y, [x - 61,y - 19,x - 36,y - 16], [x - 19,y - 74,x + 48,y - 32], [x + 85,y - 46,x + 94,y - 16], [x + 135,y - 24,x + 146,y]])
  }
}

function drift(p, d, t, snow) {
  for (let i = 0; i < 66; i++) {
    const n = d.id * 73 + i
    const x = mod(noise(n) * 777 + sin(2 * t + i) * 24 + 45 * t, 775) - 62
    const y = mod(noise(n * 11) * 580 + t * (47 + noise(n) * 84), 580) - 54
    const r = 3 + noise(n) * 4
    if (snow) p.oval('#e6fcffdc', x, y, r * .68)
    else p.local(x, y, 1, t * 2 + i, () => p.oval(i % 3 ? '#ff9d517d' : '#fffb9188', 0, 0, r, r * .42))
  }
}

function peaks(p, d, delta, snow) {
  for (let layer = 0; layer < 2; layer++) {
    const step = 158 + 41 * layer
    for (let i = 0; i < 7; i++) {
      const x = mod(i * step - delta * (layer + 1), 7 * step) - 343
      const y = 71 + 72 * layer + noise(d.id + i + layer * 71) * 107
      p.poly(layer ? d.ink : d.sky, [x - 217,380, x - 42,y + 54, x,y, x + 64,y + 57, x + 242,380])
      p.poly(layer ? '#c467892e' : '#ff946959', [x,y, x + 64,y + 57, x + 242,380, x + 36,322, x + 46,y + 87])
      if (snow || !layer) p.poly('#e9ffebc4', [x - 51,y + 65, x,y, x + 71,y + 67, x + 11,y + 36, x - 6,y + 48, x - 12,y + 36])
    }
  }
}

function conifer(p, d, x, y, s, snow) {
  p.local(x, y, s, 0, () => {
    p.box(d.ink, -6, -60, 12, 65)
    for (let i = 0; i < 3; i++) {
      const r = 25 + i * 11, a = -154 + i * 32
      p.poly(d.ink, [-r, a + 62, 0, a, r, a + 62])
      if (snow) p.poly('#b8dcda', [-r * .8, a + 56, 0, a, r * .8, a + 54, 6, a + 37, 0, a + 42, -11, a + 36])
    }
  })
}

function house(p, d, x, y, s, haunted) {
  const { box, poly, local, oval, line } = p
  const siding = haunted ? '#191528' : '#9d5461'
  local(x, y, s, 0, () => {
    box(siding, -105, -104, 210, 104, d.ink, 6)
    box('#563654', 43, -175, 29, 83, d.ink)
    poly(d.ink, [-131,-90, -74,-155, 57,-155, 123,-90])
    poly(siding, [-62,-2, -64,-121, -12,-189, 27,-120, 27,-2], d.ink, 4)
    line(d.ink, 13, [-77,-107, -13,-198, 40,-109])
    for (let i = -2; i <= 2; i++) {
      if (!i) continue
      const a = i * 43, b = i === -1 ? -83 : -65
      box(haunted ? '#ff3947' : '#ffde8c', a - 10, b, 23, 33, d.ink)
      line(d.ink, 3, [a + 2,b, a + 2,b + 33])
      line(d.ink, 3, [a - 7,b + 12, a + 12,b + 12])
    }
    oval(haunted ? hot : yellow, -15, -124, 15, 15, d.ink, 4)
    box(d.ink, -29, -51, 32, 52)
    if (haunted) {
      box('#ff3245', -25, -44, 24, 41)
      oval(d.ink, -15,-35,6)
      oval(d.ink, -15,-13,10,19)
    }
  })
}

function landscape(p, d, t, u, spare) {
  const { item, ink, sky, horizon, accent, id, seed, genre } = d
  const story = item.title + ' ' + item.description
  const horror = genre === 'Horror'
  const snow = /\b(ice|winter|snow|frozen|ski|arctic|frost|avalanche|snowbound)\w*/i.test(story)
  const sea = !/dry lake|desert|dune|dry land/i.test(story) && /\b(lake|harbor|bay|ocean|surf|island|whale|reef|sea|coast|ship|beach|yacht|boat|pier|ferry|port|tide|dam|saltwater|shore|river|sail)\w*/i.test(story)
  const driftX = id * 171 + t * (14 + seed * 9)
  const sx = 170 + 310 * seed - 6 * t
  p.wash(sky, horizon, accent)
  p.glow(accent + 'a5', sx, 126, 161)
  p.oval(horror ? '#ff6b62' : '#fff7ac', sx, 128, 77 + 35 * seed)
  clouds(p, t, id, horror ? '#200d3c70' : '#ffddbb63')
  peaks(p, d, driftX * .47, snow)
  if (sea) {
    p.box(p.grad(0,240,0,480, '#7ce2d9', '#2170a7', ink), 0, 238, 640, 242)
    for (let i = 0; i < 64; i++) {
      const x = mod(491 * i - t * (51 + i % 8), 761) - 71, y = 241 + 181 * noise(i)
      p.line(i % 3 ? '#caf8ef82' : '#ffdf94ac', 1 + (i % 3), [x,y, x + noise(i * 29) * 49 + 11,y])
    }
    for (let i = 0; i < 3; i++) {
      const x = mod(i * 421 - t * 65, 1263) - 235
      p.poly(ink, [x - 101,273, x - 49,225, x + 25,215, x + 142,273])
      if (i % 2) {
        p.poly(cream, [x - 20,231, x - 13,127, x + 10,127, x + 17,231], ink, 4)
        p.box(hot, x - 14, 147, 27, 27)
        p.box('#fff6ae', x - 16, 104, 31, 21, ink, 5)
        p.poly(ink, [x - 24,104, x,85, x + 20,104])
        p.poly('#ffeb9966', [x,116, x + 287 * sin(t * .92),56, x + 284 * sin(t * .92),154])
      }
    }
    if (!spare) seaCargo(p, d, t, u)
  } else {
    for (let i = 0; i < 12; i++) conifer(p, d, mod(i * 94 - driftX * 1.54,1128) - 127, 322, .38 + .6 * noise(id + i), snow)
    p.poly(snow ? '#a7cbdb' : ink, [-10, 309,[205,249,424,286],[550,301,650,274],650,490,-10,490])
    if (horror || genre === 'Drama' || d.name === 'house') {
      const x = 365 - 133 * u
      p.local(x, 171, 1, 0, () => {
        for (let i = 0; i < 4; i++) p.oval('#eeeeec40', 44 + i * 6 + sin(t * 4 + i) * 5, -34 - i * 14, 6 + i * 4)
      })
      house(p, d, x, 291, 1.03 + .19 * u, horror)
    } else if (!spare) {
      prop(p, d.name, t, item, 100 + 442 * u, 184 + 50 * sin(u * TAU), .86 + .2 * u, .19 * sin(t * 3))
    }
    for (let i = 0; i < 4; i++) {
      const x = mod(i * 397 - driftX * 3.9,1588) - 216
      const s = 1.28 + .68 * noise(id * 7 + i)
      const near = ease(abs(x - 320), 121, 310)
      conifer(p, d, x, 428, .58 + near * (s - .58), snow)
    }
    if (!spare && d.id === 8) snowShovels(p, 365 - 133 * u, t)
  }
  if (horror) {
    p.box(p.radial(320,211,401,'#06031900','#08031b05','#08031bcf'),0,0,640,480)
    rain(p, t)
  } else drift(p, d, t, snow)
  if (genre === 'Documentary' && !spare) {
    for (const k of [-1,1]) for (const j of [-1,1]) p.line(cream, 5, [320 + k * 261, 193 + j * 128, 320 + k * 261, 193 + j * 144, 320 + k * 231, 193 + j * 144])
    p.oval(redLight(t), 471, 81, 9)
    p.text('REC', 521, 82, 27, cream, 74, MONO, ink, 4)
  }
}

function redLight(t) {
  return mod(t, .89) < .54 ? '#ff324d' : '#922c40'
}

function city(p, d, t, u, spare) {
  p.wash(d.sky, d.horizon, '#ffec8e')
  p.oval(d.accent, 430 - d.seed * 244 - 16 * t, 147, 114)
  clouds(p, t * 2, d.id, '#ffdedc54')
  for (let j = 0; j < 2; j++) {
    const w = 63 + 44 * j
    for (let i = 0; i < 14; i++) {
      const n = d.id * 47 + i + j * 17
      const x = mod(i * w - t * (31 + 48 * j), w * 14) - w
      const y = 85 + j * 52 + noise(n) * 167
      p.box(j ? d.ink : d.sky, x, y, w + 1, 498 - y)
      p.box('#ffffff11', x + w * .72, y, w * .28, 490 - y)
      p.box(j ? d.ink : d.sky, x + 6, y - 11, w / 2, 13)
      p.line(d.ink, 4, [x + 29, y + 1, x + 29, y - 33])
      for (let k = 0; k < 12; k++) {
        const v = noise(n * 11 + k)
        p.box(v > .68 ? '#ffe397ac' : '#979bc24a', x + 7 + k % 3 * w / 4, y + 13 + floor(k / 3) * 22, w * .14, 10)
      }
    }
  }
  p.box('#332245', 0, 299, 640, 189)
  for (let i = 0; i < 6; i++) p.box(cream, mod(159 * i - t * 546, 954) - 147, 326, 97, 6)
  if (!spare && d.genre === 'Action') {
    speed(p, t, '#f7e0a767', 21)
    prop(p, d.name, t, d.item, 124 + 382 * u, 211 + sin(t * 4) * 12, 1.03, -.13 + .06 * sin(t * 4))
  }
  for (let i = 0; i < 5; i++) {
    const x = mod(i * 277 - 179 * t,1385) - 176
    p.line(d.ink, 10, [x,323, x,102,[x,58,x + 48,72]])
    p.oval(cream, x + 40,73,22,8)
    p.poly('#fff7c935', [x + 29,75,x + 53,75,x + 155,310,x - 29,310])
  }
  if (d.genre === 'Mystery') {
    rain(p, t, .36)
    if (!spare) {
      // A passing detective in silhouette catches the light.
      p.local(449 - u * 286, 213 + sin(t * 6) * 6, 1 + u * .23, 0, () => {
        const dark = '#0c0921'
        p.poly(dark, [-119,176, -109,64, -66,26, -95,-6, 59,-8, 52,36, 98,64, 129,194])
        p.poly('#444460',[-45,-62,58,-72,49,-8, -43,37, -44,12,-62,-1])
        p.poly(dark,[-52,-84,61,-101, 52,24, -13,45,-58,17, 12,-35])
        p.poly(dark,[-79,-81,-63,-142,36,-160,67,-107,119,-88,-133,-57])
        p.poly('#d1a461',[-73,-93,60,-117,64,-104,-76,-76])
        p.oval(cream,-28,-27,9,3)
        p.line('#44919f',5,[-106,97,-77,61,-53,56,-78,7])
      })
    }
  }
}

function space(p, d, t, u, spare) {
  p.wash(d.ink, d.sky, d.horizon)
  stars(p, t + 13 * d.id)
  const x = 189 + 336 * d.seed - 58 * u
  p.glow('#ed5cffad', x, 170, 207)
  p.local(x, 202, 1.1 + .38 * u, -.21, () => {
    p.oval(p.radial(-59, -68, 196, '#ffa269', '#cf4069', d.sky), 0, 0, 118, 118, '#d9778d', 3)
    for (let i = 0; i < 6; i++) {
      const y = -76 + 23 * i + sin(i * 7) * 11
      const r = Math.sqrt(118 ** 2 - y * y)
      p.line('#ffaaa849', 6 + i % 2 * 10, [-r, y, r, y])
    }
    p.line('#ffbf947a', 17, [-110,-34, [-238,-25,-226,39,-1,39], [200,39,250,-29,121,-32]])
    p.line('#ffcfa7', 4, [-122,-34, [-269,-25,-241,60,-1,59], [243,58,268,-20,130,-41]])
  })
  for (let i = 0; i < 11; i++) {
    const x = mod(i * 263 - 133 * t, 1046) - 232
    const y = noise(d.id + i * 7) * 423
    p.line('#99fbffac', 2, [x, y, x + 64, y - 22])
    p.star(cream, x, y, 6, 4, .21, t)
  }
  if (!spare) {
    const x = 525 - 424 * u, y = d.id === 17 ? 206 + 35 * sin(TAU * u) : 181 + 43 * sin(TAU * u)
    p.line('#31e9ff77', 13, [x,y, x + 196,y - 33])
    if (d.id === 17) openingSuitcase(p,d,t,x,y)
    else prop(p, d.name, t, d.item, x, y, .72 + .51 * u, -.2 + .3 * sin(t * 2))
  }
}

function stage(p, d, t, u, spare) {
  p.wash(d.ink, d.sky, d.horizon)
  p.oval('#ffffff30', 320, 347, 280, 63)
  for (let i = 0; i < 4; i++) {
    const x = i * 132 + 120 * sin(t * 2 + i * 3)
    p.poly(i % 2 ? '#fff7c239' : '#d4f7ff30', [i * 196,0, x - 117,363,x + 117,363])
  }
  for (const k of [-1, 1]) p.local(320, 0, k, 0, () => {
    const x = 177 + 59 * ease(t, 0, 1)
    p.poly('#9d1549', [x - 128,0, [x - 52,174,x,191], [200,250,165,475], 325,489,325,-9],d.ink,6)
    for (let j = 0; j < 4; j++) {
      const a = x + 27 * j + 5 * sin(t * 3 + j)
      p.line('#ef4756',14,[a - 94,4,[a - 39,146,a,190],[a - 28,266,a - 39,477]])
    }
    p.line(yellow, 18, [x - 10,195,326,177])
  }, 1)
  if (!spare) {
    const y = 211 - 89 * abs(sin(t * 2.77))
    p.oval('#100d397e', 320, 320, 91 + y * .04, 13)
    p.local((d.id === 27 ? 214 : 320) + 65 * cos(t * 2.77), y, 1 + .13 * u, sin(t * 4) * .21, () => {
      prop(p, d.name, t, d.item, 0, 0, 1.16)
    }, 1.11 - .29 * ease(y, 193, 211))
    if (d.id === 27) heckler(p, d, t, u)
  }
  flecks(p, t + d.id, [cream, yellow, '#ff9093', mint], spare ? 17 : 41)
}

function stadium(p, d, t, u, spare) {
  p.wash(d.ink, d.sky, d.horizon)
  for (const k of [-1, 1]) {
    const x = 320 + k * 203
    p.line(d.ink, 9, [x, 200, x, 50])
    p.round(d.ink, x - 66, 22, 132, 57, 7)
    for (let j = 0; j < 12; j++) p.oval(cream, x - 51 + j % 6 * 20, 39 + floor(j / 6) * 21, 8)
    p.glow('#ffe4ab93', x, 44, 117)
    p.poly('#ffffdd27', [x - 55,65,x + 55,65,x - k * 184,305,x - k * 443,305])
  }
  p.box(d.sky, 0, 160, 640, 140)
  for (let i = 0; i < 115; i++) {
    const y = 162 + floor(i / 23) * 22
    const x = i % 23 * 30 - mod(t * 15, 30)
    p.oval(i % 3 ? d.ink : '#75bbe3', x, y + sin(t * 9 + i) * 5, 10, 11)
    p.box(i % 4 ? '#b1caee' : hot, x - 4, y - 2, 7, 5)
  }
  p.box(d.ink, 0, 267, 640, 35)
  p.box(d.accent, 0, 267, 640, 5)
  p.box('#46b59a',0,302,640,188)
  for (let i = 0; i < 12; i++) {
    const x = mod(i * 153 - t * 109,1836) - 458
    p.line(cream, 5, [x,303,2 * x - 320,480])
  }
  if (!spare) {
    p.round(d.ink, 210, 16, 220, 62, 9, d.accent, 4)
    p.text('00:0' + (6 - Math.min(6, floor(t))), 320, 47, 39, cream, 196, MONO)
    const x = 93 + 464 * u, y = 245 - 69 * abs(sin(t * 1.82))
    p.oval('#11172570', x, 321, 63, 12)
    prop(p, d.name, t, d.item, x, y, .84 + .19 * u, .23 * sin(t * 3))
  }
}

function status(p, d, text, right) {
  p.round(d.ink, 41, 29, 555, 47, 7, mint, 3)
  for (let i = 0; i < 4; i++) {
    p.local(85 + i * 44, 53, 1, 0, () => {
      p.poly(i === 3 ? d.sky : hot, [-16,-9, -8,-15, 0,-8, 8,-15, 16,-9, 16,-1, 0,14, -16,-1], cream, 2)
    })
  }
  p.text(text, 338, 54, 20, cream, 150, PIXEL)
  p.text(right, 505, 54, 21, yellow, 155, PIXEL)
}

function platform(p, d, t, u, spare) {
  p.wash(d.sky, d.horizon, '#ffbf6f')
  p.oval(yellow, 432 - u * 129, 172, 95)
  clouds(p, t, d.id, '#fffad945')
  for (let i = 0; i < 14; i++) {
    const x = mod(i * 86 - t * 67, 1204) - 103
    const h = 60 + 146 * noise(d.id * 71 + i)
    p.round(d.sky, x, 333 - h, 105, h + 3, 24, d.ink, 5)
    p.box('#fff4d348', x + 12, 366 - h, 8, 38)
  }
  const jump = mod(t * .82, 1)
  for (let i = 0; i < 14; i++) {
    const x = mod(i * 71 - t * .82 * 284, 994) - 122
    p.box(d.ink, x, 315, 72, 180)
    p.box('#4899b6', x, 315, 71, 14, d.ink)
    p.box(mint, x + 6, 321, 61, 5)
    p.box('#382882', x + 6, 336, 59, 53)
    p.line('#7662d6', 5, [x + 9,371,x + 44,341])
  }
  if (spare) return
  const x = 229, y = 264 - 124 * sin(jump * PI)
  for (let i = 0; i < 3; i++) {
    const bx = x + 284 * (i + .5 - jump)
    p.poly(hot, [bx - 37,314,bx,253,bx + 36,314], d.ink, 6)
    p.poly(cream, [bx - 17,297,bx,262,bx,288])
    if (i > 0 || jump < .5) p.star(yellow, bx, 137, 31, 5, .54, t * 2, d.ink, 5)
    else if (jump < .86) p.text('+100', bx, 148 - (jump - .5) * 94, 22, yellow, 150, PIXEL, d.ink, 6)
  }
  p.oval('#07134d89', x, 312, 55, 9)
  if (d.id === 19) {
    for (let i = 0; i < 22; i++) {
      const f = mod(i / 22 + t * 2.9,1)
      p.oval(i % 2 ? '#f8da92' : '#a94825',x - 179 * f,y + 41 + 44 * f + 13 * sin(i + t * 4),17 - 9 * f)
    }
  }
  if (d.id === 30) flecks(p,t,[cream,'#fff5bb'],35)
  prop(p, d.name, t, d.item, x, y, .52, jump * TAU)
  status(p, d, '1P ' + String((d.id % 9 + floor(t * .82 + .5)) * 100).padStart(5,'0'), 'ROUND ' + (1 + d.id % 9))
}

function board(p, d, t, u, spare) {
  p.wash(d.ink, d.sky, d.horizon)
  const path = [[0,2],[1,2],[1,1],[2,1],[3,1],[3,0],[4,0]]
  const progress = Math.min(.9999, u) * (path.length - 1)
  const ix = floor(progress)
  const dx = sin(t * 1.1) * 16
  const project = (x, y) => [301 + dx + (x - y) * 64, 156 + (x + y) * 25]
  // Draw by depth so the raised tiles overlap in the same order as a board.
  for (let depth = 0; depth < 9; depth++) {
    for (let i = 0; i <= 4; i++) {
      const j = depth - i
      if (j < 0 || j > 4) continue
      const [x, y] = project(i, j)
      const n = d.id * 173 + 5 * j + i
      const route = path.findIndex(([a, b]) => a === i && b === j)
      const water = route < 0 && noise(n) > .68
      const color = route >= 0 && route <= ix ? '#f4bd4c' : water ? '#2e8be3' : i % 2 === j % 2 ? '#76c669' : '#43be88'
      p.poly(water ? '#15489e' : '#226775', [x - 64,y, x,y - 32, x + 64,y, x + 64,y + 34,x,y + 67,x - 64,y + 34], d.ink, 4)
      p.poly(color, [x - 64,y, x,y - 32, x + 64,y, x,y + 32], d.ink, 4)
      if (route < 0 && !water && noise(n * 31) > .5) {
        p.box(d.ink, x - 4,y - 20,8,23)
        p.oval('#118671',x,y - 27,18,22,d.ink,4)
        p.oval('#a4e792',x + 4,y - 36,7)
      } else if (water) p.line('#77e4ed',4,[x - 25,y, x + 11,y + 8])
    }
  }
  if (spare) return
  const [a,b] = project(...path[ix]), [c,e] = project(...path[ix + 1])
  const f = ease(progress - ix, .18, .84)
  const x = mix(a,c,f), y = mix(b,e,f)
  p.oval('#0b285cd6',x,y,34,10)
  const piece = y - 48 - 33 * sin(f * PI)
  prop(p,d.name,t,d.item,x,piece,.47,.1 * sin(t * 5))
  if (d.id === 11) prop(p,'letter',t,d.item,x + 14,piece + 32,.23,-.1)
  const [fx,fy] = project(4,0)
  if (u < .83) {
    p.line(d.ink,6,[fx,fy,fx,fy - 90])
    p.poly(hot,[fx,fy - 90,fx - 40,fy - 73 + 5 * sin(t * 5),fx,fy - 50],d.ink)
  }
  status(p, d, 'TURN ' + String(ix + 1).padStart(2,'0'), d.id === 24 ? 'ANT COLONY' : '1P READY')
}

function evidence(p, d, t, u) {
  const { poly, line, box, oval } = p
  p.wash(d.sky, d.ink)
  for (let i = 0; i < 6; i++) {
    const x = (i % 3) * 284 + 42 - 31 * u
    const y = floor(i / 3) * 268 + 71
    p.local(x, y, 1, .24 * sin(i * 4), () => {
      box('#ffe7ae',-104,-106,208,221,d.ink,6)
      box('#755658',-84,-77,168,29)
      for (let j = 0; j < 7; j++) box('#b78865',-81,-31 + 17 * j,62 + noise(j + i) * 96,7)
    })
    line(hot,5,[x,y - 88,320 + 211 * sin(i),198 + 201 * cos(i)])
    oval(hot,x,y - 88,12,12,d.ink)
  }
  const x = 320 + 97 * sin(t * 1.43), y = 174 + 27 * cos(t * 2)
  p.local(x,y,1,.3 + .16 * sin(t),() => {
    line(d.ink,58,[91,84,239,208])
    line('#a45e4e',39,[91,84,239,208])
    oval(d.ink,0,0,143,143,cream,6)
    oval('#304459',0,0,122,122,d.accent,7)
    prop(p, d.name, t, d.item, 0, 0, .93 + .14 * u, -.29)
    poly('#e9fafd3c',[-102,-55,-31,-108,30,-108,-75,83,-96,53,-25,-82])
  })
}

function atlas(p, d, t, u) {
  p.wash('#e5a449','#ffe1a3','#bf6c3c')
  for (let i = 0; i < 15; i++) {
    const x = i * 59 - 29 - u * 37
    p.line('#91613b7d',2,[x,0,x + 36,480])
    p.line('#91613b7d',2,[0,i * 51,640,i * 51 - 24])
  }
  for (let i = 0; i < 6; i++) {
    const x = cos(i) * 321 + 302 - 49 * u, y = 191 + 155 * sin(i)
    p.local(x,y,.91,cos(i) * 2.8,() => {
      p.poly('#af8745', [-79,-70, [-84,-116,29,-77,73,-2], [86,68,46,25,9,57], [-40,87,-114,22,-68,-7]], '#845632', 4)
      p.poly('#59434a', [-25,15,-3,-38,20,10,31,-9,58,19])
      p.line(cream,4,[-11,-20,-2,-35,6,-19])
    })
  }
  const point = v => [10 + 555 * v, 191 - 111 * sin(v * TAU + d.seed)]
  for (let i = 0; i < u * 36; i++) p.line('#a22334',6,[...point(i / 36), ...point((i + .52) / 36)])
  const [x,y] = point(.13 + u * .77)
  p.oval('#5533535d', x, y + 56, 69, 14)
  prop(p,d.name,t,d.item,x,y,.71,.14 * sin(t * 2))
  prop(p,'compass',t,d.item,493,95,.64,.2)
}

function instant(p, d, t, u) {
  p.wash(d.ink,d.sky,d.horizon)
  for (let i = 0; i < 12; i++) {
    const x = mod(i * 159 + 71 * t,914) - 137
    p.glow(d.accent + '46',x,noise(i + 1) * 477,62 + noise(i) * 94)
  }
  p.local(320,191,1 + u * .09,.115 - u * .21,() => {
    for (const k of [-1,1]) p.local(k * 89,17,.86,k * .23, () => {
      p.box('#e3debe',-155,-155,310,326,d.ink,5)
      p.box(d.sky,-140,-136,280,250)
    })
    p.box(cream,-158,-152,316,317,d.ink,7)
    p.box(d.ink,-142,-136,284,248)
    p.glow(d.horizon + 'd1',0,-16,177)
    prop(p,d.name,t,d.item,0,-13,.97 + sin(t * 2) * .061,.08 * cos(t))
    p.text(String(d.item.year || ''),0,136,29,d.ink,190,MONO)
    p.box('#ffe9abc1',-53,-170,106,38)
  })
}

function balloons(p, d, t) {
  p.wash('#2185eb','#7be8df','#ffdf79')
  clouds(p, t, d.id, '#fff7ddc2')
  for (let i = 0; i < 12; i++) {
    const x = i * 67 - 60 + 24 * sin(i + 3 * t)
    const y = 448 - mod(117 * t + noise(i * d.id) * 707, 744)
    p.line(d.ink, 2, [x,y,x + 15,y + 97])
    p.oval([hot, yellow, mint, '#b557cb'][i % 4],x,y,32,42,d.ink,4)
    p.oval(cream,x - 11,y - 19,7,11)
  }
  p.local(319 + cos(t * 2) * 62, 212 + sin(t * 3) * 27, 1, .1 * sin(t), () => {
    for (const k of [-1,1]) {
      p.line(d.ink,5,[0,0, k * 82,-116])
      p.oval(k > 0 ? hot : yellow,k * 87,-127,46,56,d.ink,5)
      p.oval(cream,k * 87 - 23,-149,11,15)
    }
    prop(p,d.name,t,d.item,0,10,1.14)
  })
}

function locker(p, d, t, u) {
  p.wash('#28122d',d.horizon,d.ink)
  const x = 320 - 77 * sin(t * 1.2)
  p.oval('#fe5a5e',x,189,167)
  for (let i = 0; i < 12; i++) {
    const a = i * TAU / 12
    const x0 = x + cos(a) * 221, y0 = 187 + 237 * sin(a)
    p.line('#280722',4,[x0,y0,x + 178 * cos(a + .08),187 + 166 * sin(a + .08), x + 157 * cos(a + .06),187 + 142 * sin(a + .06)])
  }
  p.oval(d.ink,x,183,151,151,'#cf153d',9)
  p.glow('#fc24568b',x,180,139)
  prop(p, d.name, t, d.item, x, 187, 1.01 + .41 * u, .11 * sin(t * 3))
  for (let i = 0; i < 7; i++) {
    const k = i % 2 ? 1 : -1
    const offset = 378 + noise(d.id + i) * 179 - 136 * u
    p.poly(d.ink,[x + k * offset,450, x + k * (offset - 13),247, x + k * (offset - 55),168 + sin(t * 3 + i) * 45, x + k * (offset + 53),207, x + k * (offset + 81),461])
  }
  p.box(p.radial(x,184,391,'#0c061600','#0c061600','#050315d9'),0,0,640,480)
}

function power(p, d, t, u) {
  const x = 320 + 54 * cos(t * 2), y = 165 + 13 * sin(t * 3)
  p.wash(d.sky,d.horizon,d.ink)
  if (d.genre === 'Sci-Fi') stars(p,t * 4)
  else rays(p,x,y,d.ink + '53',24,.22 * t)
  if (d.game) {
    for (let i = 0; i < 18; i++) {
      const a = t + TAU * i / 18
      p.star(i % 3 ? d.accent : cream,x + 215 * cos(a), y + 144 * sin(a), 8 + wave(i + t * 6) * 10, 5, .51, a, d.ink, 3)
    }
    p.star(d.accent,x,y,132,12,.86,t * .44,d.ink,7)
    p.oval(d.sky,x,y,109,109,d.ink,6)
    prop(p,d.name,t,d.item,x,y,.91 + .13 * wave(t * 4),.08 * sin(t * 3))
    p.round(d.ink, d.genre === 'Strategy' ? 115 : 212, 302, d.genre === 'Strategy' ? 410 : 216, 48, 6)
    p.text(d.genre === 'Strategy' ? 'MOVE COMPLETE' : 'BONUS!',320,328,27,cream,466,PIXEL,d.ink,7)
    return
  }
  if (d.genre === 'Action' || d.genre === 'Sports') speed(p,t,'#fffbbf6a',29)
  for (let i = 0; i < 3; i++) {
    const r = 107 + mod(t * 97 + i * 84,249)
    p.oval(null,x,y,r,r,d.accent + '76',5)
  }
  prop(p,d.name,t,d.item,x,y,1.11 + .35 * u,.25 * cos(t))
  if (d.genre === 'Comedy') flecks(p,t,[yellow,cream,'#ff7b49'],47)
}

export function setting(p, d, t, u, spare) {
  if (!spare && counterShots[d.id]) return counterShots[d.id](p, d, t, u)
  switch (d.genre) {
    case 'Sci-Fi': return space(p,d,t,u,spare)
    case 'Arcade': return platform(p,d,t,u,spare)
    case 'Strategy': return board(p,d,t,u,spare)
    case 'Sports': return stadium(p,d,t,u,spare)
    case 'Mystery': return city(p,d,t,u,spare)
    case 'Comedy': return stage(p,d,t,u,spare)
    case 'Action':
      if (d.name !== 'boat' && d.name !== 'drop') return city(p,d,t,u,spare)
      break
  }
  landscape(p,d,t,u,spare)
}

export function insert(p, d, t, u) {
  if (d.game && (d.genre === 'Arcade' || d.genre === 'Strategy')) return power(p,d,t,u)
  switch (d.genre) {
    case 'Mystery': return evidence(p,d,t,u)
    case 'Adventure': return atlas(p,d,t,u)
    case 'Horror': return locker(p,d,t,u)
    case 'Family': return balloons(p,d,t)
    case 'Drama':
    case 'Documentary': return instant(p,d,t,u)
    default: return power(p,d,t,u)
  }
}
