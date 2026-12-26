import assert from 'node:assert/strict'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { createCanvas, GlobalFonts } from '@napi-rs/canvas'
import { createGame, games } from '../web/arcade/games.js'

for (const [file, name, weight] of [
  ['press-start-2p', 'Press Start 2P', 400],
  ['barlow-condensed', 'Barlow Condensed', 900],
  ['space-mono', 'Space Mono', 700],
]) {
  const font = import.meta.resolve(`@fontsource/${file}/files/${file}-latin-${weight}-normal.woff2`)
  assert.ok(GlobalFonts.registerFromPath(fileURLToPath(font), name))
}

const seeds = [0, 1, 7, 98, 1998, 0x7fffffff, 0xffffffff]
const tick = 1 / 60

test('cartridge selector has stable unique IDs, instructions and a safe default', () => {
  assert.ok(games.length >= 4)
  assert.equal(games[0].title, 'Grand Theft Shopping Cart')
  assert.equal(new Set(games.map(entry => entry.id)).size, games.length)
  for (const info of games) {
    assert.match(info.id, /^[a-z0-9-]+$/)
    assert.ok(info.title.trim().length && info.instructions.trim().length)
  }
  assert.deepEqual(createGame(), createGame(0, 1))
  assert.deepEqual(createGame(-1), createGame())
  assert.deepEqual(createGame(games.length), createGame())
})

function render(game, scale) {
  const width = 320 * scale, height = 240 * scale
  const c = createCanvas(width + 8, height + 8).getContext('2d')
  c.translate(4, 4)
  c.globalAlpha = 0.5
  const transform = c.getTransform()
  const opacity = c.globalAlpha
  if (scale === 2) game.draw(c)
  else game.draw(c, width, height)
  assert.deepEqual(c.getTransform(), transform)
  assert.equal(c.globalAlpha, opacity)
  assert.equal(c.getImageData(2, 120, 1, 1).data[3], 0, 'cabinet border is untouched')
  return Buffer.from(c.getImageData(4, 4, width, height).data)
}

function assertFrozen(game, won) {
  assert.equal(game.over, true)
  assert.equal(game.won, won)
  assert.equal(game.cue, won ? 'win' : 'lose')
  assert.ok(Number.isInteger(game.score) && game.score >= 0)
  const before = structuredClone(game)
  game.step(2, { action: true, left: true, up: true })
  assert.deepEqual(structuredClone(game), before)
}

for (const [index, info] of games.entries()) {
  test(`${info.title} fills both texture sizes, with repeatable and side-effect-free draws`, () => {
    const g = createGame(index, 98)
    const before = structuredClone(g)
    const initial = render(g, 1)
    for (const scale of [1, 2]) {
      const pixels = render(g, scale)
      const colors = new Set()
      let transparent = 0
      for (let i = 0; i < pixels.length; i += 4) {
        colors.add(pixels.readUInt32LE(i))
        if (pixels[i + 3] !== 255) transparent++
      }
      assert.equal(transparent, 0)
      assert.ok(colors.size > 32)
      assert.ok(pixels.equals(render(g, scale)))
    }
    assert.deepEqual(structuredClone(g), before)
    g.step(0.5, { left: true, action: true })
    assert.ok(!initial.equals(render(g, 1)))
  })

  test(`${info.title} runs the same inputs at 30 and 90 Hz`, () => {
    function play(hz) {
      const g = createGame(index, 1998)
      for (const input of [
        { left: true }, { action: true, down: true }, {}, { right: true, up: true },
        { action: true }, { right: true, down: true }, { left: true, action: true },
      ]) {
        for (let i = 0; i < hz; i++) g.step(1 / hz, input)
      }
      assert.equal(g.time, 7)
      return g
    }
    const a = play(30), b = play(90)
    assert.equal(a.score, b.score)
    assert.ok(render(a, 1).equals(render(b, 1)))
  })

  test(`${info.title} starts on creation, times out after 60s and freezes`, () => {
    for (const seed of seeds) {
      const g = createGame(index, seed)
      assert.equal(g.score, 0)
      assert.equal(g.over, false)
      assert.equal(g.won, false)
      for (const invalid of [0, -1, NaN, Infinity]) g.step(invalid, {})
      g.step(60 - tick, {})
      assert.equal(g.over, false)
      g.step(tick, {})
      assert.equal(g.remaining, 0)
      assertFrozen(g, false)
    }
  })
}

