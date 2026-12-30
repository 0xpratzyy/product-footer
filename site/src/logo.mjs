// The logo: a boot with OF on its side, and the name in the same blocks.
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
const letters = {
  E: ['######', '##....', '##....', '#####.', '##....', '##....', '######'],
  F: ['######', '##....', '##....', '#####.', '##....', '##....', '##....'],
  L: ['##....', '##....', '##....', '##....', '##....', '##....', '######'],
  N: ['##..##', '###.##', '######', '######', '##.###', '##..##', '##..##'],
  O: ['.####.', '##..##', '##..##', '##..##', '##..##', '##..##', '.####.'],
  R: ['#####.', '##..##', '##..##', '#####.', '##.##.', '##..##', '##..##'],
  S: ['.#####', '##....', '##....', '.####.', '....##', '....##', '#####.'],
  T: ['######', '..##..', '..##..', '..##..', '..##..', '..##..', '..##..'],
  Y: ['##..##', '##..##', '##..##', '.####.', '..##..', '..##..', '..##..'],
}
const name = Array.from({ length: 7 }, (_, y) => [...'ONLYFOOTERS'].map((c) => letters[c][y]).join('.'))
const blocks = (rows, key, y = 0) => rows.map((row, i) => [...row.matchAll(new RegExp(key + '+', 'g'))].map((m) => `M${m.index} ${y + i}h${m[0].length}v1h-${m[0].length}z`).join('')).join('')
const paint = (y) => [['O', '#ff7a1a'], ['W', '#fff'], ['Y', '#ffc62b']].map(([key, fill]) => `<path fill="${fill}" d="${blocks(boot, key, y)}"/>`).join('')

export const logo = `<svg class="mark" viewBox="0 0 16 13" shape-rendering="crispEdges" aria-hidden="true">${paint(0)}</svg><svg class="word" viewBox="0 0 ${name[0].length} 7" shape-rendering="crispEdges" role="img" aria-label="OnlyFooters"><path fill="currentColor" d="${blocks(name, '#')}"/></svg>`
export const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges">${paint(2)}</svg>\n`
