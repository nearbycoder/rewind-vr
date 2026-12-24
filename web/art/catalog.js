import {inks, typography, letter} from './lettering.js'
import {backdrop} from './places.js'
import {directionFor} from './direction.js'
import {landmarks} from './landmarks.js'
import {vehicles} from './vehicles.js'
import {cosmos} from './cosmos.js'
import {machines} from './machines.js'
import {people} from './people.js'
import {gothic} from './gothic.js'
import {animals} from './animals.js'
import {feathers} from './feathers.js'
import {analog} from './analog.js'
import {athletes} from './athletes.js'
import {relics} from './relics.js'
import {curios} from './curios.js'
import {treats} from './treats.js'
import {accents} from './accents.js'

const subjects = {
  ...landmarks, ...vehicles, ...cosmos, ...machines, ...people, ...gothic, ...animals, ...feathers,
  ...analog, ...athletes, ...relics, ...curios, ...treats, ...accents,
}

export function catalogCover(a) {
  const {item,group} = a
  const p = inks(item)
  const [place,subject,style,side] = directionFor(item).split(' ')
  if (!Object.hasOwn(subjects,subject)) throw new Error(`Unknown subject "${subject}" on cover ${item.id}`)
  const layout = typography(item,style,side)
  group(0,layout.top?137:1,0,() => {
    backdrop(a,p,place)
    subjects[subject](a,p,subject)
  })
  letter(a,p,layout)
}