// All four playthroughs below operate the same five buttons as a cabinet.
// The controllers can inspect the game, but don't teleport or edit its state.
function driveTo(g, x, y) {
  for (let attempt = 0; attempt < 45 && !g.over; attempt++) {
    const dx = x - g.player.x, dy = y - g.player.y
    const danger = g.guards.some(bot =>
      !bot.stun && Math.hypot(bot.x - g.player.x, bot.y - g.player.y) < 48)
    const tolerance = danger ? 7 : 4
    if (Math.abs(dx) <= tolerance && Math.abs(dy) <= tolerance) return
    g.step(0.08, {
      left: dx < -tolerance, right: dx > tolerance,
      up: dy < -tolerance, down: dy > tolerance, action: danger,
    })
    assert.ok(g.bag.length <= 3 && g.banked <= 12)
    assert.equal(g.banked + g.bag.length + g.loot.filter(t => t.available).length, g.loot.length)
  }
  assert.ok(g.over, `cart blocked on the way to ${x},${y}`)
}

test('four shopping trips through the mall bank 12 pieces of loot', () => {
  const route = [
    [182, 100], [338, 100], [260, 159], [260, 83],
    [225, 185], [145, 185], [76, 176], [32, 176], [32, 94], [260, 96], [260, 83],
    [290, 188], [375, 185], [444, 176], [488, 176], [488, 94], [260, 96], [260, 83],
    [220, 188], [172, 188], [172, 249], [260, 266], [348, 249], [350, 184], [260, 184], [260, 83],
  ]
  for (const seed of seeds) {
    const g = createGame(0, seed)
    for (const [x, y] of route) driveTo(g, x, y)
    assert.equal(g.banked, 12)
    assert.equal(g.bag.length, 0)
    assert.ok(g.score >= 2400)
    assertFrozen(g, true)
  }
})

test('boosting into the floor buffer protects a pickup, and recovering dropped loot only pays once', () => {
  const slow = createGame(), fast = createGame()
  for (const g of [slow, fast]) {
    g.step(0.7, { down: true })
    assert.equal(g.bag.length, 1)
    g.step(0.1, { down: true, action: g === fast })
  }
  assert.equal(slow.cue, 'hit')
  assert.equal(slow.bag.length, 0)
  assert.equal(fast.cue, 'bonus')
  assert.equal(fast.bag.length, 1)
  assert.ok(fast.score > slow.score)
  const before = slow.score
  slow.step(0.28, { up: true })
  assert.equal(slow.bag.length, 1)
  assert.equal(slow.score, before)
})

test('the mime accepts one payment and stops security, including new arrivals', () => {
  const g = createGame()
  const route = [
    [182, 100], [338, 100], [260, 159], [260, 83],
    [226, 187], [172, 187], [172, 249], [260, 266], [348, 249], [321, 240],
  ]
  for (const [x, y] of route) driveTo(g, x, y)
  g.step(tick, {})
  assert.equal(g.canBribe, true)
  const before = g.score
  g.step(tick, { action: true })
  assert.equal(g.score, before - 50)
  assert.ok(g.guards.every(bot => bot.stun > 300))
  g.step(tick, {})
  g.step(tick, { action: true })
  assert.equal(g.score, before - 50)
  for (const [x, y] of [[323, 190], [260, 188], [260, 83]]) driveTo(g, x, y)
  assert.equal(g.guards.length, 3)
  assert.ok(g.guards.every(bot => bot.stun > 0))
})

test('the pretzel stand ramp launches the cart on the return trip', () => {
  const g = createGame()
  for (const [x, y] of [[260, 98], [35, 98], [35, 260]]) driveTo(g, x, y)
  assert.equal(g.air, 0)
  driveTo(g, 35, 231)
  assert.ok(g.air > 0)
  g.step(1, {})
  assert.equal(g.air, 0)
})

test('lane changes, timed jumps and tape boosts beat the midnight deadline', () => {
  for (const seed of seeds) {
    const g = createGame(1, seed)
    let jumps = 0
    while (!g.over) {
      const row = g.rows[g.row]
      const approaching = row && row.at - g.distance < g.speed * 0.96
      const target = approaching && row.lanes.includes('tape') ? row.lanes.indexOf('tape') - 1 : g.lane
      const jump = approaching && row.lanes[g.lane + 1] === 'rail' && row.at - g.distance < g.speed * 0.56
      if (jump && !g.jump) jumps++
      g.step(0.16, { left: target < g.lane, right: target > g.lane, action: jump })
      assert.equal(g.impact, 0)
    }
    assert.ok(jumps > 4 && g.chain === 5 && g.score > 10000)
    assert.ok(g.time > 40 && g.time < 60)
    assertFrozen(g, true)
  }
})

