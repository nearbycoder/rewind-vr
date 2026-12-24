// Redraw from the project root with node tools/storefront.mjs.
import { mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { save } from './paint.mjs'
import { Pixels } from './storefront/pixels.mjs'
import { street, shade } from './storefront/street.mjs'
import { interior } from './storefront/interior.mjs'
import { windows, soffit } from './storefront/windows.mjs'
import { marquee } from './storefront/marquee.mjs'
import { details } from './storefront/details.mjs'
import { coupe } from './storefront/coupe.mjs'
import { pavement, puddles, highGround } from './storefront/pavement.mjs'
import { colorSteps, diffusion, highlights } from './storefront/light.mjs'

/** Build one native-resolution canvas in memory, with no output side effects. */
export function storefront() {
  const frame = new Pixels(900, 400, 0x0a1030)
  street(frame)
  interior(frame)
  windows(frame)
  soffit(frame)
  marquee(frame)
  // The wet lot samples the finished shop. The foreground objects cast
  // their own much shorter reflections over that first pass.
  pavement(frame)
  details(frame)
  coupe(frame)
  highGround(frame)
  puddles(frame)
  highlights(frame)
  diffusion(frame, .46)
  shade(frame)
  colorSteps(frame, 36)
  return frame.canvas()
}

if (fileURLToPath(import.meta.url) === process.argv[1]) {
  const directory = new URL('../public/images/', import.meta.url)
  mkdirSync(directory, { recursive: true })
  save(storefront(), fileURLToPath(new URL('storefront.png', directory)))
}
