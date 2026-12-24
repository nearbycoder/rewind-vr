import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { createCanvas, GlobalFonts } from '@napi-rs/canvas'
import { catalog, colors, genres } from '../content/catalog.mjs'
import { drawCover } from '../web/art/covers.js'
import { directions, directionFor } from '../web/art/direction.js'
import { wrapTitle } from '../web/art/lettering.js'

for (const [file, family, weight] of [
  ['barlow-condensed', 'Barlow Condensed', 700],
  ['barlow-condensed', 'Barlow Condensed', 900],
  ['barlow', 'Barlow', 700],
  ['space-mono', 'Space Mono', 700],
]) {
  const font = import.meta.resolve(`@fontsource/${file}/files/${file}-latin-${weight}-normal.woff2`)
  assert.ok(GlobalFonts.registerFromPath(fileURLToPath(font), family))
}

function render(item, width = 360, height = 540) {
  const ctx = createCanvas(width, height).getContext('2d')
  drawCover(ctx, item, width, height)
  return Buffer.from(ctx.getImageData(0, 0, width, height).data)
}

test('every catalog illustration has a direction and preserves its complete title', () => {
  for (const item of catalog.slice(8)) {
    assert.ok(Object.hasOwn(directions, item.id), item.title)
    const [place, subject, style, side, extra] = directionFor(item).split(' ')
    assert.ok(place && subject && (!side || (style && ['top', 'bottom'].includes(side))), item.title)
    assert.equal(extra, undefined)
    const rows = wrapTitle(item.title)
    assert.ok(rows.length >= 1 && rows.length <= 3 && rows.every(row => row.length), item.title)
    assert.equal(rows.join(' '), item.title.toUpperCase())
  }
})

test('a new stock number gets a stable proof by title motif or genre', () => {
  const item = { ...catalog[8], id: 1001, title: 'The Lost Lighthouse' }
  assert.equal(directionFor(item), 'sea beacon')
  const samples = genres.map((genre, index) => ({
    ...item, genre, id: 2000 + index, title: 'A Very Long Walk Back to the Beginning',
  }))
  const initial = samples.map(directionFor)
  assert.equal(new Set(initial).size, genres.length)
  for (const proof of samples) assert.ok(render(proof, 128, 192).some(value => value > 0))
  assert.deepEqual(samples.map(directionFor), initial)
})

test('draws are deterministic and independent of render order, resolution and input ownership', () => {
  const stock = [...catalog.slice(0, 8), catalog[8], catalog[101], catalog[254], catalog[383]]
  const items = stock.map(item => Object.freeze({ ...item, cast: Object.freeze([...item.cast]) }))
  const prints = items.map(item => render(item, 128, 192))
  const ctx = createCanvas(360, 540).getContext('2d')
  for (let i = items.length - 1; i >= 0; i--) {
    drawCover(ctx, items[i])
    const full = Buffer.from(ctx.getImageData(0, 0, 360, 540).data)
    assert.ok(full.equals(render(items[i])), items[i].title)
    assert.ok(prints[i].equals(render(items[i], 128, 192)), items[i].title)
  }
  assert.deepEqual(items, stock)
})

test('translated art stays inside its atlas cell and restores the caller’s state and clip', () => {
  const ctx = createCanvas(140, 204).getContext('2d')
  ctx.translate(6, 6)
  ctx.beginPath()
  ctx.rect(-3, -3, 134, 198)
  ctx.clip()
  ctx.fillStyle = '#ab5388'
  ctx.lineWidth = 7
  ctx.textAlign = 'right'
  ctx.textBaseline = 'middle'
  ctx.font = '700 17px "Space Mono"'
  const state = () => [ctx.getTransform(), ctx.font, ctx.lineWidth, ctx.textAlign, ctx.textBaseline, ctx.fillStyle]
  const before = state()
  for (const id of [0, 7, 9, 181, 383]) {
    drawCover(ctx, catalog[id], 128, 192)
    assert.deepEqual(state(), before)
    const rgba = ctx.getImageData(0, 0, 140, 204).data
    for (let y = 0; y < 204; y++) {
      for (let x = 0; x < 140; x++) {
        const inside = x >= 6 && x < 134 && y >= 6 && y < 198
        assert.equal(rgba[(y * 140 + x) * 4 + 3], inside ? 255 : 0)
      }
    }
  }
  ctx.fillRect(-6, -6, 140, 204)
  assert.equal(ctx.getImageData(3, 3, 1, 1).data[3], 255)
  assert.equal(ctx.getImageData(2, 2, 1, 1).data[3], 0)
})

