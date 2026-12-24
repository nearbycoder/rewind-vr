import { Cartridge, clamp, dt, repeat } from './cartridge.js'
import { gold, hud, ink, mint, oval, paper, poly, popup, rect, red, sparkle, text } from './ink.js'

const finish = 3660
const jumpFrames = 50
const cyan = '#54f5fb'
const pink = '#ff5299'
const plum = '#331451'
const black = '#120e2c'
const horizon = 96
const laneWidth = 84

// Traffic rows are measured in metres. A barrier can be jumped, a truck cannot.
// Even the double-truck patterns leave one clear lane.
function track(game) {
  const rows = [{ at: 47, lanes: ['', 'tape', ''] }]
  let at = 144
  for (let i = 0; at < finish - 100; i++) {
    const clear = Math.floor(game.random() * 3)
    const lanes = ['', '', '']
    if (i === 0) lanes.splice(0, 3, 'tape', 'rail', '')
    else if (i % 6 === 2) lanes.fill('rail')
    else {
      lanes[clear] = 'tape'
      lanes[(clear + 1) % 3] = i % 3 === 0 ? 'truck' : 'rail'
      if (i > 4 || game.random() < 0.35) lanes[(clear + 2) % 3] = i % 4 ? 'rail' : 'truck'
    }
    rows.push({ at, lanes })
    at += 103 - Math.min(i * 0.6, 24)
  }
  return rows
}

export class Midnight extends Cartridge {
  static info = {
    id: 'midnight-drop',
    title: 'Midnight Drop',
    instructions: 'Left/right steer. Action jumps striped rails. Avoid trucks. Tapes boost speed.',
  }

  constructor(seed) {
    super(seed)
    this.rows = track(this)
    this.row = 0
    this.distance = 0
    this.lane = 0
    this.x = 0
    this.jump = 0
    this.buffer = 0
    this.chain = 0
    this.speed = 64
    this.drag = 0
    this.boost = 0
    this.impact = 0
  }

  get altitude() {
    const t = this.jump / jumpFrames
    return 4 * t * (1 - t)
  }

  update(k) {
    if (this.impact > 0) this.impact--
    if (this.boost > 0) this.boost--
    const turn = +repeat(k.right, 19, 14) - repeat(k.left, 19, 14)
    if (turn) {
      this.lane = clamp(this.lane + turn, -1, 1)
      this.cue = 'move'
    }
    this.x += clamp(this.lane - this.x, -0.12, 0.12)

    if (k.action === 1) this.buffer = 10
    if (this.jump > 0) this.jump--
    if (!this.jump && this.buffer) {
      this.jump = jumpFrames
      this.buffer = 0
      this.cue = 'action'
    }
    if (this.buffer > 0) this.buffer--

    this.drag = Math.max(0, this.drag - 17 * dt)
    this.speed = 64 + 12 * this.distance / finish - this.drag + (this.boost ? 12 : 0)
    this.distance += this.speed * dt
    const row = this.rows[this.row]
    if (row && this.distance >= row.at) {
      this.row++
      const item = row.lanes[Math.round(this.x) + 1]
      if (item === 'truck' || (item === 'rail' && this.altitude < 0.33)) {
        this.impact = 30
        this.drag = 54
        this.boost = 0
        this.chain = 0
        this.cue = 'hit'
      } else if (item === 'tape') {
        this.chain = Math.min(this.chain + 1, 5)
        this.score += 100 * this.chain
        this.boost = 78
        this.cue = this.chain > 2 ? 'bonus' : 'coin'
      } else {
        this.score += item === 'rail' ? 100 : 25
        if (item === 'rail') this.cue = 'bonus'
      }
    }
    if (this.distance >= finish) {
      this.distance = finish
      this.finish(true)
    }
  }

