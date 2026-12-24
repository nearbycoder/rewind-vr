// The browser's Store and the real WebAssembly game supply the reference for smoke.c.
import assert from 'node:assert/strict'
import { catalog, colors, genres } from '../content/catalog.mjs'
import { byId, configuration } from '../content/campaigns.js'
import { Action, Note, Phase, Status, fields } from '../content/contract.js'
import * as abi from '../vendor/blood-xr/host/abi.js'
import { makeTitles, Store } from '../web/engine/store.js'

const frames = 90
const controls = new Float32Array(24)
controls[1] = controls[3] = 1
controls.fill(-1, 7, 10)
const bits = view => new Uint32Array(view.buffer, view.byteOffset, view.length)

// FNV-1a over 32-bit words, including the bit-cast instance colors.
function mix(hash, ...buffers) {
  for (const data of buffers) for (const word of bits(data)) hash = Math.imul(hash ^ word, 16777619)
  return hash >>> 0
}

// Synthetic floor-relative stereo input. No headset profile or recorded tracking data.
export function inputAt(n) {
  const input = new Float32Array(abi.IN_WORDS)
  const t = n / 90
  const x = 0.08 * Math.sin(4 * t)
  input[abi.IN_TIME] = t
  input[abi.IN_DT] = 1 / 90
  input[abi.IN_MODE] = abi.MODE_VR
  input[abi.IN_VIEW_COUNT] = 2
  input[abi.IN_REFRESH_HZ] = 90
  input[abi.IN_BEAT] = abi.NO_BEAT
  input.set([x,1.6,0, 0,0,0,1], abi.IN_HEAD)
  for (let i = 0; i < 2; i++) {
    const side = i ? 1 : -1
    const eye = abi.IN_VIEWS + i * abi.VIEW_STRIDE
    input.set([1,0,0,0, 0,1,0,0, 0,0,1,0, -x-side*.032,-1.6,0,1], eye)
    input.set([1,0,0,0, 0,1,0,0, 0,0,-1.001,-1, 0,0,-.1,0], eye + 16)
    const hand = abi.IN_HANDS + i * abi.HAND_STRIDE
    input[hand + abi.HAND_KIND] = abi.HAND_CONTROLLER
    input[hand + abi.HAND_TRACKED] = abi.TRACKED_GRIP | abi.TRACKED_AIM
    const pose = [x+side*.25,1.2+.08*Math.sin(t*5+i),-.45, 0,0,0,1]
    input.set(pose, hand + abi.HAND_GRIP)
    input.set(pose, hand + abi.HAND_AIM)
    if (i === 1 && n >= 30 && n < 35) {
      input[hand + abi.HAND_TRIGGER] = 1
      input[hand + abi.HAND_BUTTONS] = abi.BTN_TRIGGER
    }
  }
  return input
}

function scene(x) {
  let hash = 2166136261, maxVertices = 0, maxIndices = 0
  x.sync({
    setMesh(id, vertices, indices) {
      maxVertices = Math.max(maxVertices, vertices.length)
      maxIndices = Math.max(maxIndices, indices.length)
      hash = mix(hash, vertices, indices)
    },
    setMaterials(table, count) {
      hash = mix(hash, table.subarray(0, count * abi.MATERIAL_STRIDE))
    }
  })
  assert.ok(maxVertices && maxIndices && x.out[abi.OUT_MATERIAL_COUNT])
  return { hash, maxVertices, maxIndices }
}

// Use sparse C initializers so the command can be run on a device with just its shared library.
function sparse(words) {
  const nonzero = []
  bits(words).forEach((v, i) => { if (v) nonzero.push(`[${i}]=${v}u`) })
  return `{${nonzero.join(',')}}`
}
function array(type, name, values) {
  const lines = Array.from(values, (n, i) => (i % 16 ? '' : '\n  ') + n)
  return `static const ${type} ${name}[] = {${lines.join(',')}};\n`
}

