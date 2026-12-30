const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)]
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
const wait = (ms) => new Promise((r) => setTimeout(r, ms))
const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n))
const mix = (a, b, t) => a + (b - a) * t
const ease = (t) => (t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)
const strangers = ['Blue Door Bakery', 'Moonrise Yoga', 'Dr. Molar, Dentist', 'Gary’s Tyres', 'The Dog Hotel', 'Aunt May’s Pickles', 'Slow Snail Couriers']

// Browsers without declarative shadow roots get theirs here.
for (const t of $$('template[shadowrootmode]')) { t.parentNode.attachShadow({ mode: 'open' }).append(t.content); t.remove() }

// A footer's script asks `document` for its parts, so hand it the shadow root under that name.
function start(key, host) {
  const root = host.shadowRoot
  for (const make of ['createElement', 'createElementNS', 'createTextNode', 'createDocumentFragment']) root[make] = document[make].bind(document)
  footers[key](root)
}
const clean = {}
for (const { dataset: { key }, firstElementChild: host } of $$('.stage')) { clean[key] = host.shadowRoot.innerHTML; start(key, host) }

/* A scene turns four plain columns into the real footer. `go(p)` draws it at any point from 0 to 1,
   so scrolling can drive it both ways and the first one can run on a clock. */
const SIZE = 4 // words are set at four times their final size and scaled down, so they stay sharp when they come up close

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