  paint(c) {
    const d = this.distance
    const bend = 46 * Math.sin(d / 205) + 15 * Math.sin(d / 77)
    const side = -this.x * 13
    const carX = 160 + side + this.x * laneWidth
    const night = Math.round(64 * d / finish)
    skyline(c, d, bend, night)
    highway(c, d, bend, side)

    for (let i = Math.floor((d + 310) / 53); i >= Math.floor(d / 53); i--) {
      const z = i * 53 - d
      if (z < -6) continue
      const s = 32 / (32 + z)
      const x = center(s, bend, side)
      const y = horizon + 105 * s
      const offset = 160 * s
      if (i % 6 === 3) billboard(c, x + offset, y, s, i % 12 === 3 ? '24 HR' : 'OPEN')
      else palm(c, x + offset, y, s)
      if (i % 5 === 1) billboard(c, x - offset, y, s, i % 10 === 1 ? 'VHS' : 'RENT')
      else palm(c, x - offset, y, s)
    }

    if (d > finish - 270) {
      const s = 32 / (32 + finish - d)
      const cx = center(s, bend, side)
      const y = horizon + 105 * s
      rect(c, cx - 112 * s, y - 95 * s, 224 * s, 24 * s, mint)
      for (const sign of [-1, 1]) rect(c, cx + sign * 111 * s, y - 94 * s, 5 * s, 94 * s, mint)
      text(c, 'NIGHT DROP', cx, y - 76 * s, ink, Math.max(5, Math.round(21 * s)), 'center', 'sign')
    }

    for (let i = Math.min(this.row + 3, this.rows.length - 1); i >= this.row; i--) {
      const row = this.rows[i]
      const z = row.at - d
      if (z > 290) continue
      const s = 32 / (32 + z)
      const y = Math.round(horizon + 105 * s)
      for (let lane = -1; lane <= 1; lane++) {
        const item = row.lanes[lane + 1]
        const x = Math.round(center(s, bend, side) + lane * laneWidth * s)
        if (item === 'truck') truck(c, x, y, s)
        if (item === 'rail') rail(c, x, y, s, this.frame)
        if (item === 'tape') tape(c, x, y, s, this.frame)
      }
    }

    const jump = Math.round(this.altitude * 49)
    const shake = this.impact ? Math.round(Math.sin(this.frame * 1.9) * this.impact / 7) : 0
    const carY = 202 - jump + (this.frame % 12 > 6 ? 1 : 0)
    oval(c, carX, 201, 34 - jump * 0.16, 6, '#0d0929')
    if (this.boost && jump < 10) {
      for (const dir of [-1, 1]) {
        const x = carX + dir * 21
        poly(c, cyan, x - 4, 197, x + 3, 197, x + dir * 8, 221)
        poly(c, paper, x - 2, 197, x + 2, 197, x + dir * 5, 211)
      }
    }
    courier(c, Math.round(carX) + shake, carY, this.lane - this.x, this.impact, this.frame)

    const next = this.rows[this.row]
    if (this.impact > 6) popup(c, 'OUCH!', carX, carY - 47, red)
    else if (next && next.at - d < this.speed * 0.71 && next.lanes.every(item => item === 'rail') && !this.jump) {
      popup(c, 'JUMP!', carX, carY - 51, gold)
    } else if (this.boost > 50) popup(c, '+' + this.chain * 100, carX, carY - 45, mint)

    hud(c, this, Math.ceil(finish - d) + ' M TO GO', cyan, black)
    rect(c, 0, 221, 320, 19, black)
    rect(c, 0, 221, 320, 1, pink)
    text(c, Math.round(this.speed * 3.6) + ' KM/H', 7, 235, this.boost ? cyan : paper)
    rect(c, 83, 229, 151, 4, '#472977')
    rect(c, 83, 229, 151 * d / finish, 4, pink)
    const marker = Math.round(83 + 151 * d / finish)
    poly(c, gold, marker - 3, 226, marker + 5, 231, marker - 3, 236)
    text(c, 'COMBO x' + this.chain, 313, 235, this.chain ? mint : paper, 8, 'right')
  }
}

// The road and props use the same projection, so the wheels meet each lane even
// in a curve. The top of the asphalt is far away, not another collision plane.
function center(s, bend, side) {
  return 160 + bend * (1 - s) ** 2 + side * s
}

