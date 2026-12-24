import assert from 'node:assert/strict'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { createCanvas, GlobalFonts } from '@napi-rs/canvas'
import { catalog } from '../content/catalog.mjs'
import { drawTrailer, duration } from '../web/cinema/trailers.js'
import { hooks } from '../web/cinema/hooks.js'
import { previewCue, splitCopy } from '../web/cinema/preview.js'

// Exercise the same font files as the player. The renderer itself doesn't
// register fonts, create a surface, reach into the DOM or own a playback clock.
for (const [name, weight] of [
  ['Barlow', 700], ['Barlow Condensed', 700], ['Barlow Condensed', 900],
  ['Space Mono', 700], ['Press Start 2P', 400],
]) {
  const slug = name.toLowerCase().replaceAll(' ', '-')
  const file = new URL('../node_modules/@fontsource/' + slug + '/files/' + slug + '-latin-' + weight + '-normal.woff2', import.meta.url)
  GlobalFonts.registerFromPath(fileURLToPath(file), name)
}

function surface(w = 320, h = 240) {
  return createCanvas(w, h).getContext('2d')
}

function render(c, item, time) {
  const { width, height } = c.canvas
  drawTrailer(c, item, time, width, height)
  return Buffer.from(c.getImageData(0, 0, width, height).data)
}

function assertSame(actual, expected, label) {
  assert.ok(actual.equals(expected), label)
}

test('a seek is independent of history, including negative and fractional loop times', () => {
  assert.equal(duration, 24)
  const c = surface()
  const times = [0, 1.375, 7.2457, 12.64, 16.444444, 21.5, 23.999]
  for (const item of [...catalog.slice(0, 8), catalog[9], catalog[19], catalog[383]]) {
    const frozen = Object.freeze({ ...item, cast: Object.freeze([...item.cast]) })
    for (const time of times) {
      const expected = render(c, frozen, time)
      render(c, catalog[(item.id + 5) % 8], 4.5)
      for (const offset of [0, -duration * 3, duration * 11]) {
        assertSame(render(c, frozen, time + offset), expected, item.title + ' at ' + (time + offset))
      }
    }
  }
  for (const time of [NaN, Infinity, -Infinity]) {
    assertSame(render(c, catalog[0], time), render(c, catalog[0], 0), 'invalid clock starts on the first frame')
  }
  for (const time of [Number.MAX_VALUE, -Number.MAX_VALUE]) {
    assertSame(render(c, catalog[0], time), render(c, catalog[0], time % duration), 'wrap before scaling the clock')
  }
})

function state(c) {
  const matrix = c.getTransform()
  return {
    transform: [matrix.a, matrix.b, matrix.c, matrix.d, matrix.e, matrix.f],
    dash: c.getLineDash(), alpha: c.globalAlpha, operation: c.globalCompositeOperation,
    lineJoin: c.lineJoin, lineCap: c.lineCap, lineWidth: c.lineWidth,
    fill: c.fillStyle, stroke: c.strokeStyle, font: c.font, align: c.textAlign,
    baseline: c.textBaseline, direction: c.direction, spacing: c.letterSpacing,
    shadow: c.shadowColor, filter: c.filter,
  }
}

test('drawTrailer preserves caller state, honors the caller transform and clips overscan', () => {
  const c = surface(364, 264)
  c.fillStyle = '#3260f2'
  c.fillRect(0, 0, 364, 264)
  c.translate(23, 11)
  c.scale(.5, .5)
  c.globalAlpha = .25
  c.globalCompositeOperation = 'multiply'
  c.font = '20px monospace'
  c.textAlign = 'right'
  c.textBaseline = 'top'
  c.direction = 'rtl'
  c.letterSpacing = '2px'
  c.setLineDash([4, 7])
  c.lineWidth = 15
  c.shadowColor = 'red'
  c.strokeStyle = '#fbf1ae'
  const before = state(c)
  const reference = surface()
  for (const i of [0, 1, 2, 3, 4, 5, 6, 7, 9, 19, 41, 383]) {
    drawTrailer(c, catalog[i], 5.75)
    assert.deepEqual(state(c), before, 'preserve state after ' + i)
    const frame = Buffer.from(c.getImageData(23, 11, 320, 240).data)
    // Moving the drawing origin changes Skia's gradient dithering by a
    // few intensity levels. Direct seeks at the same origin are exact above.
    assert.ok(motion(frame, render(reference, catalog[i], 5.75)) < .001, 'half-scaled caller transform for ' + i)
    for (const [x, y] of [[22, 74], [343, 55], [102, 10], [93, 251]]) {
      assert.deepEqual([...c.getImageData(x, y, 1, 1).data], [50, 96, 242, 255])
    }
  }
  const prior = Buffer.from(c.getImageData(0, 0, 364, 264).data)
  drawTrailer(c, catalog[0], 5, 0, 240)
  drawTrailer(c, catalog[1], 7, 320, -1)
  drawTrailer(c, catalog[2], 3, Infinity, 240)
  assertSame(Buffer.from(c.getImageData(0, 0, 364, 264).data), prior, 'invalid screen size is a no-op')
})