// Judge the dominant chromatic ink after downsampling to actual shelf size.
// Ignore near-neutral type and the dark outlines shared by all of the plates.
function analyze(pixels) {
  const weights = Object.fromEntries(colors.map(color => [color, 0]))
  let darkest = 255, brightest = 0, saturation = 0, light = 0, alpha = 255
  for (let i = 0; i < pixels.length; i += 4) {
    const r = pixels[i], g = pixels[i + 1], b = pixels[i + 2]
    const level = 0.3 * r + 0.6 * g + 0.1 * b
    const hi = Math.max(r, g, b)
    const delta = hi - Math.min(r, g, b)
    alpha = Math.min(alpha, pixels[i + 3])
    darkest = Math.min(darkest, level)
    brightest = Math.max(brightest, level)
    saturation += delta
    light += level
    if (hi < 74 || delta < 16) continue
    const sector = hi === r ? (g - b) / delta : hi === g ? (b - r) / delta + 2 : (r - g) / delta + 4
    const h = (sector * 60 + 360) % 360
    const key = h < 14 ? 'Red' : h < 38 ? 'Orange' : h < 66 ? 'Gold' : h < 168 ? 'Green'
      : h < 245 ? 'Blue' : h < 294 ? 'Purple' : h < 343 ? 'Pink' : 'Red'
    weights[key] += delta
  }
  const count = pixels.length / 4
  const black = saturation / count < 50 && light / count < 112
  const dominant = colors.reduce((a, b) => weights[a] > weights[b] ? a : b)
  return { alpha, contrast: brightest - darkest, color: black ? 'Black' : dominant }
}

const normalize = str => str.toUpperCase().replace(/[^A-Z0-9]/g, '')

test('all shelf prints have legible titles, distinct artwork, full bleed and the right clue color', () => {
  const shelf = createCanvas(128, 192).getContext('2d')
  const prints = new Set()
  for (const item of catalog) {
    const width = item.id < 8 ? 720 : 360
    const height = width * 1.5
    const full = createCanvas(width, height)
    const ctx = full.getContext('2d')
    const fillText = ctx.fillText.bind(ctx)
    let copy = ''
    // Lettering can be tracked one glyph at a time or painted as a whole line.
    ctx.fillText = (str, x, y) => {
      const size = Number(ctx.font.match(/([.0-9]+)px/)[1])
      if (size > 14) copy += str
      if (size >= 22) {
        const m = ctx.getTransform()
        const w = ctx.measureText(str).width
        for (const u of [x, x + w]) for (const v of [y, y - size * .75]) {
          const dx = m.a * u + m.c * v + m.e
          const dy = m.b * u + m.d * v + m.f
          assert.ok(dx > 0 && dx < width && dy > 0 && dy < height, item.title + ' / ' + str)
        }
      }
      fillText(str, x, y)
    }
    drawCover(ctx, item, width, height)
    assert.ok(normalize(copy).includes(normalize(item.title)), item.title)
    shelf.clearRect(0, 0, 128, 192)
    shelf.drawImage(full, 0, 0, 128, 192)
    const pixels = shelf.getImageData(0, 0, 128, 192).data
    const { alpha, contrast, color } = analyze(pixels)
    assert.equal(alpha, 255, item.title)
    assert.ok(contrast > 175, item.title)
    assert.equal(color, item.color, item.title)
    // Compare within this run, independent of platform font rasterization.
    const signature = createHash('sha256').update(pixels).digest('hex')
    assert.ok(!prints.has(signature), item.title)
    prints.add(signature)
  }
})
