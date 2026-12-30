const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)]
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches

// Browsers without declarative shadow roots get theirs here.
for (const t of $$('template[shadowrootmode]')) { t.parentNode.attachShadow({ mode: 'open' }).append(t.content); t.remove() }

// A footer's script asks `document` for its parts, so hand it the shadow root under that name.
function start({ dataset: { key }, firstElementChild: host }) {
  const root = host.shadowRoot
  for (const make of ['createElement', 'createElementNS', 'createTextNode', 'createDocumentFragment']) root[make] = document[make].bind(document)
  footers[key](root)
}

// Where a link's words sit in the finished footer.
function spot(root, label) {
  const want = label.toLowerCase()
  for (const a of root.querySelectorAll('a')) {
    if (!a.getClientRects().length) continue
    const walk = document.createTreeWalker(a, NodeFilter.SHOW_TEXT)
    for (let n; (n = walk.nextNode());) if (n.data.trim().toLowerCase() === want && getComputedStyle(n.parentElement).visibility === 'visible') {
      const range = document.createRange()
      range.selectNodeContents(n)
      const rect = range.getBoundingClientRect()
      if (rect.width) return { word: n.parentElement, text: n.data.trim(), rect, style: getComputedStyle(n.parentElement) }
    }
  }
}

// The plain links move straight to their places in the real footer. Once.
function play(stage) {
  if (stage.hasAttribute('data-on')) return
  start(stage) // only now, so its own opening is seen
  const box = stage.getBoundingClientRect(), root = stage.firstElementChild.shadowRoot, sky = $('.fly', stage), moves = []
  for (const from of $$('.plain-col i', stage)) {
    const to = spot(root, from.textContent)
    if (!to) { console.warn('no link to move to:', stage.dataset.key, from.textContent); continue }
    const f = from.getBoundingClientRect(), { rect: t, style: s } = to, el = document.createElement('span')
    el.textContent = to.text
    Object.assign(el.style, { fontFamily: s.fontFamily, fontSize: s.fontSize, fontWeight: s.fontWeight, fontStretch: s.fontStretch, letterSpacing: s.letterSpacing, textTransform: s.textTransform })
    sky.append(el)
    const at = (r, k) => `translate(${r.left - box.left}px,${r.top - box.top + r.height / 2}px) scale(${k}) translateY(-50%)`
    from.style.visibility = 'hidden'
    to.word.setAttribute('data-fly', '')
    const go = el.animate({ transform: [at(f, f.width / t.width), at(t, 1)] }, { duration: 1150, delay: 60 * moves.length, easing: 'cubic-bezier(.6,0,.1,1)', fill: 'both' })
    // the plain link's blue, then a colour that shows on the way, then its own
    el.animate({ color: ['#8ab4f8', stage.dataset.mid, stage.dataset.mid, s.color], offset: [0, .35, .8, 1] }, { duration: 1150, delay: 60 * moves.length, fill: 'both' })
    moves.push(go.finished.then(() => { to.word.removeAttribute('data-fly'); el.remove() }))
  }
  stage.setAttribute('data-on', '')
}

if (calm) $$('.stage').forEach(start)
else document.fonts.ready.then(() => {
  const see = new IntersectionObserver((all) => {
    for (const { target, isIntersecting } of all) if (isIntersecting) { see.unobserve(target); setTimeout(play, 700, target) } // long enough to read it as a plain footer
  }, { rootMargin: '0px 0px -30% 0px' })
  setTimeout(play, 1000, $('.stage')) // the first one never waits for a scroll
  for (const s of $$('.stage')) { see.observe(s); $('.live', s).addEventListener('focusin', () => play(s)) }
})

// The feet step down when the footer comes into view.
const feet = $('.feet')
new IntersectionObserver(([e], see) => { if (e.isIntersecting) { see.disconnect(); feet.setAttribute('data-in', '') } }, { threshold: .35 }).observe(feet)

const copy = $('#copy')
copy.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText($('#cmd').textContent); copy.textContent = 'Copied' }
  catch { getSelection().selectAllChildren($('#cmd')); copy.textContent = 'Selected' }
  setTimeout(() => { copy.textContent = 'Copy' }, 1800)
})
