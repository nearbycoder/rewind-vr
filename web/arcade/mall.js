import { Cartridge, clamp, dt } from './cartridge.js'
import { gold, hud, ink, mint, poly, popup, rect, red, text } from './ink.js'
import { basket, drawBuffer, drawCart, drawDrone, drawIsland, drawLoot, drawMime, drawRamp, mallFloor } from './plaza.js'

const islands = [
  { x: 60, y: 118, w: 64, h: 16 }, { x: 396, y: 118, w: 64, h: 16 },
  { x: 164, y: 148, w: 40, h: 16 }, { x: 316, y: 148, w: 40, h: 16 },
  { x: 216, y: 208, w: 88, h: 30, type: 'pool' },
  { x: 66, y: 236, w: 64, h: 18, type: 'PRETZEL' },
  { x: 390, y: 236, w: 64, h: 18, type: 'TUNES' },
  { x: 144, y: 278, w: 40, h: 16 }, { x: 336, y: 278, w: 40, h: 16 },
]
const stock = [
  [182, 99], [338, 99], [260, 159], [145, 185], [375, 185],
  [76, 176], [444, 176], [32, 94], [488, 94], [31, 253], [489, 253],
  [172, 244], [348, 244], [83, 303], [437, 303], [222, 312],
  [298, 312], [31, 320], [489, 320], [260, 266],
]
const bay = { x: 260, y: 77 }
const mime = { x: 321, y: 240 }
const ramp = { x: 35, y: 222 }
const quota = 12
const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y)

function move(player, axis, amount) {
  player[axis] += amount
  for (const block of islands) {
    const left = block.x - 9
    const right = block.x + block.w + 9
    const top = block.y - 5
    const bottom = block.y + block.h + 6
    if (player.x > left && player.x < right && player.y > top && player.y < bottom) {
      if (axis === 'x') player.x = amount > 0 ? left : right
      else player.y = amount > 0 ? top : bottom
    }
  }
  player.x = clamp(player.x, 18, 502)
  player.y = clamp(player.y, 72, 333)
}

function guide(c, target, ox, oy, label) {
  const dx = target.x - ox - 160
  const dy = target.y - oy - 101
  if (Math.abs(dx) <= 147 && dy > -79 && dy < 92) return
  const scale = Math.min(129 / Math.abs(dx), 84 / Math.abs(dy))
  const x = Math.round(160 + dx * scale)
  const y = Math.round(101 + dy * scale)
  const color = label === 'VAN' ? mint : gold
  rect(c, x - 18, y - 7, 36, 14, ink)
  text(c, label, x, y + 4, color, 8, 'center')
  if (Math.abs(dy) * 129 > Math.abs(dx) * 84) {
    const s = Math.sign(dy)
    poly(c, ink, x - 6, y + s * 6, x + 6, y + s * 6, x, y + s * 13)
    poly(c, color, x - 4, y + s * 6, x + 4, y + s * 6, x, y + s * 11)
  } else {
    const s = Math.sign(dx)
    poly(c, ink, x + s * 17, y - 6, x + s * 17, y + 6, x + s * 24, y)
    poly(c, color, x + s * 17, y - 4, x + s * 17, y + 4, x + s * 22, y)
  }
}

export class Mall extends Cartridge {
  static info = {
    id: 'grand-theft-shopping-cart',
    title: 'Grand Theft Shopping Cart',
    instructions: 'Steer to grab loot. Bank 12 at the van. Hold action to boost through guards.',
  }

  constructor(seed) {
    super(seed)
    this.player = { x: 260, y: 119, facing: 1 }
    this.loot = stock.map(([x, y], i) => ({
      x: x + Math.round(this.random() * 10 - 5),
      y: y + Math.round(this.random() * 6 - 3),
      patioSet: i === 3 || i === 13 || (i > 4 && this.random() < 0.16),
      available: true,
    }))
    this.bag = []
    this.banked = 0
    this.boost = 1
    this.cooling = false
    this.invulnerable = 0
    this.quietUntil = 0
    this.air = 0
    this.jumped = false
    this.guards = [
      { x: 197, y: 187, dir: 1, buffer: true, stun: 0 },
      { x: 380, y: 132, stun: 0 },
    ]
  }

  get canBribe() {
    return !this.quietUntil && this.score >= 50 && distance(this.player, mime) <= 24
  }

  get full() {
    return this.bag.length === 3 || this.banked + this.bag.length === quota
  }

  flash(msg, color, at = this.player) {
    this.message = { msg, color, x: at.x, y: at.y, start: this.frame }
  }

