import {studio, paper} from './ink.js'
import {jurassic} from './parking.js'
import {dialUp} from './modem.js'
import {lastRewind} from './rewind.js'
import {mallCop} from './security.js'
import {myDad} from './family.js'
import {bloodCircuit} from './circuit.js'
import {shoppingCart} from './cart.js'
import {finalCountdown} from './midnight.js'
import {catalogCover} from './catalog.js'

const premieres = [jurassic, dialUp, lastRewind, mallCop, myDad, bloodCircuit, shoppingCart, finalCountdown]

/** Draw a full-bleed, 2:3 box front at the current canvas origin. */
export function drawCover(ctx, item, width = 360, height = 540) {
  ctx.save()
  try {
    ctx.scale(width / 360, height / 540)
    ctx.beginPath()
    ctx.rect(0, 0, 360, 540)
    ctx.clip()
    ctx.textAlign = 'left'
    ctx.textBaseline = 'alphabetic'
    ctx.lineJoin = 'round'
    ctx.lineCap = 'round'
    const a = studio(ctx, item)
    const paint = premieres[item.id] || catalogCover
    paint(a)
    paper(a)
  } finally {
    ctx.restore()
    ctx.beginPath()
  }
}
