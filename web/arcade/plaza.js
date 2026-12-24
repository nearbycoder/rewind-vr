import { gold, ink, mint, oval, paper, poly, rect, red, sparkle, sprite, text } from './ink.js'

const navy = '#162049'
const violet = '#553c88'
const cyan = '#44dfee'
const green = '#20b494'
const orange = '#ff8643'

// The rider's swept-back hair, mirrored shades and red tee match the box art.
const cart = sprite({
  k: ink, s: '#ffac71', p: '#ffd198', g: '#207783', w: '#fffdf1',
  r: '#f52c3e', y: gold, b: '#304475', c: '#65f4e4',
}, [
  '.......kk.....kk................',
  '...kk..kkk..kkkk..kk............',
  '...kkkkkkkkkkkkkkkkk............',
  '....kkkggkkkgggkkkkkk...........',
  '..kkkkkkkkkkkkkkkkkkkk..........',
  '....kkkkkkkkpppppppkk...........',
  '.....kkppspkkkkkkkkkkkk.........',
  '....kkpppkkkwccckkwcckk.........',
  '.....kspsskkccggkkcggkk.........',
  '......kkssskkkkkppkkkpk.........',
  '.......ksspppppppppppk..........',
  '.....kkkrsspkwwwwwwkk...kkk.....',
  '....kryyrkssskrrrrkk...krwrk....',
  '...krrryyrkkkkkkkk....krrwrk....',
  '..ksprrrrrrrrkkgggkkkkrryrk.....',
  '.kpppkrrrrryrrkgggggkrryyk...kk.',
  'krrrkkkkkkkkkkkkkkkkkkkkkkkkkkwk',
  '.kkkwwwwwwwwwwwwwwwwwwwwwwwwwwkk',
  '....kwgbbbcbbbckrrrrrrkbbcbbbwk.',
  '....kwgccgcgggckrywwyrkggcgccwk.',
  '.....kwgggcgggckrryyrrkggcggwk..',
  '.....kwcccccccckrrrrrrkcccccwk..',
  '......kwggcgggcgggcgggcggcgwk...',
  '......kwwwwwwwwwwwwwwwwwwwwwk...',
  '.......kkkkkkkkkkkkkkkkkkkkk....',
  '........kbwwwwwwwwwwwwwwwbk.....',
  '.......kkkkk...........kkkkk....',
  '.......kwcbk...........kwcbk....',
  '.......kcbgk...........kcbgk....',
  '........kkk.............kkk.....',
])

const drone = sprite({ k: ink, p: '#ff70a1', r: '#ee2854', w: paper, b: '#9661b8', y: gold }, [
  '.......kkkkk.......',
  '......kpwrrrk......',
  '.....kkprrrrkk.....',
  '...kkpppppprrrkk...',
  '..kppprrryrrrprrk..',
  '..krkkkkkkkkkkkrk..',
  '.kkkbbbbbbbbbbbkkk.',
  'kpkwwkkkkkkkkkkkrpk',
  'krkwwkwwkkkwwkkkrrk',
  'krkkkkrrwwwrrkkkrrk',
  'krkkkrrrkkkrrrkkrrk',
  '.kkkbbbbbbbbbbbkkk.',
  '...kkppppppprrkk...',
  '....krrrkkkrrrk....',
  '.....kkkrrrkkk.....',
  '........kkk........',
])

const cassette = sprite({ k: ink, w: paper, o: orange, y: gold, u: '#fb602d' }, [
  '.kkkkkkkkkkkkk.',
  'kyyyyyyyyyyyyok',
  'kywwwwwwwwwwyok',
  'kykkkkkkkkkkkok',
  'kykwykkkkywkkok',
  'kykywkoookwykok',
  'kykkkkkkkkkkkok',
  'kyyyyyyyyyyyyok',
  'kouuoooooooouuk',
  '.kkkkkkkkkkkkk.',
])

