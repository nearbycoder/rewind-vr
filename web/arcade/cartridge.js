// One clock for the rules, animation and input repeat. Rendering never advances it.
const buttons = ['left', 'right', 'up', 'down', 'action']
const rate = 60
export const dt = 1 / rate
export const clamp = (x, min, max) => Math.max(min, Math.min(x, max))
export const repeat = (age, delay = 17, period = 7) =>
  age === 1 || (age > delay && (age - 1 - delay) % period === 0)

export class Cartridge {
  constructor(seed) {
    this.seed = seed >>> 0
    this.frame = 0
    this.fraction = 0
    this.release()
    this.score = 0
    this.cue = ''
    this.over = false
    this.won = false
  }

  get time() { return this.frame / rate }
  get remaining() { return 60 - this.time }

  release() {
    this.keys = {}
    this.held = {}
    this.taps = {}
  }

  // Browser key and touch events can both begin and end between two host frames.
  tap(key) {
    if (!this.over) this.taps[key] = (this.taps[key] || 0) + 1
  }

  random() {
    this.seed = (Math.imul(this.seed, 1664525) + 1013904223) >>> 0
    return this.seed / 4294967296
  }

  step(seconds, input = {}) {
    if (this.over || !Number.isFinite(seconds) || seconds <= 0) return

    // A press may last less than one simulation tick on a 90/120 Hz headset.
    for (const key of buttons) {
      const down = !!input[key]
      if (down && !this.held[key] && !this.taps[key]) this.tap(key)
      this.held[key] = down
    }

    this.fraction += Math.min(seconds, 60) * rate
    while (this.fraction >= 1 - 1e-8 && !this.over) {
      this.fraction--
      this.frame++
      for (const key of buttons) {
        this.keys[key] = this.taps[key] ? 1 : this.held[key] ? this.keys[key] + 1 : 0
        if (this.taps[key]) this.taps[key]--
      }
      this.update(this.keys)
      if (!this.over && this.remaining <= 0) this.finish(false)
    }
  }

  finish(won) {
    this.won = won
    this.over = true
    this.fraction = 0
    if (won) this.score += Math.ceil(this.remaining) * 25
    this.cue = won ? 'win' : 'lose'
  }

  draw(ctx, width = 640, height = 480) {
    ctx.save()
    ctx.scale(width / 320, height / 240)
    ctx.beginPath()
    ctx.rect(0, 0, 320, 240)
    ctx.clip()
    ctx.imageSmoothingEnabled = false
    ctx.globalAlpha = 1
    ctx.textBaseline = 'alphabetic'
    try {
      this.paint(ctx)
    } finally {
      ctx.restore()
    }
  }
}
