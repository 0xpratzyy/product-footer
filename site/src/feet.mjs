// The site's own footer: the page stands on its links, and every link is a pair of feet.
// The legs are the page's own colour, so only the shoes stand out.
// Each leg is drawn once: x 0 is the middle of the leg, y 0 is the floor, toes point right.
const page = '#171717', cream = '#f4f4f2', red = '#f0532d', yellow = '#ffc93c'

const leg = (to, w = 18) => `<path fill="${page}" d="M${-w} -460H${w}V${to}H${-w}Z"/>`
const box = (fill, ...r) => r.map(([x, y, w, h]) => `<path fill="${fill}" d="M${x * 12} ${y * 12}h${w * 12}v${h * 12}h${-w * 12}z"/>`).join('')

const bare = (skin, line) => `<path fill="${skin}" d="M-15 -132H15L16 -74Q18 -52 36 -40Q54 -29 72 -23Q86 -18 85 -9Q84 0 72 0H52Q36 -9 16 -4Q8 0 -12 0Q-29 0 -28 -17Q-27 -32 -19 -46Q-15 -56 -15 -74Z"/><g class="toe"><path fill="${skin}" d="M58 -24Q86 -28 88 -11Q88 0 74 0H58Z"/><path fill="${red}" d="M74 -23Q86 -22 87 -12Q78 -11 74 -23Z"/></g><path fill="none" stroke="${line}" stroke-width="3" stroke-linecap="round" d="M-7 -44Q1 -51 6 -41"/>${leg(-122, 22)}`
const sneaker = `${leg(-128)}<path fill="${cream}" d="M-18 -130H18V-60H-18Z"/><path fill="${page}" d="M-18 -112L18 -130V-114L-18 -96ZM-18 -80L18 -98V-82L-18 -64Z"/><path fill="${red}" d="M-24 -78H20L24 -50Q40 -36 60 -32Q79 -28 79 -12H-25Z"/><path fill="${cream}" d="M54 -34Q82 -30 82 -10H50Q49 -24 54 -34ZM-28 -14H82V-5Q82 0 77 0H-23Q-28 0 -28 -5Z"/><path stroke="${cream}" stroke-width="5" stroke-linecap="round" d="M20 -64L5 -61M24 -51L9 -46M35 -41L21 -33"/>`
const pixel = `${box(page, [-1.5, -38, 3, 32])}${box(yellow, [-2, -8, 4, 7], [2, -4, 2, 3], [4, -3, 2, 2])}${box('#d99a1c', [-2, -8, 1, 6], [-2, -2, 8, 1])}${box(cream, [-2, -1, 9, 1])}`
const paw = `${leg(-60)}<path fill="${cream}" d="M-18 -74L-9 -65L0 -75L9 -65L18 -74V-46Q50 -46 54 -20Q55 0 38 0H-14Q-25 0 -23 -16Z"/><path fill="none" stroke="${page}" stroke-width="4" stroke-linecap="round" d="M26 -4V-17M40 -4V-16"/>`
const tail = `<path class="tail" fill="none" stroke="${page}" stroke-width="15" stroke-linecap="round" d="M152 -60C158 90 136 176 174 210C204 234 216 192 195 182"/>`

const pair = (back, front, gap, more = '') => `<svg viewBox="0 60 220 280" aria-hidden="true"><g class="pair">${more}<g transform="translate(${84 - gap / 2} 340)">${back}</g><g transform="translate(${84 + gap / 2} 340)"><g class="front">${front}</g></g></g></svg>`

const links = [
  ['Get it free', '#get', pair(bare('#a9663f', '#80492a'), bare('#b87348', '#80492a'), 62)],
  ['Refs', 'https://refs.video', pair(sneaker, sneaker, 66)], // clapperboard socks
  ['GameLooks', 'https://gamelooks.dev', pair(pixel, pixel, 84)],
  ['GitHub', 'https://github.com/0xpratzyy/product-footer', pair(paw, paw, 58, tail)],
]

export const feet = `<ul class="feet">${links.map(([label, href, art], i) => `<li style="--i:${i}"><a href="${href}"${i === 0 ? ' class="bare"' : ''}>${art}<span>${label}</span></a></li>`).join('')}</ul>`