const palmTop = sprite({ k: '#132748', g: '#108072', m: '#21bc95', y: '#81e68f', h: '#dff589' }, [
  '.............kkk.............',
  '......kkkk..kmygk..kkkk......',
  '.....kyyygkkmyygkkgyyyyk.....',
  '....kymmmmkgymggkgmmyyyyk....',
  '...kyggggmggymgggmgggggmyk...',
  '...kk..kkgmggygmggkk...kkk...',
  '.....kkkygmggygmgmyykkk......',
  '...kkhhyyymgyymgmmmyyyhkk....',
  '..kyymmmmmmggggggggmmmmyyk...',
  '.kyyggggggggggggmgkkggggyyk..',
  '.kyggkkkyymgmgggmmgkk...kgk..',
  '.kkk..kymmgkggkgmmmgk....kk..',
  '.....kymggkkgk.kkgmmgk.......',
  '.....kygkk.kgk...kkmgk.......',
  '.....kkk...kkk.....kkk.......',
])

const patio = sprite({ k: ink, w: paper, o: orange, y: gold, r: red }, [
  '........k........',
  '......kkykk......',
  '....kkywywykk....',
  '..kkyywwywwyykk..',
  '.kyyywwyyywwyyyk.',
  'kyyywwyyyyywwyyyk',
  'koookkoookkoooook',
  '.kkk..kyk..kkk...',
  '......kyk........',
  '.kk.kkkkkkkk.kk..',
  '.krkyyyyyyyyrkk..',
  '.krkkkkkkkkkkrk..',
  '.krrrkkykkrrrkk..',
  '..kkk.kyk.kkk....',
  '...kk.kkk.kk.....',
])

const mime = sprite({ k: ink, w: paper, r: red, g: '#aaa4c6' }, [
  '......kkk......',
  '...kkkkkkkk....',
  '..kkkrkkkkkkkk.',
  '..kkkkkkkkkkk..',
  '...kwwwwwwwk...',
  '...kwkwwwkwk...',
  '...kwkwwwkwk...',
  '...krwwwwwrk...',
  '....kwwrwwk....',
  '.....kkkkk.....',
  '.kk.krrrrrk.kk.',
  'kwwkwwwwwrwkwwk',
  'kwwkkkkkkrkkwwk',
  '.kkkwwwwwrwkkk.',
  '...kkkkkkkkk...',
  '...kwwwwwwwk...',
  '....kkkkkkk....',
  '....kgkkkgk....',
  '....kgk.kgk....',
  '...kkkk.kkkk...',
])

export function drawMime(c, x, y, frame, paid) {
  oval(c, x, y, 10, 3, '#3b416b70')
  mime(c, x - 7, y - 20 - (frame % 45 < 20 ? 1 : 0))
  if (paid) sparkle(c, x, y - 26, gold)
  else {
    rect(c, x - 5, y - 34, 11, 11, ink)
    text(c, '$', x + 1, y - 25, gold, 8, 'center')
  }
}

export function drawBuffer(c, bot, frame) {
  const x = Math.round(bot.x)
  const y = Math.round(bot.y)
  const dir = bot.dir
  if (bot.stun > 0) c.globalAlpha = 0.6
  else {
    for (let i = 0; i < 3; i++) {
      const shift = (frame + i * 13) % 40
      sparkle(c, x - dir * (12 + shift), y - 3 + (i % 2) * 6, paper, 1 + i)
    }
  }
  oval(c, x, y, 17, 5, '#1b265274')
  oval(c, x, y - 3, 15, 5, ink)
  oval(c, x, y - 4, 13, 4, '#f9e1de')
  for (let i = 0; i < 5; i++) {
    rect(c, x - 12 + i * 5 + (bot.stun ? 0 : frame % 4), y - 5, 2, 4, '#aba7d4')
  }
  rect(c, x - 11, y - 17, 22, 12, ink)
  rect(c, x - 10, y - 16, 20, 10, red)
  rect(c, x - 12, y - 9, 24, 4, ink)
  rect(c, x - 11, y - 8, 22, 2, gold)
  rect(c, x - 8, y - 15, 16, 5, ink)
  for (const side of [-1, 1]) {
    rect(c, x + side * 5 - 2, y - 14, 4, 2, paper)
    rect(c, x + side * 4 - 1, y - 13, 2, 2, paper)
  }
  rect(c, x - 5, y - 22, 10, 5, ink)
  rect(c, x - 4, y - 21, 8, 4, frame % 24 < 12 ? red : orange)
  rect(c, x - 3, y - 20, 2, 2, paper)
  c.globalAlpha = 1
  if (bot.stun) sparkle(c, x + 7 * Math.cos(frame / 6), y - 26, gold)
}

