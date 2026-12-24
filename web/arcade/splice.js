import { Cartridge, clamp, repeat } from './cartridge.js'
import { gold, hud, ink, mint, oval, paper, poly, rect, red, sparkle, text } from './ink.js'

// Clockwise port bits, starting at twelve o'clock.
const U = 1, R = 2, D = 4, L = 8
const delta = { [U]: [0, -1], [R]: [1, 0], [D]: [0, 1], [L]: [-1, 0] }
const opposite = { [U]: D, [R]: L, [D]: U, [L]: R }
const turn = ports => ((ports << 1) & 15) | (ports >> 3)

// A solved walk, then a seed-dependent reflection and scramble. The walk is
// only used to make a playable board and offer a hint, never to judge a splice.
const boards = [
  { width: 3, height: 3, inlet: 1, route: 'RR', size: 42 },
  { width: 4, height: 3, inlet: 2, route: 'RUURR', size: 38 },
  { width: 4, height: 4, inlet: 0, route: 'RDRDDRU', size: 32 },
  { width: 5, height: 4, inlet: 1, route: 'DRRUURDDDR', size: 32 },
  { width: 5, height: 4, inlet: 3, route: 'UURDRUURRDDLDR', size: 32 },
]

const slate = '#34475d'
const deep = '#131b30'
const metal = '#88a0b2'
const dim = '#485d73'
const amber = '#f09a3d'
const hot = '#fff39a'

export class Splice extends Cartridge {
  static info = {
    id: 'splice-shift',
    title: 'Splice Shift',
    instructions: 'Move the cursor. Action turns a guide. Connect both reels on 5 decks.',
  }

  constructor(seed) {
    super(seed)
    this.load(0)
  }

  load(level) {
    this.level = level
    this.moves = 0
    this.pause = 0
    this.lastTurn = this.frame
    const board = boards[level]
    const { width, height, route } = board
    this.width = width
    this.height = height
    this.cells = Array.from({ length: width * height }, () => [U | R, R | D, D | L, L | U, U | D, R | L][Math.floor(this.random() * 6)])
    this.route = []
    let x = 0
    let y = board.inlet
    for (const step of 'S' + route) {
      x += (step === 'R') - (step === 'L')
      y += (step === 'D') - (step === 'U')
      this.route.push({ x, y })
    }
    if (this.random() < 0.5) {
      this.route.reverse()
      for (const p of this.route) p.x = width - 1 - p.x
    }
    if (this.random() < 0.5) {
      for (const p of this.route) p.y = height - 1 - p.y
    }
    this.inlet = this.route[0].y
    this.outlet = this.route.at(-1).y

    function port(p, q) {
      if (p.x < q.x) return R
      if (p.x > q.x) return L
      return p.y < q.y ? D : U
    }
    for (const [i, p] of this.route.entries()) {
      const incoming = i ? port(p, this.route[i - 1]) : L
      const outgoing = i + 1 < this.route.length ? port(p, this.route[i + 1]) : R
      p.index = p.y * width + p.x
      p.ports = incoming | outgoing
      let ports = p.ports
      const rotations = level === 0 ? +(i === 1) : Math.floor(this.random() * 4)
      for (let j = 0; j < rotations; j++) ports = turn(ports)
      this.cells[p.index] = ports
    }
    // Guarantee a disconnected entry on scrambled boards, including lucky seeds.
    if (level > 0) {
      const first = this.route[0].index
      while (this.cells[first] & L) this.cells[first] = turn(this.cells[first])
    }
    this.cursor = this.hint().index
    this.trace()
  }

  hint() {
    return this.route.find(p => this.cells[p.index] !== p.ports)
  }

  trace() {
    this.live = new Set()
    let x = 0
    let y = this.inlet
    let incoming = L
    while (x >= 0 && x < this.width && y >= 0 && y < this.height) {
      const i = y * this.width + x
      const tile = this.cells[i]
      if (!(tile & incoming) || this.live.has(i)) return false
      this.live.add(i)
      const exit = tile ^ incoming
      x += delta[exit][0]
      y += delta[exit][1]
      incoming = opposite[exit]
    }
    return x === this.width && y === this.outlet
  }

