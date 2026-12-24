import { Cartridge, clamp, dt } from './cartridge.js'
import { gold, hud, ink, mint, oval, paper, poly, popup, rect, red, sparkle, sprite, text } from './ink.js'

const speed = 198
const tubSize = 6
const orders = 6
const rose = '#f04456'
const apricot = '#ff9060'
const butter = '#ffef95'
const wine = '#4b1837'
const shadow = '#230e29'
const ports = [70, 160, 250]

const kernel = sprite({ k: '#4a1b29', y: gold, h: '#fffdf0', o: '#ec8435', b: butter }, [
  '.....kkkkk.....',
  '....khhhhyk....',
  '...khhhhhyok...',
  '.kkkhhhhbbykkk.',
  'khhbbhhbyyhhbbk',
  'khhhbbhbyhhhbok',
  'khhhbbbyhhhbbyk',
  'kbbbyyyyyyyyyok',
  '.kbykkyyykkyok.',
  '..kykkyyykkyok.',
  '..kbyyyyyyyook.',
  '..koyykkkyyook.',
  '...kooyyyyoook.',
  '....kkkoookkk..',
  '.......kkk.....',
])
const burnt = sprite({ k: ink, r: rose, p: '#ff8a85', a: '#9b3f71', w: paper, b: '#372544' }, [
  '........r........',
  '.......rr....r...',
  '....r..rpr..rr...',
  '...rr.rrprrrpr...',
  '...rprrppprpprr..',
  '..rrpppkkkpppprr.',
  '.rpppkkbbbkkpppr.',
  '.rpkkaabbbbakkrp.',
  'rrkbaabbbbbbkbkrr',
  'rpkbbbbbbbbbbbkpr',
  'rpkbwkkbbbkkwbkpr',
  'rpkbwwkkbkkwwbkpr',
  '.rkbkwwkkkwwkbkr.',
  '.rrkbbbbbbbbbkkp.',
  '..rkbkwwwwwkbkr..',
  '..rrkkbbbbbkkrr..',
  '....rrkkkkkrr....',
  '......rrrrr......',
])
const candy = sprite({ k: ink, t: '#28c4bd', g: mint, w: paper, c: '#3186b5' }, [
  '.......kkkkk.......',
  '......kgggggk......',
  'kkk..kgwwwwggk..kkk',
  'kgwkktwwwgggctkkwgk',
  'kgggkgwwgggtttkgttk',
  'ktgtktggggttccktgtk',
  'kttkkttggtttcckkttk',
  'kkk..kttttccck..kkk',
  '......kccccck......',
  '.......kkkkk.......',
])

export class Butter extends Cartridge {
  static info = {
    id: 'butter-or-bust',
    title: 'Butter or Bust!',
    instructions: 'Move left/right. Fill 6 tubs. Hold action to block burnt popcorn. Candy gives 2.',
  }

  constructor(seed) {
    super(seed)
    this.x = 160
    this.facing = 1
    this.shield = false
    this.filled = 0
    this.served = 0
    this.streak = 0
    this.drops = []
    this.bounces = []
    this.number = 0
    this.next = 23
    this.squash = 0
    this.hurt = 0
    this.launch(-69, 1, 160, 'kernel')
    this.launch(-24, 0, 89, 'kernel')
  }

  launch(start, port, target, kind) {
    const end = start + 106 - Math.floor(27 * this.time / 60)
    // Even at peak speed a player following the food can reach the next snack.
    // Choosing to intercept a burnt kernel can still be a risky detour.
    if (kind !== 'burnt') {
      if (this.lastSnack) {
        const reach = Math.floor((end - this.lastSnack.end) * speed * dt)
        target = clamp(target, this.lastSnack.target - reach, this.lastSnack.target + reach)
        if (Math.abs(ports[port] - target) > 70) {
          port = clamp(Math.round((target - ports[0]) / 90), 0, 2)
        }
      }
      this.lastSnack = { end, target }
    }
    this.drops.push({ start, end, port, target, kind })
  }

  toss() {
    this.number++
    const port = Math.floor(this.random() * 3)
    const target = clamp(Math.round(ports[port] + (this.random() - 0.5) * 130), 23, 297)
    const phase = this.number % 9
    const kind = phase === 3 || phase === 7 ? 'burnt' : phase === 5 ? 'candy' : 'kernel'
    this.launch(this.frame, port, target, kind)
    this.next = this.frame + 58 - Math.floor(this.time * 0.47) + Math.floor(this.random() * 7)
  }