const skies = [
  ['#542293', '#8e329e', '#ce4093', '#f05b8a', '#ff8275', '#ffad6e', '#af4389'],
  ['#331963', '#572080', '#81279f', '#b13299', '#d44b94', '#eb7198', '#7d3490'],
  ['#151447', '#25206c', '#342c85', '#47399d', '#7049ae', '#9251b0', '#593580'],
]

// Pre-mix the sky bands once. Dusk then follows distance without jumps between acts.
const dusk = Array.from({ length: 65 }, (_, i) => {
  const phase = i < 32 ? 0 : 1
  const fraction = i / 32 - phase
  return skies[phase].map((color, j) => {
    const target = skies[phase + 1][j]
    return '#' + [1, 3, 5].map(offset => {
      const a = parseInt(color.slice(offset, offset + 2), 16)
      const b = parseInt(target.slice(offset, offset + 2), 16)
      return Math.round(a + (b - a) * fraction).toString(16).padStart(2, '0')
    }).join('')
  })
})

function skyline(c, d, bend, night) {
  const sky = dusk[night]
  for (let i = 0; i < 6; i++) rect(c, 0, 18 + i * 13, 320, 13, sky[i])
  for (let i = 0; i < 29; i++) {
    const x = (i * 73 + 32) % 320
    const y = 23 + (i * 41) % 47
    if (i % 7 === 0) sparkle(c, x, y, '#ffbccc', 2)
    else rect(c, x, y, 1, 1, paper)
  }

  // A segmented sun setting over the bay.
  const sx = Math.round(161 + bend * 0.3)
  const sy = 62 + Math.round(night * 0.28)
  const colors = ['#fff3aa', '#ffdf78', '#ffbf64', '#ff9962', '#ff6c73']
  for (let y = -31; y < 31; y++) {
    if (y > 0 && y % 6 < 1 + Math.floor(y / 12)) continue
    const w = Math.round(Math.sqrt(31 * 31 - y * y))
    rect(c, sx - w, sy + y, w * 2, 1, colors[Math.floor((y + 31) / 13)])
  }
  for (let i = 0; i < 10; i++) {
    const x = (i * 87 - d / 15 + 500) % 410 - 50
    const y = 49 + i * 17 % 28
    rect(c, x, y, 24 + i, 2, '#ffb0aa82')
    rect(c, x + 12, y - 2, 26, 2, '#ffb0aa82')
  }
  for (let i = -1; i < 10; i++) {
    const x = i * 42 + bend * 0.2
    const y = 72 + Math.sin(i * 2.1) * 11
    poly(c, sky[6], x - 37, 94, x, y, x + 35, 95)
    poly(c, '#52257588', x, y, x + 15, 95, x + 35, 95)
  }
  for (let i = -2; i < 28; i++) {
    const x = Math.round(i * 13 + bend * 0.35)
    if (Math.abs(x - sx) < 52) continue
    const h = 10 + (i * i * 17 + i * 3) % 30
    rect(c, x, 94 - h, 12, h, plum)
    rect(c, x, 94 - h, 2, h, '#673180')
    if (i % 3 === 0) {
      rect(c, x + 4, 86 - h, 1, 9, black)
      rect(c, x + 4, 86 - h, 1, 1, pink)
    }
    for (let j = 4; j < h; j += 6) {
      rect(c, x + 3, 94 - j, 3, 2, (i + j) % 4 === 0 ? gold : '#9b49a9')
      if (i % 2) rect(c, x + 8, 94 - j, 2, 2, cyan)
    }
  }
  rect(c, 0, 91, 320, 5, '#5b329c')
  rect(c, sx - 55, 91, 110, 1, '#ffb7a4')
  rect(c, sx - 38, 93, 66, 2, '#ff8195')
}