  update(k) {
    if (this.pause) {
      if (--this.pause === 0) this.load(this.level + 1)
      return
    }
    const dx = +repeat(k.right) - repeat(k.left)
    const dy = +repeat(k.down) - repeat(k.up)
    if (dx || dy) {
      const x = clamp(this.cursor % this.width + dx, 0, this.width - 1)
      const y = clamp(Math.floor(this.cursor / this.width) + dy, 0, this.height - 1)
      this.cursor = y * this.width + x
      this.cue = 'move'
    }
    if (k.action !== 1) return
    this.cells[this.cursor] = turn(this.cells[this.cursor])
    this.moves++
    this.lastTurn = this.frame
    this.cue = 'action'
    if (this.trace()) {
      this.score += 500 + Math.max(0, 25 - this.moves) * 10
      this.cue = 'bonus'
      if (this.level === boards.length - 1) this.finish(true)
      else this.pause = 39
    }
  }

  paint(c) {
    const { width, height, size } = boards[this.level]
    const gx = 160 - width * size / 2
    const gy = 120 - height * size / 2
    const start = gy + (this.inlet + 0.5) * size
    const end = gy + (this.outlet + 0.5) * size
    housing(c)
    const linked = this.pause || this.won
    leader(c, 43, 116, gx, start, true)
    leader(c, 277, 116, 320 - gx, end, linked)
    reel(c, 43, 116, this.time, true, gold)
    reel(c, 277, 116, this.time, false, linked ? gold : red)
    rect(c, gx - 4, gy - 4, width * size + 8, height * size + 8, deep)
    rect(c, gx - 3, gy - 3, width * size + 6, height * size + 6, '#071427')
    const hint = !linked && this.frame - this.lastTurn > 166 ? this.hint() : null
    for (let i = 0; i < this.cells.length; i++) {
      const x = gx + size * (i % width)
      const y = gy + size * Math.floor(i / width)
      guide(c, x, y, size, this.cells[i], this.live.has(i), linked, this.cursor === i)
      if (hint && hint.index === i && this.frame % 44 < 30) sparkle(c, x + size / 2, y + size / 2, gold, 4)
      if (i === this.cursor && !linked) cursor(c, x, y, size, this.frame)
    }
    if (!linked && this.live.size) movingTape(c, this, gx, gy, size)
    indicator(c, gx - 5, start, gold)
    indicator(c, 325 - gx, end, linked ? mint : red)

    hud(c, this, 'DECK ' + (this.level + 1) + '/' + boards.length, mint, deep)
    rect(c, 0, 221, 320, 19, deep)
    rect(c, 0, 221, 320, 1, mint)
    text(c, linked ? 'SPLICE COMPLETE!' : 'ACTION TURNS A GUIDE', 7, 235, linked ? mint : paper)
    text(c, 'TURNS ' + this.moves, 313, 235, gold, 8, 'right')
  }
}

// The pulse follows the actual connected tape, including a player's detour.
function movingTape(c, game, gx, gy, size) {
  let progress = (game.frame % Math.max(50, game.live.size * 10)) / 10
  let entry = L
  for (const i of game.live) {
    const exit = game.cells[i] ^ entry
    if (progress < 1) {
      const [dx, dy] = delta[progress < 0.5 ? entry : exit]
      const distance = size * Math.abs(progress - 0.5)
      const cx = gx + (i % game.width + 0.5) * size
      const cy = gy + (Math.floor(i / game.width) + 0.5) * size
      rect(c, cx + dx * distance - 2, cy + dy * distance - 2, 4, 4, amber)
      rect(c, cx + dx * distance - 1, cy + dy * distance - 1, 2, 2, paper)
      return
    }
    progress--
    entry = opposite[exit]
  }
}

function guide(c, x, y, size, mask, live, linked, selected) {
  const cx = x + size / 2
  const cy = y + size / 2
  const hue = live ? linked ? mint : gold : '#92b7c4'
  const core = live ? linked ? '#bbfff4' : hot : '#577994'
  rect(c, x + 1, y + 1, size - 2, size - 2, deep)
  rect(c, x + 1, y + 1, size - 2, size - 4, live ? '#70523e' : dim)
  rect(c, x + 2, y + 3, size - 4, size - 6, selected && !linked ? '#11565e' : live ? '#483337' : '#22354c')
  for (const [offset, color] of [[6, '#0a1527'], [4, hue], [2, core]]) {
    if (mask & U) rect(c, cx - offset, y, 2 * offset, size / 2, color)
    if (mask & R) rect(c, cx, cy - offset, size / 2, 2 * offset, color)
    if (mask & D) rect(c, cx - offset, cy, 2 * offset, size / 2, color)
    if (mask & L) rect(c, x, cy - offset, size / 2, 2 * offset, color)
    oval(c, cx, cy, offset, offset, color)
  }
}