  catchDrop(drop) {
    const { target, kind } = drop
    const covered = Math.abs(this.x - target) <= (this.shield ? 32 : 25)
    const burnt = kind === 'burnt'
    if (!covered || this.shield) {
      if (this.shield && covered) {
        this.bounces.push({ target, kind, start: this.frame, dir: target < this.x ? -1 : 1 })
        if (burnt) {
          this.score += 75
          this.cue = 'bonus'
          this.message = { text: 'BLOCK!', color: mint, start: this.frame }
        }
      }
      if (!burnt) this.streak = 0
      return
    }

    if (burnt) {
      const spill = Math.min(2, this.filled)
      this.filled -= spill
      this.hurt = 22
      this.streak = 0
      this.cue = 'hit'
      this.message = { text: spill ? '-' + spill : 'HOT!', color: red, start: this.frame }
      return
    }

    this.streak = Math.min(this.streak + 1, 10)
    this.filled += kind === 'candy' ? 2 : 1
    this.score += 100 + 10 * this.streak
    this.squash = 12
    this.cue = 'coin'
    if (kind === 'candy') this.message = { text: '+2', color: mint, start: this.frame }
    if (this.filled >= tubSize) {
      this.filled -= tubSize
      this.served++
      this.score += 250
      this.cue = 'bonus'
      this.message = { text: 'SOLD!', color: gold, start: this.frame }
      if (this.served === orders) this.finish(true)
    }
  }

  update(k) {
    const dir = !!k.right - !!k.left
    this.moving = !!dir
    if (dir) this.facing = dir
    this.x = clamp(this.x + dir * speed * dt, 24, 296)
    this.shield = k.action > 0
    if (k.action === 1) this.cue = 'action'
    if (this.squash) this.squash--
    if (this.hurt) this.hurt--
    if (this.frame >= this.next) this.toss()
    const next = this.drops[0]
    if (next) {
      // The raised lid meets the falling snack before it reaches the rim.
      const underLid = this.shield && Math.abs(this.x - next.target) <= 32
      const contact = next.end - (underLid ? Math.round((next.end - next.start) * 0.075) : 0)
      if (this.frame >= contact) this.catchDrop(this.drops.shift())
    }
    while (this.bounces.length && this.frame - this.bounces[0].start > 36) this.bounces.shift()
  }

  paint(c) {
    theater(c, this.frame, this.served)
    const x = Math.round(this.x)
    for (const drop of this.drops) {
      const { target, port, start, end, kind } = drop
      const t = (this.frame - start) / (end - start)
      const dx = ports[port] + (target - ports[port]) * (1 - (1 - t) ** 2)
      const y = 76 + 108 * t * (0.48 + 0.52 * t)
      const color = kind === 'burnt' ? red : kind === 'candy' ? mint : gold
      const w = Math.round(3 + t * 8)
      rect(c, target - w, 211, w * 2, 2, color)
      if (t > 0.66) {
        rect(c, target - w, 207, 2, 4, color)
        rect(c, target + w - 2, 207, 2, 4, color)
      }
      drawDrop(c, dx, y, kind, this.frame)
    }
    for (const b of this.bounces) {
      const t = (this.frame - b.start) / 36
      drawDrop(c, b.target + b.dir * 66 * t, 173 - 167 * t * (1 - t) + 50 * t, b.kind, this.frame)
    }
    drawTub(c, x, this)
    const m = this.message
    if (m && this.frame - m.start < 37) {
      const age = this.frame - m.start
      if (m.text === 'SOLD!') {
        for (let i = 0; i < 13; i++) {
          const px = x + Math.cos(i * 7) * (28 + age * 1.6)
          const py = 177 - age * (2.7 + i % 5) + age * age * 0.17
          rect(c, px, py, 3, 2, i % 2 ? gold : mint)
        }
      }
      popup(c, m.text, clamp(x, 31, 289), 153 - age / 3, m.color)
    }

    hud(c, this, 'TUBS ' + this.served + '/' + orders, gold, shadow)
    rect(c, 0, 220, 320, 20, shadow)
    rect(c, 0, 220, 320, 1, '#f7884e')
    text(c, 'FILL', 7, 234)
    for (let i = 0; i < tubSize; i++) {
      rect(c, 45 + i * 13, 226, 11, 9, '#743351')
      if (i < this.filled) {
        rect(c, 45 + i * 13, 226, 11, 9, gold)
        rect(c, 46 + i * 13, 226, 9, 2, paper)
      }
    }
    text(c, this.shield ? 'LID UP' : 'HOLD TO BLOCK', 194, 234, this.shield ? mint : paper, 8, 'center')
    text(c, 'RUN ' + this.streak, 313, 234, gold, 8, 'right')
  }
}

