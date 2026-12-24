// Artwork is authored on a 320 x 240 grid. Integer edges stay crisp at 1x and 2x.
export const ink = '#12102b'
export const paper = '#fff7da'
export const gold = '#ffd646'
export const mint = '#5effd2'
export const red = '#ff4969'

export function rect(c, x, y, w, h, color) {
  c.fillStyle = color
  c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h))
}

export function poly(c, color, ...points) {
  c.fillStyle = color
  c.beginPath()
  c.moveTo(Math.round(points[0]), Math.round(points[1]))
  for (let i = 2; i < points.length; i += 2) c.lineTo(Math.round(points[i]), Math.round(points[i + 1]))
  c.closePath()
  c.fill()
}

export function oval(c, x, y, rx, ry, color) {
  c.fillStyle = color
  c.beginPath()
  c.ellipse(Math.round(x), Math.round(y), rx, ry, 0, 0, 2 * Math.PI)
  c.fill()
}

// Compile each hand-drawn stamp once, merging neighboring pixels of the same ink.
export function sprite(palette, rows) {
  const runs = new Map()
  for (let y = 0; y < rows.length; y++) {
    const row = rows[y]
    for (let x = 0; x < row.length;) {
      const color = palette[row[x]]
      let end = x + 1
      while (row[x] === row[end]) end++
      if (color) {
        if (!runs.has(color)) runs.set(color, [])
        runs.get(color).push(x, y, end - x)
      }
      x = end
    }
  }
  return (c, x, y, scale = 1, flip = false) => {
    x = Math.round(x)
    y = Math.round(y)
    for (const [color, pixels] of runs) {
      c.fillStyle = color
      for (let i = 0; i < pixels.length; i += 3) {
        const dx = flip ? rows[0].length - pixels[i] - pixels[i + 2] : pixels[i]
        c.fillRect(x + dx * scale, y + pixels[i + 1] * scale, pixels[i + 2] * scale, scale)
      }
    }
  }
}

// All text coordinates denote the baseline. Use 8 for a native pixel font cell.
export function text(c, str, x, y, color = paper, size = 8, align = 'left', family = 'pixel') {
  c.font = family === 'pixel' ? '400 ' + size + 'px "Press Start 2P", monospace' :
    family === 'sign' ? '900 ' + size + 'px "Barlow Condensed", sans-serif' :
      '700 ' + size + 'px "Space Mono", monospace'
  c.fillStyle = color
  c.textAlign = align
  c.fillText(str, Math.round(x), Math.round(y))
}

export function sparkle(c, x, y, color, size = 3) {
  rect(c, x - size, y, 2 * size + 1, 1, color)
  rect(c, x, y - size, 1, 2 * size + 1, color)
  rect(c, x - 1, y - 1, 3, 3, color)
  rect(c, x, y, 1, 1, '#fff')
}

export function popup(c, msg, x, y, color = gold) {
  const width = msg.length * 8 + 8
  rect(c, x - width / 2, y - 10, width, 14, ink)
  text(c, msg, x, y, color, 8, 'center')
}

const star = sprite({ a: '#ffa131', b: gold, w: paper }, [
  '.....a.....',
  '....aba....',
  '....aba....',
  'aaabwwbbaaa',
  '.abwwbbbba.',
  '..abbbbba..',
  '...bbbba...',
  '..abbbbba..',
  '..abbaaba..',
  '..aa...aa..',
])

const clock = sprite({ a: paper }, [
  '...aaaaa...',
  '..aa...aa..',
  '.a...a...a.',
  'aa...a...aa',
  'a....a....a',
  'a....aaa..a',
  'a.........a',
  'aa.......aa',
  '.a.......a.',
  '..aa...aa..',
  '...aaaaa...',
])

export function hud(c, game, status, accent, bg = ink) {
  rect(c, 0, 0, 320, 19, bg)
  rect(c, 0, 18, 320, 1, accent)
  star(c, 6, 4)
  text(c, String(game.score).padStart(6, '0'), 22, 13)
  text(c, status, 160, 13, accent, 8, 'center')
  clock(c, 279, 4)
  const warning = game.remaining <= 10 && game.frame % 36 < 22
  text(c, String(Math.ceil(game.remaining)).padStart(2, '0'), 313, 14, warning ? red : paper, 10, 'right')
}
