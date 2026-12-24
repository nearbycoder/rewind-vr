// This order is also the cabinet's cartridge selector. Keep saves keyed by id.
import { Mall } from './mall.js'
import { Midnight } from './midnight.js'
import { Butter } from './butter.js'
import { Splice } from './splice.js'

const cartridges = [Mall, Midnight, Butter, Splice]
export const games = cartridges.map(cartridge => cartridge.info)

export function createGame(index = 0, seed = 1) {
  const Cartridge = (Number.isInteger(index) && cartridges[index]) || cartridges[0]
  return new Cartridge(seed)
}