function drawDrop(c, x, y, kind, frame) {
  if (kind === 'burnt') {
    burnt(c, x - 8, y - 11)
    rect(c, x + (frame % 12 < 6 ? 3 : -2), y - 13, 2, 3, red)
  } else if (kind === 'candy') {
    candy(c, x - 9, y - 5)
    sparkle(c, x + Math.sin(frame / 6) * 11, y - 7, mint, 2)
  } else {
    kernel(c, x - 7, y - 7)
    if (frame % 35 < 18) sparkle(c, x + 7, y - 6, paper, 2)
  }
}

function theater(c, frame, served) {
  rect(c, 0, 18, 320, 203, '#231739')
  rect(c, 0, 76, 320, 109, '#301842')
  poly(c, '#3d214c', 143, 62, 174, 62, 261, 194, 59, 194)
  for (const dir of [-1, 1]) {
    const x = dir < 0 ? 0 : 320
    poly(c, '#492347', x, 71, x - 63 * dir, 71, 160, 195, x, 195)
    poly(c, '#54264f', x, 77, x - 31 * dir, 77, 154, 195, x - 48 * dir, 195)
  }
  // Velvet sides cross behind the brass marquee.
  for (const flip of [false, true]) {
    c.save()
    if (flip) { c.translate(320, 0); c.scale(-1, 1) }
    rect(c, 0, 19, 25, 172, wine)
    for (let i = 0; i < 5; i++) {
      const x = 6 + i * 17
      const h = 97 - 10 * i
      poly(c, '#651c3c', x, 20, x + 16, 20, 19, 29 + h, 4, 30 + h)
      poly(c, '#922440', x + 4, 20, x + 14, 20, 11, 25 + h, 5, 28 + h)
      poly(c, '#c72e46', x + 5, 20, x + 9, 20, 9, 22 + h, 6, 22 + h)
      rect(c, 6 + 5 * i, h + 22, 4, 2, '#fa8251')
    }
    poly(c, '#922440', 0, 109, 14, 112, 34, 196, 0, 196)
    poly(c, '#c72e46', 3, 111, 9, 112, 21, 195, 8, 195)
    rect(c, 0, 107, 19, 7, '#cd5248')
    rect(c, 0, 107, 18, 3, gold)
    rect(c, 16, 108, 3, 15, '#d18444')
    rect(c, 15, 117, 5, 7, gold)
    c.restore()
  }
  for (let i = 0; i < 19; i++) {
    const x = 30 + (i * 61) % 260
    const y = 81 + (i * 37) % 84
    if ((frame + i * 13) % 110 < 24) sparkle(c, x, y, '#c67277', 2)
    else rect(c, x, y, 2, 2, '#874066')
  }

  // A balcony of tiny moviegoers applauds each completed order.
  rect(c, 0, 180, 320, 19, '#4b1740')
  for (let i = 0; i < 16; i++) {
    const x = 9 + i * 20
    const bounce = served && (i + served) % 4 === 0 ? Math.sin(frame / 5 + i) * 2 : 0
    const y = 177 + i % 3 + bounce
    oval(c, x, y + 1, 8, 8, '#23132f')
    rect(c, x - 7, y + 1, 14, 9, '#23132f')
    rect(c, x - 4, y, 2, 2, '#b16b89')
    rect(c, x + 2, y, 2, 2, '#b16b89')
    rect(c, x - 8, 186, 17, 8, '#8e2442')
    rect(c, x - 7, 186, 15, 2, '#ce4350')
  }

  rect(c, 0, 193, 320, 27, '#612741')
  rect(c, 0, 193, 320, 3, '#c65750')
  rect(c, 0, 193, 320, 1, '#ffa05c')
  for (let i = 0; i <= 14; i++) {
    const x = i * 23
    poly(c, '#7e3344', x, 197, x + 18, 197, x * 1.25 - 18, 216, x * 1.25 - 40, 216)
  }
  rect(c, 0, 215, 320, 5, '#b44143')
  for (let i = 0; i < 20; i++) rect(c, 5 + i * 16, 216, 7, 2, i % 2 ? gold : apricot)

  // Three chutes sit just below the lit sign.
  for (const x of ports) {
    rect(c, x - 13, 47, 26, 19, shadow)
    rect(c, x - 11, 47, 22, 17, '#784568')
    rect(c, x - 8, 49, 5, 15, '#b47890')
    rect(c, x - 17, 61, 34, 8, shadow)
    rect(c, x - 15, 62, 30, 4, apricot)
    rect(c, x - 12, 66, 24, 2, '#bd4453')
  }
  rect(c, 33, 19, 254, 38, shadow)
  rect(c, 35, 19, 250, 36, '#932340')
  rect(c, 45, 19, 230, 34, gold)
  rect(c, 47, 21, 226, 30, '#d63942')
  rect(c, 49, 23, 222, 26, wine)
  rect(c, 52, 25, 216, 22, '#8f2341')
  for (let i = 0; i < 3; i++) {
    const offset = i * 8
    const color = (Math.floor(frame / 12) + i) % 3 === 0 ? paper : gold
    for (const x of [38, 278]) {
      rect(c, x, 26 + offset, 4, 4, color)
      rect(c, x + 1, 26 + offset, 1, 1, paper)
    }
  }
  for (const x of [70, 250]) {
    sparkle(c, x, 36, gold, 6)
    sparkle(c, x - 9, 32, apricot, 2)
    sparkle(c, x + 9, 40, apricot, 2)
  }
  text(c, 'BUTTER OR BUST!', 161, 46, shadow, 23, 'center', 'sign')
  text(c, 'BUTTER OR BUST!', 160, 44, butter, 23, 'center', 'sign')
}