  update(k) {
    const p = this.player
    const x = !!k.right - !!k.left
    const y = !!k.down - !!k.up
    const length = Math.hypot(x, y)
    p.moving = length > 0
    if (x) p.facing = x
    this.boosting = p.moving && k.action > 0 && !this.cooling
    if (this.boosting && (k.action === 1 || this.boost === 1)) this.cue = 'action'
    this.boost = clamp(this.boost + (this.boosting ? -0.72 : 0.32) * dt, 0, 1)
    if (this.boost === 0) this.cooling = true
    if (this.boost >= 0.55) this.cooling = false
    if (this.air > 0) this.air--
    if (p.moving) {
      const speed = this.boosting || this.air ? 165 : 88 - this.bag.length * 3
      p.dx = x / length
      p.dy = y / length
      // Resolve axes separately to slide along shop fixtures.
      move(p, 'x', p.dx * dt * speed)
      move(p, 'y', p.dy * dt * speed)
      if (!this.jumped && y < 0 && distance(p, ramp) < 15) {
        this.air = 40
        this.jumped = true
        this.boost = 1
        this.cooling = false
        this.score += 150
        this.cue = 'bonus'
        this.flash('AIR! +150', mint, { x: ramp.x + 8, y: ramp.y + 67 })
      }
    }

    for (const item of this.loot) {
      if (this.full || !item.available || distance(p, item) > 15) continue
      item.available = false
      this.bag.push(item)
      if (!item.grabbed) this.score += 50
      item.grabbed = true
      this.flash(this.full ? 'TO VAN!' : item.patioSet ? 'PATIO!' : '+1 VHS', gold)
      this.cue = 'coin'
    }

    if (this.bag.length && Math.abs(p.x - bay.x) < 32 && p.y <= 92) {
      const value = this.bag.reduce((total, t) => total + (t.patioSet ? 300 : 100), 0)
      const bonus = value + (this.bag.length === 3 ? 150 : 0)
      this.score += bonus
      this.banked += this.bag.length
      this.bag.length = 0
      this.boost = 1
      this.cooling = false
      this.cue = 'bonus'
      this.flash('+' + bonus, mint)
      if (this.banked >= quota) return this.finish(true)
      if (this.banked >= 6 && this.guards.length === 2) {
        const stun = Math.max(0, this.quietUntil - this.frame)
        this.guards.push({ x: 260, y: 320, stun })
      }
    }

    // The fountain mime takes one bribe per shift to put security in a box.
    if (this.canBribe && !p.moving && k.action === 1) {
      this.score -= 50
      this.quietUntil = this.frame + 360
      for (const guard of this.guards) guard.stun = 360
      this.flash('ALL CLEAR!', mint, mime)
      this.cue = 'bonus'
    }
    if (this.invulnerable > 0) this.invulnerable--
    for (const [i, guard] of this.guards.entries()) {
      if (guard.stun > 0) {
        guard.stun--
        continue
      }
      if (guard.buffer) {
        guard.x += guard.dir * (65 + this.banked * 3) * dt
        if (guard.x < 28 || guard.x > 492) guard.dir *= -1
      } else {
        const chase = this.bag.length && distance(p, guard) < 170
        const tx = chase ? p.x : 260 + 175 * Math.sin(this.time * 0.35 + i * 2 - 1.2)
        const ty = chase ? p.y : 192 + 76 * Math.cos(this.time * 0.55 + i * 3 + 2)
        const step = (chase ? 50 + this.banked * 1.45 : 32) * dt
        const scale = step / Math.max(step, Math.hypot(tx - guard.x, ty - guard.y))
        guard.x += (tx - guard.x) * scale
        guard.y += (ty - guard.y) * scale
      }
      if (this.air || this.invulnerable || distance(p, guard) > 17) continue
      if (this.boosting) {
        this.score += 75
        this.cue = 'bonus'
        guard.stun = 180
        this.flash('ZAP! +75', mint, guard)
      } else if (this.bag.length) {
        const lost = this.bag.pop()
        lost.available = true
        this.cue = 'hit'
        this.invulnerable = 110
        guard.stun = 90
        this.flash(lost.patioSet ? '-1 PATIO' : '-1 VHS', red)
      }
    }
  }

  paint(c) {
    const p = this.player
    const ox = clamp(Math.round(p.x - 160), 0, 200)
    const oy = clamp(Math.round(p.y - 121), 0, 142)
    c.save()
    c.translate(-ox, 19 - oy)
    mallFloor(c, ox, oy, this.frame)
    for (const island of islands) {
      if (island.x + island.w + 10 < ox || island.x - 10 > ox + 320) continue
      drawIsland(c, island, this.frame)
    }
    drawRamp(c, ramp.x, ramp.y, this.jumped)
    drawMime(c, mime.x, mime.y, this.frame, this.quietUntil > 0)
    let nearest
    for (const item of this.loot) {
      if (!item.available) continue
      if (!nearest || distance(p, item) < distance(p, nearest)) nearest = item
      if (item.x < ox - 15 || item.x > ox + 335 || item.y < oy - 3 || item.y > oy + 224) continue
      drawLoot(c, item, this.frame)
    }
    for (const guard of this.guards) {
      if (guard.buffer) drawBuffer(c, guard, this.frame)
      else drawDrone(c, guard, this.frame)
    }
    drawCart(c, p, this.frame, this.boosting, this.invulnerable > 0, this.air)
    const message = this.message
    if (message && this.frame - message.start < 47) {
      popup(c, message.msg, clamp(message.x, ox + 40, ox + 280),
        Math.max(oy + 12, message.y - 40 - (this.frame - message.start) / 3), message.color)
    }
    c.restore()
    c.save()
    c.translate(0, 19)
    if (this.bag.length) guide(c, bay, ox, oy, 'VAN')
    else if (nearest) guide(c, nearest, ox, oy, 'LOOT')
    c.restore()
    hud(c, this, 'VAN ' + this.banked + '/' + quota, mint)
    basket(c, this.bag, this.boost, this.cooling, this.canBribe && !p.moving)
  }
}
