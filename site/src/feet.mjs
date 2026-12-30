// The site's own footer: every link is a pair of feet, dressed for where it goes.
// Each leg is drawn once around its ankle: x 0 is the middle of the leg, y 0 is the floor, toes point right.
const REPO = 'https://github.com/0xpratzyy/product-footer'
const ink = '#171717', cream = '#f4f4f2', red = '#f0532d', yellow = '#ffc93c', navy = '#27467f'

const cloth = (fill, hem, w = 24) => `<path fill="${fill}" d="M${-w} -460H${w}V${hem - 2}L${-w} ${hem + 4}Z"/>`
const shoe = 'M-25 -70H20L23 -48Q38 -35 60 -30Q79 -25 79 -8H-26Z'
const heel = `<path fill="${ink}" d="M-26 -10H79V-4H4V0H-26Z"/>`

const hightop = `<g class="sole"><path fill="${red}" d="M-25 -82H20L24 -50Q40 -36 60 -32Q79 -28 79 -12H-26Z"/><path fill="${cream}" d="M55 -33Q80 -29 80 -10H50Q50 -24 55 -33ZM-28 -14H82V-5Q82 0 77 0H-23Q-28 0 -28 -5Z"/><path stroke="${cream}" stroke-width="5" stroke-linecap="round" d="M22 -68L6 -65M24 -54L9 -49M34 -43L20 -35"/></g>${cloth(navy, -74)}<path fill="#5f8ad6" d="M-27 -88H27V-71L-27 -66Z"/>`
const wellie = `${cloth(navy, -150, 23)}<g class="sole"><path fill="${yellow}" d="M-26 -164H24V-56Q32 -40 58 -34Q80 -29 80 -10H-26Z"/><path fill="${cream}" d="M-28 -168H26V-152H-28Z"/><path fill="${ink}" d="M-28 -12H82V-4Q82 0 78 0H12V-4H-2V0H-28Z"/></g>`
const bare = (skin, shade, nail) => `<path fill="${skin}" d="M-17 -200H18L16 -58L-15 -40Z"/><g class="sole"><path fill="${skin}" d="M-16 -74L16 -74Q18 -52 36 -40Q54 -29 72 -23Q86 -18 85 -9Q84 0 72 0H52Q36 -9 16 -4Q8 0 -12 0Q-29 0 -28 -17Q-27 -32 -19 -46Z"/><g class="toe"><path fill="${skin}" d="M58 -24Q86 -28 88 -11Q88 0 74 0H58Z"/><path fill="${nail}" d="M74 -23Q86 -22 87 -12Q78 -11 74 -23Z"/></g><path fill="none" stroke="${shade}" stroke-width="3" stroke-linecap="round" d="M-7 -44Q1 -51 6 -41M60 -11Q64 -4 60 -1"/></g>${cloth(cream, -172, 27)}<path fill="#d9d9d3" d="M-30 -188H30V-168L-30 -164Z"/>`
const chelsea = `<g class="sole"><path fill="${ink}" d="${shoe}"/><path fill="#4a4a48" d="M-9 -70H9L4 -42H-5Z"/>${heel}</g>${cloth('url(#clap)', -74, 26)}<path fill="${cream}" d="M-27 -80H27V-66L-27 -60Z"/>`
const box = (fill, ...r) => r.map(([x, y, w, h]) => `<path fill="${fill}" d="M${x * 12} ${y * 12}h${w * 12}v${h * 12}h${-w * 12}z"/>`).join('')
const pixel = `${box(navy, [-2, -38, 4, 32])}<g class="sole">${box(red, [-2, -8, 4, 7], [2, -4, 2, 3], [4, -3, 2, 2])}${box('#b93a1b', [-2, -8, 1, 7], [-1, -2, 7, 1])}${box(yellow, [-3, -9, 6, 2], [0, -5, 1, 1])}${box('#ff8c66', [3, -4, 1, 1], [4, -3, 1, 1])}${box(ink, [-3, -1, 10, 1])}</g>`
const paw = `<path fill="${ink}" d="M-22 -460H22L17 -40H-17Z"/><g class="sole"><path fill="${cream}" d="M-18 -72L-9 -64L0 -73L9 -64L18 -72V-46Q50 -46 54 -20Q55 0 38 0H-14Q-25 0 -23 -16Z"/><path fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round" d="M26 -3V-17M40 -3V-16"/></g>`
const spat = `<g class="sole"><path fill="${ink}" d="${shoe}"/>${heel}<path fill="${cream}" d="M-27 -72H21L25 -49Q35 -39 48 -34L38 -10H-28Z"/><path fill="${ink}" d="M9 -51a3.500 3.500 0 1 0 .1 0M12 -37a3.500 3.500 0 1 0 .1 0M14 -23a3.500 3.500 0 1 0 .1 0"/></g>${cloth('url(#pin)', -60, 26)}`

