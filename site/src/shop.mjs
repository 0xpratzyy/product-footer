// The parts of the shop that are easier to write in code than in html. The pictures come from site/voxels.
const REPO = 'https://github.com/0xpratzyy/product-footer'
export const TURNS = 19 // pictures of the pair in the hero

const leg = (name, side) => `<img class="${side}" src="shoes/leg-${name}.webp" width="560" height="760" alt="" loading="lazy" decoding="async">`
const legs = (back, front = back, more = '') => `<span class="legs" aria-hidden="true">${more}${leg(back, 'back')}${leg(front, 'front')}</span>`

// The same little website twice. Only the bottom changes.
const slice = `<svg viewBox="0 0 12 12" shape-rendering="crispEdges" aria-hidden="true"><path fill="#d98a3a" d="M0 0h12v3H0z"/><path fill="#ffc62b" d="M1 3h10v2h-1v2h-1v2h-1v2H7v1H5v-1H4V9H3V7H2V5H1z"/><path fill="#ee3524" d="M3 4h2v2H3zM7 5h2v2H7zM5 8h2v2H5z"/></svg>`
const pizza = `<svg class="pie" viewBox="0 0 22 11" shape-rendering="crispEdges" aria-hidden="true"><path fill="#d98a3a" d="M7 0h8v1h3v1h2v2h1v3h1v4H0V7h1V4h1V2h2V1h3z"/><path fill="#ffc62b" d="M8 2h6v1h3v1h1v3h1v4H3V7h1V4h1V3h3z"/><path fill="#ee3524" d="M7 4h3v3H7zM13 5h3v3h-3zM5 8h3v3H5zM10 9h3v2h-3z"/></svg>`
const links = ['Menu', 'Hours', 'Find us', 'Jobs']
const site = (foot) => `<div class="mini" aria-hidden="true"><b>Pizza place</b>${pizza}<div class="mini-foot ${foot}">${links.map((l) => `<i>${foot === 'good' ? slice : ''}${l}</i>`).join('')}</div></div>`
export const compare = `<ul class="versus">
  <li><div class="who">${site('grey')}${legs('in_flipflop')}</div><h3>Flip-flops</h3><p>A few blue links. Nobody looks down.</p></li>
  <li><div class="who">${site('good')}${legs('in_hightop')}</div><h3>High-tops</h3><p>The links are pizza slices. People look.</p></li>
</ul>`

export const board = (list) => `<ul class="board">${list.map((x) => `<li><button type="button" data-shoe="${x.key}" aria-controls="${x.key}" aria-expanded="false"><span class="shoe" style="--pic:url(shoes/peg-${x.key}.webp)"></span><span class="tag">${x.name}</span></button></li>`).join('')}</ul>`

// Our own footer: every link is a pair of feet, dressed for where it goes.
const tail = `<img class="tail" src="shoes/leg-tail.webp" width="560" height="760" alt="" loading="lazy" decoding="async">`
const pairs = [
  ['Examples', '#board', legs('in_flipflop', 'in_hightop')], // one of each
  ['Get it free', '#get', legs('barefoot')],
  ['Refs', 'https://refs.video', legs('in_clapper')], // clapperboard stripes
  ['GameLooks', 'https://gamelooks.dev', legs('in_boot')],
  ['GitHub', REPO, legs('paw', 'paw', tail)],
  ['License', `${REPO}/blob/main/LICENSE`, legs('oxford')],
]
export const feet = `<ul class="feet">${pairs.map(([label, href, art], i) => `<li style="--i:${i}"><a href="${href}">${art}<span class="label">${label}</span></a></li>`).join('')}</ul>`