const van = sprite({
  k: ink, l: '#b3ffac', m: mint, g: '#069d8a', d: '#226689',
  y: gold, w: paper, r: red, o: orange, b: '#322957',
}, [
  '......kkkkkkkkkkkkkkkkkkkkkkkk......',
  '.....klwwwwwwwwwwwwwwwwwwwwwwlk.....',
  '....klmmmmmmmmmmmmmmmmmmmmmmmmlk....',
  '...klmmmmmmmmmmmmmmmmmmmmmmmmmmlk...',
  '...kmmmmmmmmmmmmmmmmmmmmmmmmmmmmk...',
  '...klkkkkkkkkkkkkkkkkkkkkkkkkkklk...',
  'kkkklkbbbbbbbbbbbbbbbbbbbbbbbbklkkkk',
  'kdgmkkbbbbbbbbbbbbbbbbbbbbbbbbkkmgdk',
  'kggmkkbbbkwwkkkkkkkkkkkkwwkbbbkkmggk',
  '.kkmlkbbbwyywwwwwwwwwwwwyywbbbklmkk.',
  '...klkbbbwoooooooooooooooowbbbklk...',
  '...klkbbbkkkkkkkkkkkkkkkkkkbbbklk...',
  '...klkbbbbbkkkkkkkkkkkkkkbbbbbklk...',
  '...klkbbbkyyyyyyyyyyyyyyyykbbbklk...',
  '...klkbbbkykwwkykkkkykwwkykbbbklk...',
  '...klkbbbkykkkkykkkkykkkkykbbbklk...',
  '...klkbbbkyyyyyyyyyyyyyyyykbbbklk...',
  '...kgkkkkkkkkkkkkkkkkkkkkkkkkkkgk...',
  '...krwrggggggggggggggggggggggrwrk...',
  '...krrrmmmmmmlwwwwwwwwlmmmmmmrrrk...',
  '...kgggggggggkbyyyyyybkgggggggggk...',
  '...kddddddddddddddddddddddddddddk...',
  '...kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk...',
  '....kbbbk..................kbbbk....',
  '....kkkkk..................kkkkk....',
])

export function drawRamp(c, x, y, used) {
  const color = used ? '#8691af' : mint
  poly(c, navy, x - 12, y + 9, x - 8, y - 13, x + 8, y - 13, x + 12, y + 9)
  for (let i = 0; i < 3; i++) {
    const py = y + 4 - i * 6
    poly(c, color, x - 7, py, x, py - 4, x + 7, py, x + 7, py + 3, x, py, x - 7, py + 3)
  }
}

export function drawCart(c, player, frame, boosting, safe, air) {
  const x = Math.round(player.x)
  const ground = Math.round(player.y)
  const y = ground - Math.round(26 * Math.sin(air * Math.PI / 40))
  const flip = player.facing < 0
  const roll = player.moving && frame % 12 < 5 ? 1 : 0
  oval(c, x, ground, 16, 4, '#20215170')
  if (boosting) {
    for (let i = 0; i < 8; i++) {
      const d = 9 + (i * 7 + frame * 2) % 28
      const sx = x - player.dx * d + (i % 3 - 1) * 4
      const sy = y - player.dy * d - (i * 5) % 13
      rect(c, sx - 2, sy, 5, 2, i % 2 ? paper : mint)
    }
  }
  if (safe && frame % 10 < 4) c.globalAlpha = 0.5
  cart(c, x - 16, y - 29 - roll, 1, flip)
  c.globalAlpha = 1
  const top = y - 38 - Math.round(Math.sin(frame / 8))
  poly(c, ink, x - 6, top, x + 6, top, x, top + 6)
  poly(c, mint, x - 4, top + 1, x + 4, top + 1, x, top + 5)
}