export async function replay(wasm) {
  const campaign = byId('career'), options = { seed: 42 }
  const s = (await Store.load(wasm, { catalog, colors, genres })).start(campaign, options)
  const { x, a } = s
  const { cash, target } = a, charge = s.total
  const commands = [
    [Action.CARD, 0, Note.MEMBER],
    [Action.PICK, target, Note.PICKED],
    [Action.SCAN, 0, Note.SCANNED],
    [Action.CHARGE, 0, Note.PAID],
    [Action.CHARGE, 0, Note.CANT_NOW],
  ]
  s.step(.5)
  for (const [op, arg, note] of commands) assert.equal(s.act(op, arg), note, `command ${op}`)
  assert.ok(charge > 0)
  assert.equal(a.cash, cash + charge)
  assert.equal(a.phase, Phase.RECEIPT)
  assert.equal(s.stock[target].status, Status.RENTED)
  const paid = s.save()
  assert.equal(s.act(Action.NEXT), Note.ARRIVED)
  const next = s.save()
  assert.notDeepEqual(next, paid)
  const invalid = structuredClone(paid)
  invalid.data[0]++
  assert.equal(s.restore(invalid), false)
  assert.deepEqual(s.save(), next)
  assert.ok(s.restore(paid))
  assert.deepEqual(s.save(), paid)

  const bridge = x.e.blood_alloc(controls.byteLength, 16) >>> 0
  assert.ok(bridge)
  const inputs = [], hashes = []
  let hash = 2166136261, pressed = false
  for (let n = 0; n < frames; n++) {
    const input = inputAt(n)
    inputs.push(sparse(input))
    // A Wasm allocation may have grown memory since the last frame.
    new Float32Array(x.e.memory.buffer, x.at.input, input.length).set(input)
    const c = new Float32Array(x.e.memory.buffer, bridge, controls.length)
    c.set(controls)
    if (n) c[3] = 0 // Go to the counter once, as the browser host does.
    x.e.store_controls(x.h, bridge, c.length)
    x.frame()
    x.e.store_signal(x.h, bridge, controls.length)
    const signal = new Float32Array(x.e.memory.buffer, bridge, controls.length)
    pressed ||= signal[11] === 1
    const count = x.out[abi.OUT_INSTANCES], draws = x.out[abi.OUT_DRAWS]
    assert.ok(count && draws && x.out[abi.OUT_TRIANGLES])
    hash = mix(hash, x.out, x.inst.subarray(0, count * abi.INSTANCE_STRIDE),
      x.draws.subarray(0, draws * abi.DRAW_STRIDE),
      x.events.subarray(0, x.out[abi.OUT_EVENTS] * abi.EVENT_STRIDE),
      x.env, x.input.subarray(abi.IN_HEAD, abi.IN_HEAD + 7),
      x.input.subarray(abi.IN_VIEWS, abi.IN_VIEWS + 2 * abi.VIEW_STRIDE), signal)
    hashes.push(hash)
  }
  assert.ok(pressed, 'the controller trigger reached the game')
  const geometry = scene(x)
  const final = s.save()
  const clock = 2 + fields.Ledger.indexOf('shift_time')
  assert.ok(final.data[clock] > paid.data[clock], 'the shift advanced during the frames')
  const constants = Object.entries(abi).filter(([, value]) => Number.isInteger(value))
  const header = [
    ...constants.map(([key, value]) => `#define ${key} ${value}`),
    `#define NEXT ${Action.NEXT}\n#define ARRIVED ${Note.ARRIVED}`,
    `#define CASH ${2 + fields.Ledger.indexOf('cash')}\n#define TOTAL ${2 + fields.Ledger.indexOf('last_total')}`,
    `#define GEOMETRY_HASH ${geometry.hash}u`,
    `static float vertices[${geometry.maxVertices}]; static uint32_t indices[${geometry.maxIndices}];`,
    `static float instances[${x.size.inst}]; static uint32_t draws[${x.size.draws}], events[${x.size.events}];`,
    array('uint32_t', 'expected_cfg', x.booted.words),
    array('int32_t', 'campaign', configuration(campaign, options)),
    array('int32_t', 'titles', makeTitles(catalog, genres, colors)),
    `static const int32_t commands[][3] = {${commands.map(cmd => `{${cmd}}`).join(',')}};`,
    array('int32_t', 'paid', paid.data),
    array('int32_t', 'final_save', final.data),
    array('float', 'initial_controls', controls),
    `static const uint32_t inputs[][IN_WORDS] = {\n${inputs.join(',\n')}\n};`,
    array('uint32_t', 'frame_hashes', hashes),
  ]
  x.free()
  return header.join('\n') + '\n'
}