test('a missed barrier breaks the tape streak and slows the courier', () => {
  const g = createGame(1)
  g.step(1, {})
  assert.ok(g.chain > 0 && g.boost > 0)
  const fast = g.speed
  g.step(1.2, {})
  assert.ok(g.impact > 0 && g.speed < fast)
  assert.equal(g.chain, 0)
  assert.equal(g.cue, 'hit')
})

test('the lid bounces popcorn away and the open tub catches it', () => {
  const open = createGame(2), covered = createGame(2)
  open.step(0.7, {})
  covered.step(0.7, { action: true })
  assert.equal(open.filled, 1)
  assert.equal(covered.filled, 0)
  assert.equal(covered.bounces.length, 1)
})

test('the tub can travel between each pair of edible snacks before they land', () => {
  for (const seed of seeds) {
    const g = createGame(2, seed)
    let last
    while (!g.over) {
      for (const snack of g.drops) {
        if (snack.kind === 'burnt' || (last && snack.end <= last.end)) continue
        if (last) {
          const travel = (snack.end - last.end) * 198 / 60
          assert.ok(Math.abs(snack.target - last.target) <= travel)
        }
        last = snack
      }
      g.step(0.25, {})
    }
  }
})

test('catching kernels and shielding burnt ones fills all six tubs', () => {
  for (const seed of seeds) {
    const g = createGame(2, seed)
    let blocked = 0, candy = 0
    while (!g.over) {
      const drop = g.drops[0]
      const dx = drop ? drop.target - g.x : 0
      const action = drop?.kind === 'burnt' && (drop.end - g.frame) / 60 < 0.39
      g.step(0.16, { left: dx < -16, right: dx > 16, action })
      if (drop !== g.drops[0] && g.bounces.length) blocked++
      if (drop?.kind === 'candy' && drop !== g.drops[0] && g.squash) candy++
      assert.equal(g.hurt, 0)
    }
    assert.ok(blocked > 0 && candy > 0)
    assert.equal(g.served, 6)
    assertFrozen(g, true)
  }
})

test('a short XR tap is not lost between simulation frames or repeated while held', () => {
  const g = createGame(3)
  g.step(1 / 120, { action: true })
  g.step(1 / 120, {})
  assert.ok(g.pause > 0)
  assert.ok(g.score > 0)
  g.step(0.7, { action: true })
  assert.equal(g.level, 1)
  assert.equal(g.moves, 0)
  g.step(0.1, {})
  g.step(0.6, { action: true })
  assert.equal(g.moves, 1)
})

test('keyboard and touch presses between host frames count once each, including a held press', () => {
  const g = createGame(3)
  g.tap('right')
  g.step(tick)
  assert.equal(g.cursor, 5)
  g.tap('action')
  g.tap('action')
  g.step(tick / 2, { action: true })
  g.step(3 * tick, { action: true })
  assert.equal(g.moves, 2)
  g.tap('action')
  g.release()
  g.step(tick)
  assert.equal(g.moves, 2, 'losing focus clears pending input')
  assert.equal(g.keys.action, 0)
})

test('all five splice layouts can be solved by turning guides at the cursor', () => {
  for (const seed of [...seeds, ...Array.from({ length: 30 }, (_, i) => i + 101)]) {
    const g = createGame(3, seed)
    const levels = new Set()
    while (!g.over) {
      levels.add(g.level)
      if (g.pause) {
        g.step(g.pause / 60, {})
        continue
      }
      const target = g.hint().index
      const dx = target % g.width - g.cursor % g.width
      const dy = Math.floor(target / g.width) - Math.floor(g.cursor / g.width)
      g.step(0.05, {
        left: dx < 0, right: dx > 0, up: dy < 0, down: dy > 0,
        action: target === g.cursor,
      })
      g.step(0.45, {})
    }
    assert.equal(levels.size, 5)
    assert.ok(g.score >= 2500)
    assertFrozen(g, true)
  }
})