export function drawDrone(c, bot, frame) {
  const x = Math.round(bot.x)
  const y = Math.round(bot.y)
  oval(c, x, y, 10, 3, '#20215160')
  const by = y - (bot.stun > 0 ? 14 : 21) + Math.round(Math.sin(frame / 10 + x) * 1.2)
  if (bot.stun > 0) {
    c.globalAlpha = 0.65
    drone(c, x - 9, by)
    c.globalAlpha = 1
    for (let i = 0; i < 3; i++) sparkle(c, x + 9 * Math.cos(frame / 7 + i * 2), by - 4, gold, 2)
    return
  }
  const lamp = frame % 27 < 13 ? red : '#5ad8ff'
  rect(c, x - 6, by - 2, 13, 2, lamp)
  rect(c, x - 8, by, 17, 1, lamp)
  drone(c, x - 9, by)
  rect(c, x - 2, by + 1, 5, 2, lamp)
  rect(c, x - 3, by + 16, 7, 1, paper)
  rect(c, x - 1, by + 17, 3, frame % 4 + 1, cyan)
}

export function drawLoot(c, item, frame) {
  const { x, y, patioSet } = item
  const bob = Math.round(Math.sin(frame / 11 + x) * 2)
  oval(c, x, y, 9, 3, '#29205950')
  oval(c, x, y - 1, 7, 2, '#fff8bc')
  if (patioSet) patio(c, x - 8, y - 19 + bob)
  else cassette(c, x - 7, y - 15 + bob)
  const side = (frame + y) % 56 < 28 ? -1 : 1
  sparkle(c, x + side * 8, y - 16 + bob, '#fffce3', patioSet ? 4 : 2)
}

function shop(c, x, n) {
  const accent = ['#ff9775', '#ff83b7', mint, cyan, gold][n]
  rect(c, x, 0, 104, 62, navy)
  rect(c, x + 3, 4, 98, 49, violet)
  rect(c, x + 7, 4, 90, 46, '#1d2e60')
  rect(c, x + 8, 24, 88, 26, '#265482')
  for (let col = 0; col < 5; col++) {
    const left = x + 11 + col * 17
    rect(c, left, 26, 13, 18, '#4477a5')
    rect(c, left, 32 + col % 2, 10, 10, '#533e80')
    rect(c, left + 2, 34 + col % 2, 8, 3, col % 2 === 0 ? accent : '#908aff')
    rect(c, left - 2, 41, 16, 3, '#1b2a5b')
    rect(c, left - 2, 41, 16, 1, '#95a7f4')
    rect(c, left - 3, 26, 2, 23, navy)
    poly(c, '#baeaff50', left, 32, left + 5, 26, left + 12, 26, left, 40)
  }
  rect(c, x + 6, 5, 92, 20, ink)
  rect(c, x + 7, 5, 90, 2, accent)
  rect(c, x + 7, 24, 90, 2, accent)
  for (let j = 0; j < 3; j++) {
    rect(c, x + 10, 11 + j * 4, 11 - 2 * j, 2, accent)
    rect(c, x + 83 + j * 2, 11 + j * 4, 11 - 2 * j, 2, accent)
  }
  text(c, ['SUNDAE', 'VIDEO', 'GETAWAY', 'KICKS', 'PHONES'][n], x + 52, 21, accent, n === 2 ? 15 : 17, 'center', 'sign')
  rect(c, x + 9, 49, 86, 5, '#8174c1')
  rect(c, x + 5, 54, 94, 3, '#271f59')
  rect(c, x + 4, 57, 96, 2, '#b196e0')
  rect(c, x + 1, 0, 4, 58, '#705287')
  rect(c, x + 1, 3, 2, 49, '#ddb8e2')
  rect(c, x + 6, 59, 92, 3, '#3d4888')
  rect(c, x + 6, 62, 92, 5, '#6c80b6')
}