function motion(a, b) {
  let changed = 0
  for (let i = 0; i < a.length; i += 4) {
    const delta = Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2])
    if (delta > 16) changed++
  }
  return changed / (a.length / 4)
}

test('featured reels stay animated, fill both 4:3 sizes, and cut between distinct shots', () => {
  for (const item of catalog.slice(0, 8)) {
    const c = surface()
    let prev, changes = 0
    for (let i = 0; i < 48; i++) {
      c.clearRect(0, 0, 320, 240)
      const frame = render(c, item, i / 2)
      for (let j = 3; j < frame.length; j += 4) {
        if (frame[j] !== 255) assert.fail('unexpected transparency in ' + item.title + ' at ' + i / 2)
      }
      if (prev) {
        const ratio = motion(prev, frame)
        assert.ok(ratio > .005, 'frozen frame in ' + item.title + ' at ' + i / 2)
        if (ratio > .55) changes++
      }
      prev = frame
    }
    assert.ok(changes >= 4, item.title + ' needs several distinct shots')
    const full = surface(640, 480)
    drawTrailer(full, item, 1.5)
    assertSame(Buffer.from(full.getImageData(0, 0, 640, 480).data), render(full, item, 25.5), 'default size for ' + item.title)
  }
})

const normalize = s => s.toUpperCase().replace(/[^A-Z0-9]/g, '')

test('all catalogue records render their own title, and the shelf previews carry the full pitch and cast', () => {
  const c = surface(160, 120)
  const lines = []
  const fill = c.fillText.bind(c)
  c.fillText = (line, ...args) => {
    // Extruded letters paint the same words twice, at offset baselines.
    if (lines.at(-1) !== String(line)) lines.push(String(line))
    fill(line, ...args)
  }
  function text(item, at) {
    lines.length = 0
    drawTrailer(c, item, at, 160, 120)
    return normalize(lines.join(' '))
  }
  const coldOpens = new Set()
  for (const item of catalog) {
    assert.ok(text(item, 21.5).includes(normalize(item.title)), 'title card for ' + item.title)
    if (item.id < 8) continue
    const { hook } = previewCue(item)
    if (item.id < 384) {
      assert.ok(hooks[item.id], 'missing first-edition hook ' + item.id)
      assert.ok(!coldOpens.has(hook), 'duplicate opening line ' + hook)
      coldOpens.add(hook)
    }
    assert.ok(text(item, 1.5).includes(normalize(hook)), item.title)
    const parts = splitCopy(item.description, true)
    assert.equal(parts.join(' '), item.description)
    assert.ok(text(item, 6.1).includes(normalize(parts[0])), 'first plot beat of ' + item.title)
    assert.ok(text(item, 12.3).includes(normalize(parts[1])), 'last plot beat of ' + item.title)
    const billing = text(item, 17.5)
    for (const name of item.cast) assert.ok(billing.includes(normalize(name)), name + ' in ' + item.title)
  }
})

test('new and sparse records get a deterministic animated preview without a custom cue', () => {
  const c = surface()
  for (const item of [
    { id: 9001, genre: 'Arcade', title: 'Extra Credit', kind: 'game', description: 'Practice makes mayhem.' },
    { id: 9002, genre: 'New Wave', title: 'One More Trip Around the Block', kind: 'movie', cast: [] },
    { id: 9003 },
  ]) {
    for (const t of [1, 5, 11, 17, 21]) {
      const a = render(c, item, t)
      assert.ok(motion(a, render(c, item, t + .5)) > .001)
      assertSame(a, render(c, item, t - duration), 'seek on ' + item.id)
    }
  }
})
