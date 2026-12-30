// Big pixel letters, drawn here. Two blocks thick, seven tall.
const glyphs = {
  A: ['.####.', '##..##', '##..##', '######', '##..##', '##..##', '##..##'],
  C: ['.#####', '##....', '##....', '##....', '##....', '##....', '.#####'],
  E: ['######', '##....', '##....', '#####.', '##....', '##....', '######'],
  F: ['######', '##....', '##....', '#####.', '##....', '##....', '##....'],
  H: ['##..##', '##..##', '##..##', '######', '##..##', '##..##', '##..##'],
  I: ['##', '##', '##', '##', '##', '##', '##'],
  K: ['##..##', '##.##.', '####..', '###...', '####..', '##.##.', '##..##'],
  L: ['##....', '##....', '##....', '##....', '##....', '##....', '######'],
  M: ['##....##', '###..###', '########', '##.##.##', '##....##', '##....##', '##....##'],
  N: ['##..##', '###.##', '######', '######', '##.###', '##..##', '##..##'],
  O: ['.####.', '##..##', '##..##', '##..##', '##..##', '##..##', '.####.'],
  P: ['#####.', '##..##', '##..##', '#####.', '##....', '##....', '##....'],
  R: ['#####.', '##..##', '##..##', '#####.', '##.##.', '##..##', '##..##'],
  S: ['.#####', '##....', '##....', '.####.', '....##', '....##', '#####.'],
  T: ['######', '..##..', '..##..', '..##..', '..##..', '..##..', '..##..'],
  W: ['##....##', '##....##', '##....##', '##.##.##', '########', '###..###', '##....##'],
  Y: ['##..##', '##..##', '##..##', '.####.', '..##..', '..##..', '..##..'],
  ' ': ['...', '...', '...', '...', '...', '...', '...'],
}

/** one line of letters as an svg, sized by its height in blocks so every line on a page uses the same block */
function line(text) {
  let d = '', x = 0
  for (const ch of text.toUpperCase()) {
    const rows = glyphs[ch]
    if (!rows) throw new Error(`no big letter for "${ch}"`)
    rows.forEach((row, y) => { for (const run of row.matchAll(/#+/g)) d += `M${x + run.index} ${y}h${run[0].length}v1h-${run[0].length}z` })
    x += rows[0].length + 1
  }
  return `<svg viewBox="0 0 ${x - 1} 7" style="--w:${x - 1}" shape-rendering="crispEdges" aria-hidden="true"><path d="${d}"/></svg>`
}

export const big = (...lines) => `<span class="sr">${lines.join(' ')}</span>${lines.map(line).join('')}`

// The logo: a boot with OF on its side.
const boot = [
  'OOOOOOOOOOOOO...',
  'OOOOOOOOOOOOO...',
  'OWWWWWOWWWWWO...',
  'OWWWWWOWWWWWO...',
  'OWWOWWOWWOOOO...',
  'OWWOWWOWWWWOO...',
  'OWWOWWOWWWWOO...',
  'OWWWWWOWWOOOOO..',
  'OWWWWWOWWOOOOOO.',
  'OOOOOOOOOOOOOOOO',
  'OOOOOOOOOOOOOOOO',
  'YYYYYYYYYYYYYYYY',
  'YYYY..YYYYYYYYYY',
]
const blocks = (key, y) => boot.map((row, i) => [...row.matchAll(new RegExp(key + '+', 'g'))].map((m) => `M${m.index} ${y + i}h${m[0].length}v1h-${m[0].length}z`).join('')).join('')
const paint = (y = 0) => [['O', '#ff7a1a'], ['W', '#fff'], ['Y', '#ffc62b']].map(([key, fill]) => `<path fill="${fill}" d="${blocks(key, y)}"/>`).join('')
export const logo = `<svg class="mark" viewBox="0 0 16 13" shape-rendering="crispEdges" aria-hidden="true">${paint()}</svg><span class="sr">OnlyFooters</span>${line('onlyfooters')}`
export const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges">${paint(2)}</svg>\n`