export function mallFloor(c, ox, oy, frame) {
  // Only visit the visible section of this two-screen tile map.
  rect(c, ox, oy, 320, 202, '#7197be')
  for (let col = Math.floor(ox / 24); col * 24 < ox + 320; col++) {
    for (let row = Math.max(2, Math.floor(oy / 24)); row * 24 < oy + 202; row++) {
      const x = col * 24
      const y = row * 24
      const light = (row + col) % 2
      rect(c, x, y, 23, 23, light ? '#8cc8d2' : '#86bace')
      rect(c, x + 1, y, 22, 1, light ? '#b4dfdc' : '#a4d0dc')
      if ((row + 2 * col) % 5 === 1) {
        rect(c, x + 3, y + 5, 8, 2, '#c6e3e4')
        rect(c, x + 7, y + 8, 6, 1, '#c6e3e4')
      }
    }
  }

  // Porcelain inlays in the concourse, with a polished border around the walls.
  for (const x of [17, 503]) {
    rect(c, x - 4, 62, 8, 266, '#725b9d')
    rect(c, x - 1, 62, 2, 266, '#f1adc1')
  }
  rect(c, 13, 325, 494, 8, '#725b9d')
  rect(c, 13, 328, 494, 2, '#f1adc1')
  for (let x = 30; x < 510; x += 28) {
    poly(c, '#6799bf', x, 195, x + 10, 202, x, 209, x - 10, 202)
    poly(c, '#c0ced8', x, 199, x + 5, 202, x, 205, x - 5, 202)
  }
  for (const side of [0, 510]) {
    rect(c, side, 32, 10, 309, navy)
    rect(c, side + 1, 32, 8, 309, '#534377')
    rect(c, side + 3, 32, 2, 309, '#a298d6')
  }
  rect(c, 0, 337, 520, 8, navy)
  rect(c, 2, 338, 516, 2, '#f5adc7')

  if (oy < 70) for (let n = 0; n < 5; n++) shop(c, n * 104, n)

  rect(c, 226, 27, 68, 44, ink)
  rect(c, 229, 27, 62, 42, '#433974')
  for (let i = 0; i < 4; i++) rect(c, 229, 28 + i * 4, 62, 2, '#7d6db3')
  rect(c, 229, 42, 62, 27, '#211e48')
  rect(c, 230, 68, 60, 22, '#247683')
  rect(c, 230, 88, 60, 2, mint)
  for (let i = 0; i < 6; i++) {
    poly(c, i % 2 ? mint : '#154a6c', 230 + i * 10, 69, 240 + i * 10, 69,
      236 + i * 10, 74, 226 + i * 10, 74)
  }
  oval(c, 260, 67, 21, 5, '#17143698')
  van(c, 242, 42)
  for (const x of [237, 277]) {
    const y = 81 - (frame >> 3) % 4
    poly(c, mint, x, y, x + 3, y - 3, x + 6, y, x + 6, y + 3, x + 3, y, x, y + 3)
  }
}

function palm(c, x, y) {
  rect(c, x - 4, y - 24, 8, 23, ink)
  rect(c, x - 3, y - 24, 5, 23, '#a8605e')
  for (let i = 0; i < 4; i++) rect(c, x - 3, y - 5 - i * 5, 3, 3, '#f6af71')
  palmTop(c, x - 14, y - 33)
}

function planter(c, x, y, w) {
  rect(c, x + 2, y - 8, w - 4, 11, '#514879')
  rect(c, x, y - 19, w, 19, navy)
  rect(c, x + 1, y - 18, w - 2, 9, '#cd778f')
  rect(c, x + 2, y - 17, w - 4, 6, '#245069')
  rect(c, x + 1, y - 9, w - 2, 7, '#f79987')
  rect(c, x + 1, y - 9, w - 2, 2, '#ffd8a6')
  rect(c, x + 4, y - 4, w - 8, 2, '#ba5b79')
  for (let i = 6; i < w - 4; i += 8) {
    oval(c, x + i, y - 17, 5, 5, '#1e7272')
    oval(c, x + i - 1, y - 19, 4, 3, green)
    rect(c, x + i - 1, y - 21, 3, 2, '#a7e885')
  }
  palm(c, x + 12, y - 14)
  if (w > 53) palm(c, x + w - 12, y - 14)
}