function highway(c, d, bend, side) {
  rect(c, 0, horizon, 320, 126, '#491d65')
  for (let i = 0; i < 7; i++) {
    for (const dir of [-1, 1]) {
      const foot = 160 + (171 + 60 * i) * dir + side
      poly(c, '#912e7f', 160 + bend, horizon, foot, 222, foot + dir * 3, 222)
    }
  }
  for (let y = horizon; y < 222; y++) {
    const t = Math.max((y - horizon) / 105, 0.01)
    const world = 32 / t - 32 + d
    const x = Math.round(center(t, bend, side))
    const w = Math.max(2, Math.round(129 * t))
    if (world % 17 < 0.8) rect(c, 0, y, 320, 1, '#ac3977')
    rect(c, x - w - 13 * t, y, 2 * w + 26 * t, 1, world % 16 < 8 ? '#f76b8e' : '#ffd3b2')
    rect(c, x - w - 3, y, 2 * w + 6, 1, '#221542')
    rect(c, x - w, y, 2 * w, 1, world % 30 < 15 ? '#382356' : '#352151')
    for (const dir of [-1, 1]) {
      rect(c, x + dir * (w - 1), y, Math.max(1, 3 * t), 1, '#e95ba4')
      if (world % 20 < 11) rect(c, x + dir * 42 * t - 1, y, Math.max(1, 3 * t), 1, '#c4b7fa')
    }
  }
}

function palm(c, x, y, s) {
  const h = 95 * s
  const w = 39 * s
  const top = y - h
  oval(c, x, y, 14 * s, 3 * s, plum)
  rect(c, x - 3 * s, top, 6 * s, h, plum)
  rect(c, x - 3 * s, top, Math.max(1, s), h, pink)
  rect(c, x - 6 * s, y - 9 * s, 12 * s, 9 * s, black)
  rect(c, x - 6 * s, y - 8 * s, 12 * s, 2 * s, pink)
  for (const dir of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const dx = dir * w * (i === 1 ? 1 : 0.77)
      const dy = (i - 1) * w * 0.59
      poly(c, black, x, top, x + dx * 0.4, top + dy - w * 0.19, x + dx * 0.64, top + dy - w * 0.23,
        x + dx * 0.87, top + dy - w * 0.1, x + dx, top + dy + w * 0.25,
        x + dx * 0.77, top + dy + w * 0.05, x + dx * 0.78, top + dy + w * 0.19,
        x + dx * 0.57, top + dy, x + dx * 0.5, top + dy + w * 0.14)
    }
  }
}

function billboard(c, x, y, s, word) {
  rect(c, x - 3 * s, y - 70 * s, 6 * s, 70 * s, ink)
  rect(c, x - 29 * s, y - 88 * s, 58 * s, 35 * s, pink)
  rect(c, x - 26 * s, y - 85 * s, 52 * s, 29 * s, black)
  if (s > 0.23) text(c, word, x, y - 63 * s, gold, Math.round(22 * s), 'center', 'sign')
  else rect(c, x - 15 * s, y - 73 * s, 30 * s, 2, gold)
}

function rail(c, x, y, s, frame) {
  const w = Math.round(35 * s)
  for (const dir of [-1, 1]) {
    const leg = x + dir * Math.round(25 * s)
    rect(c, leg - 3 * s, y - 22 * s, 6 * s, 22 * s, ink)
    rect(c, leg - 3 * s, y - 24 * s, 6 * s, 5 * s, frame % 30 < 15 ? red : gold)
  }
  rect(c, x - w - 1, y - 20 * s, w * 2 + 2, 16 * s, ink)
  rect(c, x - w, y - 18 * s, w * 2, 12 * s, gold)
  for (let i = 0; i < 4; i++) {
    const left = x - w + i * w / 2
    poly(c, ink, left, y - 6 * s, left + w * 0.23, y - 18 * s, left + w * 0.44, y - 18 * s,
      left + w * 0.21, y - 6 * s)
  }
}