const pair = (back, front, gap = 64, more = '') => `<svg viewBox="0 0 220 340" aria-hidden="true"><g class="pair">${more}<g class="back" transform="translate(${110 - gap / 2 - 24} 334)">${back}</g><g transform="translate(${110 + gap / 2 - 24} 340)"><g class="front">${front}</g></g></g></svg>`
const tail = `<path class="tail" fill="none" stroke="${ink}" stroke-width="17" stroke-linecap="round" d="M150 -60C158 70 132 168 172 206C204 234 218 190 196 178"/>`

const links = [
  ['Examples', '#elevenlabs', pair(wellie, hightop)], // one of each
  ['Get it free', '#get', pair(bare('#a9663f', '#80492a', red), bare('#b87348', '#80492a', red), 62)],
  ['Refs', 'https://refs.video', pair(chelsea, chelsea)], // clapperboard stripes
  ['GameLooks', 'https://gamelooks.dev', pair(pixel, pixel, 84)],
  ['GitHub', REPO, pair(paw, paw, 58, tail)],
  ['License', `${REPO}/blob/main/LICENSE`, pair(spat, spat)],
]
const defs = `<svg class="defs" aria-hidden="true"><defs><pattern id="clap" width="44" height="44" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)"><path fill="${cream}" d="M0 0h44v44H0z"/><path fill="${ink}" d="M0 0h44v22H0z"/></pattern><pattern id="pin" x="-24" width="12" height="12" patternUnits="userSpaceOnUse"><path fill="#33353b" d="M0 0h12v12H0z"/><path fill="#8d929e" d="M5 0h2v12H5z"/></pattern></defs></svg>`

export const feet = `${defs}<ul class="feet">${links.map(([label, href, art], i) => `<li style="--i:${i}"><a href="${href}"${href === '#get' ? ' class="bare"' : ''}>${art}<span>${label}</span></a></li>`).join('')}</ul>`

// Behind the first screen: ripples in the sand, and a barefoot walk that ends at the button.
const lines = Array.from({ length: 34 }, (_, n) => {
  let d = ''
  for (let x = 0; x <= 1600; x += 40) {
    const u = x / 1600, y = n * 28 - 14 + 26 * Math.sin(u * 5.2 + n * .13) + 13 * Math.sin(u * 11 - n * .31 + 1.4) + 7 * Math.sin(u * 23 + n * .7)
    d += `${x ? 'L' : 'M'}${x} ${y.toFixed(1)}`
  }
  return d
}).join('')
export const sand = `<svg class="sand" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="${lines}"/></svg>`

const print = '<path d="M-8 -13C-12 -5 -5 4 -7 15C-9 30 9 31 9 16C9 5 14 0 12 -11C10 -22 -5 -23 -8 -13Z"/><ellipse cx="-7" cy="-27" rx="4.800" ry="6.200"/><circle cx="1.500" cy="-29" r="3.400"/><circle cx="7.500" cy="-27" r="3"/><circle cx="12.300" cy="-23" r="2.600"/><circle cx="15.500" cy="-18" r="2.200"/>'
// the way there, from the far left to just under the button (0 0)
const way = (t) => { const k = 1 - t, p = [[-1040, -30], [-560, 130], [0, 128], [0, 42]]; return [0, 1].map((i) => k ** 3 * p[0][i] + 3 * k * k * t * p[1][i] + 3 * k * t * t * p[2][i] + t ** 3 * p[3][i]) }
const steps = []
for (let t = 0, gone = 52, was = way(0); t <= 1; t += .001) {
  const at = way(t); gone += Math.hypot(at[0] - was[0], at[1] - was[1])
  if (gone >= 52) { gone = 0; steps.push([...at, Math.atan2(at[1] - was[1], at[0] - was[0]) || 0]) }
  was = at
}
steps[0][2] = steps[1][2]
export const walk = `<svg class="walk" viewBox="-1040 -80 1080 280" aria-hidden="true">${[...steps.slice(0, -1), [0, 42, -Math.PI / 2], [0, 42, -Math.PI / 2]].map(([x, y, a], i) => { const side = i % 2 ? 1 : -1; return `<g style="--n:${i}" transform="translate(${(x - Math.sin(a) * 14 * side).toFixed(1)} ${(y + Math.cos(a) * 14 * side).toFixed(1)}) rotate(${(a * 180 / Math.PI + 90 + 7 * side).toFixed(1)}) scale(${side} 1)">${print}</g>` }).join('')}</svg>`