function booth(c, x, y, w, sign, color) {
  rect(c, x + 3, y - 35, w - 6, 36, ink)
  rect(c, x + 6, y - 29, w - 12, 23, '#593666')
  for (let i = 0; i < 4; i++) {
    rect(c, x + 12 + i * 12, y - 22 + i % 2, 6, 9, i % 2 ? mint : gold)
    rect(c, x + 11 + i * 12, y - 23 + i % 2, 8, 2, paper)
  }
  rect(c, x + 4, y - 14, w - 8, 12, color)
  rect(c, x + 4, y - 13, w - 8, 2, paper)
  rect(c, x + 11, y - 6, w - 22, 3, '#3f3578')
  rect(c, x - 1, y - 35, w + 2, 10, ink)
  for (let i = 0; i < 8; i++) {
    rect(c, x + i * 8, y - 34, 8, 9, i % 2 ? color : paper)
    rect(c, x + i * 8 + 1, y - 26, 6, 3, i % 2 ? color : paper)
  }
  rect(c, x + 5, y - 49, w - 10, 16, ink)
  rect(c, x + 6, y - 48, w - 12, 1, color)
  text(c, sign, x + w / 2, y - 36, gold, 14, 'center', 'sign')
}

function fountain(c, x, y, frame) {
  oval(c, x, y - 13, 45, 16, navy)
  oval(c, x, y - 14, 43, 15, '#87588d')
  oval(c, x, y - 19, 45, 15, '#ffd19f')
  oval(c, x, y - 19, 40, 12, '#116c9e')
  oval(c, x, y - 18, 39, 10, cyan)
  oval(c, x, y - 20, 20, 5, '#1e7b9c')
  rect(c, x - 6, y - 38, 12, 18, '#854f87')
  rect(c, x - 5, y - 38, 5, 17, '#ffa28c')
  oval(c, x, y - 37, 18, 7, '#b85b83')
  oval(c, x, y - 40, 19, 7, '#ffc58d')
  oval(c, x, y - 40, 16, 5, cyan)
  for (const side of [-1, 1]) {
    for (let i = 0; i < 7; i++) {
      const t = ((frame / 32 + i / 7) % 1)
      rect(c, x + side * (15 + 12 * t), y - 41 - t * 14 + t * t * 40, 3, 4, i % 2 ? paper : cyan)
      rect(c, x + side * 12 * t, y - 41 - t * (1 - t) * 60, 2, 4, i % 2 ? cyan : paper)
    }
    sparkle(c, x + side * 25, y - 16, '#c6fffb', 2)
  }
}

export function drawIsland(c, block, frame) {
  const { x, y, w, h, type } = block
  oval(c, x + w / 2 + 1, y + h - 3, w / 2 + 4, 8, '#3b416b68')
  if (type === 'pool') fountain(c, x + w / 2, y + h, frame)
  else if (type) booth(c, x, y + h, w, type, type === 'PRETZEL' ? red : '#9b70ed')
  else planter(c, x, y + h, w)
}

export function basket(c, bag, boost, cooling, canBribe) {
  const count = bag.length
  rect(c, 0, 221, 320, 19, ink)
  rect(c, 0, 221, 320, 1, mint)
  text(c, 'CART', 6, 235, paper)
  for (let i = 0; i < 3; i++) {
    rect(c, 42 + i * 17, 226, 15, 10, '#393c65')
    if (bag[i]?.patioSet) patio(c, 41 + i * 17, 224)
    else if (i < count) cassette(c, 42 + i * 17, 226)
  }
  const prompt = canBribe ? 'PAY MIME 50' : count === 3 ? 'FULL! TO VAN' : count ? 'BANK AT VAN' : 'GRAB LOOT'
  text(c, prompt, 155, 235, count || canBribe ? gold : mint, 8, 'center')
  text(c, 'BOOST', 219, 235)
  for (let i = 0; i < 7; i++) {
    rect(c, 264 + i * 7, 227, 5, 8, '#393c65')
    if (boost * 7 > i + 0.28) rect(c, 264 + i * 7, 227, 5, 8, cooling ? orange : mint)
  }
}