class Scene {
  constructor(pin) {
    this.pin = pin
    this.stage = $('.stage', pin)
    this.root = $('.live', pin).shadowRoot
    this.sky = $('.fly', pin)
    this.run = pin.nextElementSibling
    this.way = pin.dataset.way
    this.high = pin.classList.contains('hero') ? .42 : .08
    this.p = -1
  }
  measure() {
    this.sky.replaceChildren()
    for (const w of this.words ?? []) { w.word.removeAttribute('data-fly'); w.from.style.visibility = '' }
    const box = this.pin.getBoundingClientRect(), high = Math.min(box.height, innerHeight), way = this.way, cols = innerWidth > 700 ? 4 : 2, rows = Math.ceil(9 / cols)
    this.words = $$('.plain-col i', this.pin).flatMap((from, i, all) => {
      const to = spot(this.root, from.textContent)
      if (!to) { console.warn('no link to fly to:', from.textContent); return [] }
      const f = from.getBoundingClientRect(), t = to.rect, s = to.style, el = document.createElement('span')
      el.textContent = to.text
      Object.assign(el.style, { fontFamily: s.fontFamily, fontSize: `${parseFloat(s.fontSize) * SIZE}px`, fontWeight: s.fontWeight, fontStretch: s.fontStretch,
        letterSpacing: `${(parseFloat(s.letterSpacing) || 0) * SIZE}px`, textTransform: s.textTransform })
      el.style.setProperty('--to', s.color)
      this.sky.append(el)
      // Halfway across, each word has a cell of the screen to itself and is nearly as wide as it.
      const cell = (i * 5 + 2) % Math.max(all.length, cols * rows), cx = cell % cols, cy = Math.floor(cell / cols) % rows, wide = box.width / cols
      const mx = wide * (cx + .5 + (cy % 2 ? .12 : -.08)), my = high * mix(this.high, .92, (cy + .5) / rows) + (cx % 2 ? 34 : -34)
      const x0 = f.left - box.left + f.width / 2, y0 = f.top - box.top + f.height / 2, x1 = t.left - box.left + t.width / 2, y1 = t.top - box.top + t.height / 2
      const last = { el, from, word: to.word, i, x0, y0, x1, y1, k0: f.width / t.width }, fit = (w, h) => Math.min(w / t.width, h / t.height), n = all.length
      // Some footers have their own way of getting there: a word waits at (hx, hy), hk times its final size.
      if (way === 'cut') return { ...last, hx: box.width / 2, hy: high * .55, hk: fit(box.width * .8, 330) }
      if (way === 'list') return { ...last, hx: box.width * (cols > 2 ? .7 : .5), hy: high * mix(cols > 2 ? .05 : .24, .96, (i + .5) / n), hk: fit(box.width * (cols > 2 ? .5 : .8), (high * (cols > 2 ? .8 : .62)) / n) }
      if (way === 'post') return { ...last, hx: box.width * mix(.15, .86, i / (n - 1)), hy: high * mix(.86, .12, i / (n - 1)), hk: fit(box.width * .24, 96) }
      return { ...last,
        mx: 2 * mx - (x0 + x1) / 2, my: 2 * my - (y0 + y1) / 2, // the curve passes through (mx, my), not near it
        big: Math.min((wide * mix(.86, 1.12, (i % 3) / 2)) / t.width, 190 / t.height) - 1, tilt: (i % 2 ? 1 : -1) * mix(3, 13, ((i * 4) % 5) / 4) }
    })
    const p = this.p; this.p = -1
    if (p >= 0) this.go(p)
  }
  go(p) {
    if (p === this.p || !this.words) return
    this.p = p
    this.pin.style.setProperty('--world', clamp((p - .08) / .16).toFixed(3))
    this.pin.style.setProperty('--live', clamp((p - .44) / .2).toFixed(3)) // the words get the empty screen first
    this.pin.style.setProperty('--roll', ease(clamp((p - .42) / .3)).toFixed(3))
    this.stage.dataset.state = p > .3 ? 'live' : 'plain'
    const n = this.words.length, way = this.way
    for (const w of this.words) {
      // cut: one word after another in the same spot. pixel: the usual way, in few enough steps to count. The rest are smooth.
      let t = way === 'cut' ? (p < .1 + (w.i / n) * .52 ? 0 : p < .1 + ((w.i + 1) / n) * .52 ? .5 : 1) : clamp((p - .06 - (w.i / n) * (way === 'post' ? .26 : .2)) / (way === 'post' ? .46 : .52))
      if (way === 'pixel') t = Math.round(t * 15) / 15
      const up = Math.sin(Math.PI * t), e = ease(t)
      const away = t > 0 && t < 1
      if (away || w.t !== t) {
        const u = 1 - e // a curve from the column, out through the word's own lane, into its place
        let x = u * u * w.x0 + 2 * u * e * w.mx + e * e * w.x1, y = u * u * w.y0 + 2 * u * e * w.my + e * e * w.y1
        let k = mix(w.k0, 1, e) + up ** 1.6 * w.big, turn = up * w.tilt
        if (w.hk) { // out to the waiting place, a pause, then home
          const a = way === 'cut' ? 1 : ease(clamp(t / .4)), b = way === 'cut' ? 0 : ease(clamp((t - .6) / .4))
          x = mix(mix(w.x0, w.hx, a), w.x1, b); y = mix(mix(w.y0, w.hy, a), w.y1, b); k = mix(mix(w.k0, w.hk, a), 1, b); turn = 0
        }
        if (way === 'pixel' && away) { x = Math.round(x / 12) * 12; y = Math.round(y / 12) * 12; turn = 0 }
        w.el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%) rotate(${turn.toFixed(2)}deg) scale(${(k / SIZE).toFixed(4)})`
        w.el.style.setProperty('--t', `${clamp((t - .7) / .25) * 100}%`)
      }
      if (w.t !== t) {
        w.el.style.visibility = away ? 'visible' : 'hidden'
        w.from.style.visibility = t > 0 ? 'hidden' : ''
        w.word.toggleAttribute('data-fly', t < 1)
        w.t = t
      }
    }
  }
}

const scenes = $$('[data-scene]').map((pin) => new Scene(pin)), [hero, ...rest] = scenes

function follow() {
  for (const s of rest) {
    const top = s.pin.parentElement.getBoundingClientRect().top, tall = s.pin.offsetHeight, far = s.run.offsetHeight
    if (top + tall + far < -200 || top > innerHeight + 200) continue
    const p = clamp(-top / far), over = Math.max(0, tall - innerHeight)
    // A pin taller than the window opens on its headline and moves on to the footer as the words land.
    s.pin.style.setProperty('--over', `${over}px`)
    s.pin.style.top = `${-over * ease(clamp((p - .4) / .35))}px`
    s.go(p)
  }
}
function lay() {
  for (const s of rest) s.pin.style.setProperty('--over', `${Math.max(0, s.pin.offsetHeight - innerHeight)}px`)
  for (const s of scenes) s.measure()
  follow()
}

async function play() {
  await document.fonts.ready
  if (calm) return
  lay()
  let wide = innerWidth, late
  addEventListener('resize', () => { if (innerWidth !== wide || innerWidth > 900) { wide = innerWidth; clearTimeout(late); late = setTimeout(lay, 120) } })
  let due = false
  addEventListener('scroll', () => { if (!due) { due = true; requestAnimationFrame(() => { due = false; follow() }) } }, { passive: true })
  hero.go(0)
  // Tabbing into a footer that is still covered brings it out.
  for (const s of scenes) $('.live', s.pin).addEventListener('focusin', () => {
    if (s.p > .95) return
    if (s === hero) { s.done = true; s.go(1) } else scrollTo({ top: scrollY + s.pin.parentElement.getBoundingClientRect().top + s.run.offsetHeight, behavior: 'instant' })
  })
  // The same grey footer, under one name after another. Then it lands on Refs.
  const names = $$('[data-name]', hero.pin), real = names[0].textContent
  for (const name of strangers.slice(0, 5)) { for (const el of names) el.textContent = name; await wait(330) }
  for (const el of names) el.textContent = real
  await wait(420)
  const t0 = performance.now(), LONG = 2700
  requestAnimationFrame(function tick(now) {
    if (hero.done) return
    hero.go(clamp((now - t0) / LONG))
    if (hero.p < 1) requestAnimationFrame(tick)
  })
}
play()

/* The slot machine. */
const tray = $('.tray'), keys = Object.keys(slots), reelWho = $('#reel-who'), reelOn = $('#reel-on'), verdict = $('#verdict'), pull = $('#pull'), own = $('#who')
const pick = (list, not) => { let v; do v = list[Math.floor(Math.random() * list.length)]; while (list.length > 1 && v === not); return v }
let now = { who: strangers[0], key: 'refs' }, pulls = 0, busy = false
const typed = () => own.value.trim()

function show({ who, key }) {
  const s = slots[key], host = document.createElement('div')
  host.attachShadow({ mode: 'open' }).innerHTML = clean[key]
  for (const a of host.shadowRoot.querySelectorAll('[data-fly]')) a.removeAttribute('data-fly')
  const mark = host.shadowRoot.querySelector(s.mark)
  const text = mark && [...mark.childNodes].findLast((n) => n.nodeType === 3 && n.data.trim())
  if (text) text.data = who
  tray.replaceChildren(host)
  tray.style.background = s.bg
  start(key, host)
}
function say({ who, key }) {
  const s = slots[key], fits = who.toLowerCase() === s.name.toLowerCase()
  verdict.replaceChildren(Object.assign(document.createElement('b'), { textContent: fits ? 'That’s the one.' : 'Nope.' }), ' ',
    Object.assign(document.createElement('span'), { textContent: fits ? `Only ${s.name} could have this footer.` : `${who} ${s.nope}.` }))
  verdict.toggleAttribute('data-fits', fits)
}
function roll(el, list, last, ms) {
  const reel = el.parentElement
  if (calm) { el.textContent = last; return Promise.resolve() }
  const strip = document.createElement('div')
  strip.className = 'strip'
  strip.setAttribute('aria-hidden', 'true')
  const items = [el.textContent, ...Array.from({ length: 9 }, () => pick(list)), last]
  strip.append(...items.map((t) => Object.assign(document.createElement('span'), { textContent: t })))
  el.style.visibility = 'hidden'
  reel.append(strip)
  return strip.animate([{ transform: 'none' }, { transform: `translateY(${(-100 * (items.length - 1)) / items.length}%)` }], { duration: ms, easing: 'cubic-bezier(.3,.1,.1,1.04)', fill: 'forwards' }).finished
    .then(() => { el.textContent = last; el.style.visibility = ''; strip.remove() })
}
async function spin() {
  if (busy) return
  busy = true
  pull.setAttribute('aria-disabled', 'true') // `disabled` would throw the keyboard back to the top of the page
  pulls++
  const key = pick(keys, now.key)
  // It fits now and then: on the third pull, and about one in five after that.
  const next = { key, who: typed() ? typed() : pulls === 3 || (pulls > 3 && Math.random() < .2) ? slots[key].name : pick(strangers, now.who) }
  verdict.style.visibility = 'hidden'
  // Bring the footer it is about to change into view.
  const box = tray.getBoundingClientRect(), short = box.top + 640 - innerHeight, room = $('.machine').getBoundingClientRect().top - 16
  if (short > 0 && room > 0) scrollBy({ top: Math.min(short, room), behavior: calm ? 'instant' : 'smooth' })
  pull.classList.add('down')
  setTimeout(() => pull.classList.remove('down'), 260)
  await Promise.all([next.who === reelWho.textContent ? 0 : roll(reelWho, strangers, next.who, 900), roll(reelOn, keys.map((k) => slots[k].on), slots[next.key].on, 1300)])
  now = typed() ? { ...next, who: typed() } : next // someone may have typed while it span
  reelWho.textContent = now.who
  show(now)
  say(now)
  verdict.style.visibility = ''
  busy = false
  pull.removeAttribute('aria-disabled')
}
pull.addEventListener('click', spin)
$('.own').addEventListener('submit', (e) => { e.preventDefault(); spin() })
own.addEventListener('input', () => {
  if (busy) return
  now = { ...now, who: typed() || strangers[0] }
  reelWho.textContent = now.who
  show(now)
  say(now)
})
document.fonts.ready.then(() => show(now))

/* The broken one. */
{
  const root = $('.broken').shadowRoot, faults = $$('.faults li'), hint = $('#hint'), reveal = $('#reveal')
  const said = { snail: 'It never stops, even for people who asked for less motion.', grow: 'It shoves the whole page when you point at it.', cut: 'Refunds for what?', dead: 'That link goes nowhere.', under: 'The bubble is parked on Contact.', pale: 'Barely there. Terms, of all things.' }
  const find = (name) => {
    const li = faults.find((f) => f.dataset.fault === name)
    if (li.hasAttribute('data-found')) return
    li.setAttribute('data-found', '')
    root.querySelector(`[data-fault=${name}]:not(.ssc-in [data-fault=under]:first-child)`).setAttribute('data-ok', '')
    const n = faults.filter((f) => f.hasAttribute('data-found')).length
    $('#tally').textContent = `${n} of ${faults.length}`
    hint.textContent = n === faults.length ? 'All six. You could do the script’s job.' : said[name]
    if (n === faults.length) reveal.hidden = true
  }
  root.addEventListener('click', (e) => {
    const at = e.composedPath()[0].closest?.('[data-fault],a')
    if (!at) return
    e.preventDefault()
    if (at.dataset.fault) find(at.dataset.fault)
    else hint.textContent = `Nothing wrong with ${at.textContent.trim()}.`
  })
  reveal.addEventListener('click', async () => {
    reveal.setAttribute('aria-disabled', 'true')
    for (const f of faults) if (!f.hasAttribute('data-found')) { find(f.dataset.fault); if (!calm) await wait(170) }
    hint.textContent = 'It takes the script about ten seconds.'
    $('.tally').tabIndex = -1
    $('.tally').focus({ preventScroll: true })
  })
}

const copy = $('#copy')
copy.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText($('#cmd').textContent); copy.textContent = 'Copied' }
  catch { getSelection().selectAllChildren($('#cmd')); copy.textContent = 'Selected' }
  setTimeout(() => { copy.textContent = 'Copy' }, 1800)
})