function cursor(c, x, y, size, frame) {
  const color = frame % 60 < 38 ? mint : '#d5fff7'
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const px = x + (sx > 0 ? 1 : size - 1)
      const py = y + (sy > 0 ? 1 : size - 1)
      rect(c, px, py, sx * 12, sy * 4, color)
      rect(c, px, py, sx * 4, sy * 12, color)
    }
  }
}

function indicator(c, x, y, color) {
  rect(c, x - 5, y - 7, 11, 14, deep)
  rect(c, x - 4, y - 6, 9, 12, color)
  poly(c, ink, x - 2, y - 4, x + 3, y, x - 2, y + 4)
}

function leader(c, x, y, linkX, linkY, active) {
  const side = x < linkX ? 1 : -1
  const pinX = x + side * 29
  for (const [size, color] of [[4, deep], [2, active ? gold : red]]) {
    rect(c, pinX - size, Math.min(y, linkY) - size, size * 2, Math.abs(y - linkY) + 2 * size, color)
    rect(c, Math.min(pinX, linkX), linkY - size, Math.abs(linkX - pinX), 2 * size, color)
    rect(c, Math.min(pinX, x), y - size, Math.abs(pinX - x), 2 * size, color)
  }
}

function reel(c, x, y, time, source, light) {
  const phase = time * (source ? 1.25 : 1.75)
  oval(c, x, y, 28, 28, '#0d1727')
  oval(c, x, y - 1, 26, 26, slate)
  oval(c, x, y, 25, 25, '#8599a5')
  oval(c, x, y, 24, 24, '#58697a')
  oval(c, x, y, source ? 23 : 19, source ? 23 : 19, '#182333')
  oval(c, x, y, 17, 17, '#392839')
  oval(c, x, y, 15, 15, '#acc2c1')
  oval(c, x, y - 1, 13, 13, paper)
  oval(c, x, y, 6, 6, deep)
  for (let i = 0; i < 6; i++) {
    const a = phase + i * Math.PI / 3
    const dx = Math.cos(a)
    const dy = Math.sin(a)
    oval(c, x + dx * 10, y + dy * 10, 2.5, 2.5, '#6b737b')
    rect(c, x + dx * 5 - 1, y + dy * 5 - 1, 2, 2, paper)
  }
  text(c, source ? 'IN' : 'OUT', x, 79, light, 8, 'center')
  rect(c, x - 15, 153, 30, 7, deep)
  rect(c, x - 13, 154, 26, 4, light)
  rect(c, x - 10, 154, 20, 1, paper)
}

function housing(c) {
  rect(c, 0, 19, 320, 202, '#145158')
  for (let i = 0; i < 320; i += 12) rect(c, i, 19, 1, 202, '#286a65')
  for (let i = 0; i < 202; i += 12) rect(c, 0, i + 19, 320, 1, '#286a65')

  rect(c, 9, 32, 304, 181, '#0e313c')
  rect(c, 6, 28, 308, 180, '#121a2a')
  rect(c, 8, 29, 304, 175, slate)
  rect(c, 9, 30, 302, 2, metal)
  rect(c, 10, 36, 300, 164, '#293548')
  rect(c, 12, 54, 296, 133, '#19273b')
  rect(c, 13, 56, 294, 127, '#112032')
  rect(c, 16, 57, 288, 125, '#1f3245')
  for (const x of [17, 303]) {
    for (const y of [39, 195]) {
      oval(c, x, y, 5, 5, deep)
      oval(c, x, y, 3.5, 3.5, metal)
      rect(c, x - 2, y, 5, 1, slate)
      rect(c, x, y - 2, 1, 5, slate)
    }
  }
  rect(c, 37, 31, 246, 19, deep)
  rect(c, 38, 32, 244, 17, '#eeeccf')
  for (let i = 0; i < 3; i++) {
    const color = [amber, '#e55443', '#982749'][i]
    rect(c, 39, 34 + i * 4, 75, 4, color)
    rect(c, 206, 34 + i * 4, 75, 4, color)
  }
  text(c, 'SPLICE SHIFT', 160, 46, deep, 15, 'center', 'sign')
  for (const x of [21, 256]) {
    for (let i = 0; i < 4; i++) {
      rect(c, x, 61 + i * 2, 42, 1, dim)
      rect(c, x, 165 + i * 2, 42, 1, dim)
    }
  }
  rect(c, 60, 191, 200, 11, deep)
  rect(c, 65, 193, 190, 6, '#0b1320')
  for (let i = 0; i < 11; i++) {
    const x = 69 + i * 17
    rect(c, x, 194, 7, 3, i % 3 === 0 ? amber : dim)
  }
  rect(c, 34, 191, 14, 6, deep)
  rect(c, 271, 191, 14, 6, deep)
}
