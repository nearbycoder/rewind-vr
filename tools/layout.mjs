import {layout} from '../content/layout.js'
import {writeFileSync,readFileSync} from 'node:fs'
const num = value => Number(value).toFixed(5)
const pose = ([x,y,z,d]) => 'at('+[x,y,z,d*Math.PI/180].map(num).join(', ')+')'
const lines=['/// Generated from content/layout.js.', 'namespace rewind','',
  'fn Room.plan(mut r: Room, mut w: bxr.World, mut l: bxr.interact.Locomotion) {']
for (const {pose:p,columns,rows,first,label,island} of layout.racks) {
  if (!Number.isInteger(columns)||!Number.isInteger(rows)||columns<1||rows<1||columns*rows>160) throw Error('Invalid rack')
  lines.push('    r.rack(mut w, mut l, '+pose(p)+', '+[columns,rows,first,label,Math.abs(p[3])===90].join(', ')+')')
  if (island) lines.push('    r.spines(mut w, '+pose([p[0],p[1],p[2]-.181,p[3]+180])+', '+columns+', '+rows+', '+label+')')
}
lines.push('}', '', 'fn station(n: i32) -> bxr.input.Pose {')
layout.stations.forEach((entry,i)=>lines.push('    if n == '+i+' { return '+pose(entry.pose)+' }'))
lines.push('    '+pose(layout.stations[0].pose),'}')
const file = new URL('../game/layout.blood',import.meta.url)
const source=lines.join('\n')+'\n'
if (process.argv.includes('--check')) {
  if (readFileSync(file,'utf8')!==source) throw Error('Run node tools/layout.mjs')
} else writeFileSync(file,source)
