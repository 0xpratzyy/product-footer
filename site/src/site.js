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

// The board: one shoe is off it at a time, and its footer is open below.
const REST = 4, TURN = 9 // pictures in each strip, and the one it hangs at
const shoes = $$('[data-shoe]')
let seen = false
function wear(button, go) {
  for (const b of shoes) {
    b.setAttribute('aria-expanded', b === button)
    $('#' + b.dataset.shoe).hidden = b !== button
  }
  const ex = $('#' + button.dataset.shoe), stage = $('.stage', ex)
  if (calm) { if (!stage.hasAttribute('data-on')) { start(stage); stage.setAttribute('data-on', '') } }
  else if (go || seen) document.fonts.ready.then(() => setTimeout(() => { if (!ex.hidden) play(stage) }, 700)) // long enough to read it as a plain footer
  if (go) ex.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: ex.offsetHeight < innerHeight ? 'center' : 'start' })
}
const face = (b, i) => b.style.setProperty('--turn', b.turn = i)
function spin(b) { // one look round, then back to rest
  if (calm) return
  clearInterval(b.spinning)
  const way = [5, 6, 7, 8, 8, 7, 6, 5, 4, 3, 2, 1, 0, 0, 1, 2, 3, REST]
  b.spinning = setInterval(() => { face(b, way.shift()); if (!way.length) clearInterval(b.spinning) }, 55)
}
for (const b of shoes) {
  b.addEventListener('click', () => { wear(b, true); spin(b) })
  b.addEventListener('focus', () => { if (b.matches(':focus-visible')) spin(b) })
  b.addEventListener('pointermove', (e) => {
    if (calm || e.pointerType !== 'mouse') return
    clearInterval(b.spinning)
    const r = b.getBoundingClientRect()
    face(b, Math.max(0, Math.min(TURN - 1, Math.floor((e.clientX - r.left) / r.width * TURN))))
  })
  b.addEventListener('pointerleave', () => { clearInterval(b.spinning); b.spinning = setInterval(() => { // walk back to rest
    if (b.turn === undefined || b.turn === REST) return clearInterval(b.spinning)
    face(b, b.turn + Math.sign(REST - b.turn))
  }, 45) })
}
wear(shoes[0])
new IntersectionObserver(([e], see) => { if (e.isIntersecting) { see.disconnect(); e.target.classList.add('near') } }, { rootMargin: '1500px' }).observe($('.wall')) // no need for the shoes before that
new IntersectionObserver(([e], see) => { if (e.isIntersecting) { see.disconnect(); shoes.forEach((b, i) => setTimeout(spin, i * 110, b)) } }, { threshold: .3 }).observe($('.board'))
new IntersectionObserver(([e], see) => { if (e.isIntersecting) { see.disconnect(); seen = true; wear(shoes.find((b) => b.getAttribute('aria-expanded') === 'true')) } }, { rootMargin: '0px 0px -30% 0px' }).observe($('#open'))

// The pair in the hero turns with the pointer. Until every picture is here it is just a picture.
if (!calm) {
  const hero = $('#hero'), canvas = $('.pair canvas'), pen = canvas.getContext('2d'), rest = 11, total = 19
  const turns = Array.from({ length: total }, (_, i) => { const im = new Image(); im.src = `shoes/hero-hightop-${String(i).padStart(2, '0')}.webp`; return im })
  Promise.all(turns.map((im) => im.decode())).then(() => {
    let at = rest, to = rest, shown = -1, running = false
    const tick = () => {
      at += (to - at) * .14
      const i = Math.round(at)
      if (i !== shown) { shown = i; pen.clearRect(0, 0, canvas.width, canvas.height); pen.drawImage(turns[i], 0, 0) }
      if (Math.abs(to - at) > .05) requestAnimationFrame(tick); else running = false
    }
    const turn = (n) => { to = n; if (!running) { running = true; requestAnimationFrame(tick) } }
    turn(rest)
    hero.classList.add('turns')
    setTimeout(turn, 500, 2); setTimeout(() => { if (to === 2) turn(rest) }, 1300) // hello
    hero.addEventListener('pointermove', (e) => turn((1 - e.clientX / innerWidth) * (total - 1)))
    hero.addEventListener('pointerleave', () => turn(rest))
  }).catch(() => {})
}

// Feet step down when they come into view.
const steps = new IntersectionObserver((all) => { for (const e of all) if (e.isIntersecting) { steps.unobserve(e.target); e.target.setAttribute('data-in', '') } }, { threshold: .35 })
for (const el of $$('.feet, .versus')) steps.observe(el)

const copy = $('#copy')
copy.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText($('#cmd').textContent); copy.textContent = 'Copied' }
  catch { getSelection().selectAllChildren($('#cmd')); copy.textContent = 'Selected' }
  setTimeout(() => { copy.textContent = 'Copy' }, 1800)
})