function truck(c, x, y, s) {
  const r = (dx, dy, w, h, color) => rect(c, x + dx * s, y + dy * s, w * s, h * s, color)
  r(-29, -58, 58, 55, black)
  r(-27, -56, 54, 45, '#ec335b')
  r(-25, -54, 50, 41, '#8a254f')
  r(-23, -52, 46, 37, red)
  r(-22, -51, 44, 2, '#ff9a92')
  for (const dir of [-1, 1]) {
    r(dir * 20 - 5, -11, 10, 11, black)
    r(dir * 22 - 4, -10, 8, 4, '#ff926b')
    const corner = 13 * dir
    poly(c, paper, x + (corner - 4) * s, y - 46 * s, x + (corner + 4) * s, y - 46 * s,
      x + (4 - corner) * s, y - 21 * s, x + (-4 - corner) * s, y - 21 * s)
  }
  r(-16, -10, 32, 3, '#b897b7')
}

function tape(c, x, y, s, frame) {
  const bob = Math.sin(frame / 8) * 3
  const top = y - (37 + bob) * s
  oval(c, x, y, Math.max(2, 21 * s), Math.max(1, 4 * s), '#159eaa')
  rect(c, x - 22 * s, top, 44 * s, 27 * s, mint)
  rect(c, x - 19 * s, top + 3 * s, 38 * s, 21 * s, '#194773')
  rect(c, x - 16 * s, top + 5 * s, 32 * s, 4 * s, paper)
  rect(c, x - 15 * s, top + 12 * s, 30 * s, 8 * s, cyan)
  for (const dir of [-1, 1]) rect(c, x + (dir * 10 - 2) * s, top + 14 * s, 5 * s, 5 * s, black)
  sparkle(c, x + 20 * s, top, mint, 2)
}

function courier(c, x, y, steer, impact, frame) {
  const r = (dx, dy, w, h, color) => rect(c, x + dx, y + dy, w, h, color)
  const sun = impact && frame % 6 < 3 ? paper : '#ffba3f'
  const orange = '#ed6540'
  for (const dir of [-1, 1]) {
    const wheel = dir * 24 - 6
    r(wheel, -15, 12, 16, black)
    for (let i = frame % 4; i < 14; i += 4) r(wheel + 2, -14 + i, 8, 1, '#584074')
  }
  const skew = Math.round(steer * 5)
  r(-34, -20, 68, 15, black)
  r(-32, -24, 64, 8, black)
  r(-31, -22, 62, 9, orange)
  r(-23 + skew, -32, 46, 14, black)
  r(-19 + skew, -35, 38, 10, black)
  r(-25 + skew, -28, 50, 10, sun)
  r(-21 + skew, -31, 42, 13, sun)
  r(-18 + skew, -33, 36, 2, '#fff2a3')
  r(-19 + skew, -30, 38, 10, '#392258')
  r(-21 + skew, -25, 42, 5, '#392258')
  r(-17 + skew, -29, 34, 2, '#81549a')
  for (const dx of [-12, 0, 5]) {
    poly(c, '#617ab3', x + dx + skew, y - 28, x + dx + 4 + skew, y - 28,
      x + dx - 2 + skew, y - 21, x + dx - 6 + skew, y - 21)
  }
  r(-31, -19, 62, 13, sun)
  r(-31, -13, 62, 6, orange)
  r(-30, -15, 60, 7, black)
  r(-32, -8, 64, 3, '#9e4e67')
  r(-28, -6, 56, 3, '#48284d')
  for (const dir of [-1, 1]) {
    const left = dir * 22 - 7
    r(left, -14, 14, 5, red)
    r(left + 1, -14, 12, 2, '#ffba9a')
    r(left + 4, -14, 1, 5, '#831b50')
    r(left + 9, -14, 1, 5, '#831b50')
    r(left + 2, -5, 10, 3, black)
    r(left + 3, -4, 8, 2, orange)
    r(dir * 32 - 3, -25, 6, 4, black)
    r(dir * 32 - 2, -25, 4, 2, sun)
    r(dir * 20 - 2, -22, 4, 5, black)
  }
  r(-30, -23, 60, 4, black)
  r(-29, -23, 58, 2, '#fff0a4')
  r(-8, -13, 16, 7, '#ffeaa1')
  r(-5, -11, 10, 2, ink)
  r(-13, -18, 26, 2, paper)
}
