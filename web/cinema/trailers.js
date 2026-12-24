import { ink, mod } from './ink.js'
import { parking } from './parking.js'
import { dial } from './dial.js'
import { rewind } from './rewind.js'
import { security } from './security.js'
import { dadComedy } from './dad.js'
import { circuit } from './circuit.js'
import { cart } from './cart.js'
import { countdown } from './countdown.js'
import { preview } from './preview.js'

export const duration = 24

const reels = [parking, dial, rewind, security, dadComedy, circuit, cart, countdown]

/** Paint one complete, independently seekable 4:3 frame. Time is in seconds. */
export function drawTrailer(ctx, item, time, width = 640, height = 480) {
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) return
  // Quantize the playhead after wrapping so repeated seeks land on the same cut.
  const t = Number.isFinite(time) ? mod(Math.round((time % duration) * 1e6), duration * 1e6) / 1e6 : 0
  ctx.save()
  try {
    ctx.scale(width / 640, height / 480)
    ctx.beginPath()
    ctx.rect(0, 0, 640, 480)
    ctx.clip()
    ctx.globalAlpha = 1
    ctx.globalCompositeOperation = 'source-over'
    ctx.lineCap = ctx.lineJoin = 'round'
    ctx.setLineDash([])
    ctx.textBaseline = 'alphabetic'
    ctx.direction = 'ltr'
    if ('letterSpacing' in ctx) ctx.letterSpacing = '0px'
    if ('wordSpacing' in ctx) ctx.wordSpacing = '0px'
    ctx.shadowColor = 'transparent'
    ctx.filter = 'none'
    const p = ink(ctx)
    const draw = reels[item.id] ?? preview
    draw(p, t, item)
  } finally {
    ctx.restore()
  }
}