function drawTub(c, x, game) {
  const squash = Math.round(Math.sin(Math.PI * game.squash / 12) * 4)
  const shaking = game.hurt ? (game.hurt % 6 < 3 ? -2 : 2) : 0
  x += shaking
  const y = 184 + squash
  oval(c, x, 212, 22, 3, '#310e2abb')
  for (const dir of [-1, 1]) {
    const wheel = x + dir * 13
    oval(c, wheel, 209, 5, 5, ink)
    oval(c, wheel, 209, 3, 3, '#81678f')
    rect(c, wheel - 1, 208, 2, 2, paper)
    if (game.moving) rect(c, wheel + Math.round(Math.sin(game.frame / 3) * 3), 209, 1, 1, gold)
  }
  for (let i = 0; i < game.filled; i++) {
    kernel(c, x - 20 + (i % 3) * 12 + (i > 2 ? 3 : 0), y - 10 - (i > 2 ? 5 : 0))
  }
  poly(c, shadow, x - 23, y, x + 23, y, x + 18, 208, x - 18, 208)
  poly(c, paper, x - 20, y, x + 20, y, x + 16, 206, x - 16, 206)
  for (let i = -2; i <= 2; i++) {
    const top = x + i * 9
    const bottom = x + i * 7
    poly(c, rose, top - 2, y, top + 2, y, bottom + 2, 206, bottom - 2, 206)
  }
  rect(c, x - 24, y - 2, 48, 7, shadow)
  rect(c, x - 23, y - 1, 46, 4, gold)
  rect(c, x - 22, y - 1, 44, 2, butter)
  rect(c, x - 12, y + 5, 24, 12, butter)
  const eye = game.moving ? game.facing : 0
  for (const dir of [-1, 1]) {
    const dx = x + 7 * dir
    rect(c, dx - 3, y + 12, 6, 2, '#fa9481')
    if (game.hurt || game.squash > 5) rect(c, dx - 2, y + 9, 5, 2, shadow)
    else {
      rect(c, dx + eye - 1, y + 6, 3, 6, shadow)
      rect(c, dx + eye, y + 6, 1, 2, paper)
    }
  }
  rect(c, x - 3, y + 12, 6, game.hurt ? 2 : 3, shadow)
  if (!game.hurt) {
    rect(c, x - 4, y + 11, 8, 2, shadow)
    rect(c, x - 2, y + 14, 4, 1, red)
  }
  if (game.shield) {
    rect(c, x - 5, y - 18, 10, 5, ink)
    rect(c, x - 3, y - 17, 6, 4, gold)
    poly(c, ink, x - 31, y - 7, x - 16, y - 15, x + 16, y - 15, x + 31, y - 7)
    poly(c, mint, x - 29, y - 7, x - 15, y - 13, x + 15, y - 13, x + 29, y - 7)
    rect(c, x - 32, y - 8, 64, 6, ink)
    rect(c, x - 30, y - 7, 60, 3, '#33aca7')
    rect(c, x - 28, y - 7, 56, 1, paper)
    sparkle(c, x - 14, y - 13, paper, 3)
  }
  if (game.squash) {
    for (const dir of [-1, 1]) sparkle(c, x + dir * (33 - game.squash / 2), y - 11 + game.squash, gold, 2)
  }
}
