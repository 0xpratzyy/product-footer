#!/usr/bin/env node
// Looks at a footer in a real browser and reports what a visitor would trip over.
//   node check-footer.mjs <url or file.html> [--select footer] [--out dir] [--widths 1440,1024,768,390,320]
// Writes screenshots and report.json to --out. Exit code: 0 no failures, 1 failures, 2 could not run.
import { mkdir, writeFile, readdir } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { createRequire } from 'node:module'
import { homedir } from 'node:os'
import { join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const argv = process.argv.slice(2)
const opt = { select: 'footer', out: 'footer-check', widths: '1440,1024,768,390,320' }
let target
for (let i = 0; i < argv.length; i++) {
  if (argv[i].startsWith('--')) opt[argv[i].slice(2)] = argv[++i]
  else target = argv[i]
}
const quit = (m) => { console.error(m); process.exit(2) }
if (!target) quit('Usage: node check-footer.mjs <url or file.html> [--select footer] [--out dir] [--widths 1440,390]')
const url = /^[a-z]+:\/\//i.test(target) ? target : pathToFileURL(resolve(target)).href
if (url.startsWith('file:') && !existsSync(fileURLToPath(url.replace(/[?#].*/, '')))) quit(`No such file: ${target}`)
const widths = opt.widths.split(',').map(Number).filter(Boolean)
const WIDE = widths[0]
await mkdir(opt.out, { recursive: true })

const browser = await launch()
const found = []                                     // { level, what, where }
const add = (level, what, where = '') => found.push({ level, what, where: String(where) })
const info = {}

try {
  const views = await Promise.all(widths.map(lookAt))
  if (views.every((v) => !v)) quit(`Nothing matches "${opt.select}" on ${url}. Pass --select with the footer's selector.`)
  compareLinks(views)
  await Promise.all([hoverAndFocus(), motion(), reducedMotion(), withoutScript(views[0]?.links.length ?? 0), ...widths.map(steady)])
} finally {
  await browser.close()
}

const order = { FAIL: 0, WARN: 1, NOTE: 2 }
const merged = new Map()
for (const f of found) {
  const k = f.level + f.what
  if (!merged.has(k)) merged.set(k, { ...f, where: [] })
  if (f.where && !merged.get(k).where.includes(f.where)) merged.get(k).where.push(f.where)
}
const list = [...merged.values()].sort((a, b) => order[a.level] - order[b.level])
for (const f of list) console.log(`${f.level}  ${f.what}${f.where.length ? `  [${f.where.join(', ')}]` : ''}`)
const fails = list.filter((f) => f.level === 'FAIL').length
console.log(`\n${fails ? `${fails} to fix` : 'No failures'}, ${list.filter((f) => f.level === 'WARN').length} to read. Screenshots in ${resolve(opt.out)}`)
console.log('Now open the screenshots. This script cannot tell whether the footer is any good.')
await writeFile(join(opt.out, 'report.json'), JSON.stringify({ url, select: opt.select, findings: list, info }, null, 2))
process.exit(fails ? 1 : 0)

// ---------------------------------------------------------------- the checks

async function open(width, extra = {}) {
  const phone = width < 600
  const ctx = await browser.newContext({ viewport: { width, height: phone ? 844 : 900 }, deviceScaleFactor: phone ? 2 : 1, hasTouch: phone, ...extra })
  const page = await ctx.newPage()
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.addInitScript(() => {
    const raf = window.requestAnimationFrame.bind(window)
    window.__frames = 0
    window.requestAnimationFrame = (f) => { window.__frames++; return raf(f) }
  })
  await page.goto(url, { waitUntil: 'load', timeout: 30000 })
  await page.evaluate(() => document.fonts?.ready.then(() => {})).catch(() => {})
  const footer = await pick(page)
  if (!footer) { await ctx.close(); return null }
  // scroll the page through once, so anything that loads or reveals on scroll has done so
  await page.evaluate(async () => {
    const h = document.documentElement.scrollHeight
    for (let y = 0; y < h; y += 700) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 30)) }
    scrollTo(0, h)
  })
  await page.waitForTimeout(600)
  return { ctx, page, footer, errors }
}

// the last match on the page, leaving out copies that are switched off with `inert`
async function pick(page) {
  const all = page.locator(opt.select)
  for (let i = (await all.count()) - 1; i >= 0; i--) {
    if (await all.nth(i).evaluate((el) => { for (let e = el; e; e = e.parentElement || e.getRootNode().host) if (e.inert) return false; return true })) return all.nth(i)
  }
  return null
}

async function lookAt(width) {
  const o = await open(width, { reducedMotion: 'reduce' })
  if (!o) return null
  const { ctx, page, footer, errors } = o
  const at = `${width}px`
  await footer.screenshot({ path: join(opt.out, `footer-${width}.png`) })
  if (width === WIDE) await page.screenshot({ path: join(opt.out, `page-end-${width}.png`) })
  const v = await footer.evaluate(measure)
  if (v.sideways > 1 && v.footerSticksOut) add('FAIL', `The footer makes the page scroll sideways by ${v.sideways}px`, at)
  else if (v.sideways > 1) add('NOTE', `The page scrolls sideways by ${v.sideways}px, though not because of the footer`, at)
  if (!v.links.length) add('FAIL', 'No visible links in the footer', at)
  for (const l of v.links) {
    const name = l.name || l.href
    if (!l.name) add('FAIL', `A link to "${l.href}" has no text or label`, at)
    if (l.dead) add('FAIL', `"${name}" goes nowhere (href "${l.href}")`)
    if (l.clipped) add('FAIL', `"${name}" is cut off`, at)
    if (l.h < 24 || l.w < 24) add(width < 600 ? 'FAIL' : 'WARN', `"${name}" is a very small target (under 24px)`, `${at}: ${l.w}×${l.h}`)
    else if (width < 600 && l.h < 40) add('WARN', `"${name}" is under 40px tall to tap`, `${at}: ${l.h}px`)
    if (l.size && l.size < 12) add('WARN', `"${name}" is set under 12px`, `${at}: ${l.size}px`)
  }
  for (const [a, b] of v.overlaps) add('FAIL', `"${a}" and "${b}" overlap`, at)
  for (const c of v.contrast) add(c.link ? 'FAIL' : 'WARN', `"${c.text}" is low contrast`, `${at}: ${c.ratio}:1`)
  if (v.unsure.length) add('NOTE', `Contrast can't be worked out over an image, gradient or see-through text, so check by eye: ${v.unsure.slice(0, 6).join(', ')}`)
  if (width === WIDE) {
    info.height = v.height
    if (!v.isFooter) add('WARN', 'The element is not a <footer>')
    if (!v.nav) add('WARN', 'The links are not inside a <nav>')
    else if (!v.navLabel) add('WARN', 'The <nav> has no aria-label')
    if (v.height > 900) add('WARN', `${v.height}px tall, more than a laptop screen: it can't be seen as one thing`)
  }
  for (const e of new Set(errors)) add('WARN', `Script error on the page: ${e.slice(0, 160)}`)
  await ctx.close()
  return { width, ...v }
}

// every link on the widest layout is there on the others
function compareLinks(views) {
  const [wide, ...rest] = views.filter(Boolean)
  for (const v of rest) {
    const has = new Set(v.links.map((l) => l.href))
    for (const l of wide.links) if (!has.has(l.href)) add('FAIL', `"${l.name || l.href}" is missing on narrower screens`, `${v.width}px`)
  }
  info.links = wide?.links.map(({ name, href }) => ({ name, href }))
}

async function hoverAndFocus() {
  const o = await open(WIDE, { reducedMotion: 'reduce' })
  if (!o) return
  const { ctx, page, footer } = o
  const box = async () => footer.evaluate((f) => Math.round(f.getBoundingClientRect().height))
  const shot = (path) => footer.screenshot({ path, animations: 'disabled' })
  const settle = () => page.waitForTimeout(260)
  await page.mouse.move(1, 1); await settle()
  const rest = await shot(), height = await box()
  const links = await footer.locator('a[href]:visible').elementHandles()
  const dullHover = []
  for (const [i, l] of links.slice(0, 40).entries()) {
    const name = await nameOf(l), b = await l.boundingBox()
    if (!b) continue
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await settle()
    const s = await shot(i === 0 ? join(opt.out, 'hover-first.png') : undefined)
    if (s.equals(rest)) dullHover.push(name)
    if (Math.abs((await box()) - height) > 1) add('FAIL', `Hovering "${name}" changes the footer's height`)
    const top = await l.evaluate((el) => { const r = el.getBoundingClientRect(); const t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !t || el.contains(t) || t.contains(el) })
    if (!top) add('FAIL', `Something sits on top of "${name}", so it can't be clicked in the middle`)
  }
  if (dullHover.length) add('WARN', `Nothing changes on hover: ${dullHover.join(', ')}`)

  // the keyboard: press Tab from the first link and see where it goes
  await page.mouse.move(1, 1); await settle()
  await page.keyboard.press('Shift')
  await links[0]?.focus()
  const seen = new Set(), dullFocus = []
  for (let i = 0; i < links.length + 8; i++) {
    const cur = await footer.evaluate((f) => {
      const a = document.activeElement
      if (!a || !f.contains(a)) return null
      const all = [...f.querySelectorAll('a[href]')]
      return { i: all.indexOf(a), name: (a.getAttribute('aria-label') || a.textContent || a.tagName).trim().replace(/\s+/g, ' '), shown: a.getClientRects().length > 0 && getComputedStyle(a).visibility !== 'hidden' }
    })
    if (!cur) break
    if (cur.i >= 0) {
      if (seen.has(cur.i)) break
      seen.add(cur.i)
      await settle()
      if ((await shot(seen.size === 2 ? join(opt.out, 'focus-second.png') : undefined)).equals(rest)) dullFocus.push(cur.name)
      if (!cur.shown) add('FAIL', `Tab lands on "${cur.name}", which isn't visible`)
    }
    await page.keyboard.press('Tab')
  }
  if (dullFocus.length) add('FAIL', `Nothing shows when focused with the keyboard: ${dullFocus.join(', ')}`)
  if (seen.size < links.length) add('FAIL', `Tab reaches ${seen.size} of ${links.length} links`)
  await ctx.close()
}

// text that follows the moving part can rewrap and push the page about: point all over it, focus everything, watch the height
async function steady(width) {
  const o = await open(width, { hasTouch: false })
  if (!o) return
  const { ctx, page, footer } = o
  const height = () => footer.evaluate((f) => Math.round(f.getBoundingClientRect().height))
  await page.mouse.move(1, 1); await page.waitForTimeout(300)
  const seen = [await height()]
  const b = await footer.boundingBox(), vh = page.viewportSize().height
  for (let y = 0; y < 6; y++) for (let x = 0; x < 9; x++) {
    const py = b.y + (b.height * (y + 0.5)) / 6
    if (py < 0 || py > vh) continue
    await page.mouse.move(b.x + (b.width * (x + 0.5)) / 9, py); await page.waitForTimeout(40)
    seen.push(await height())
  }
  await page.mouse.move(1, 1)
  for (const l of (await footer.locator('a[href]:visible').elementHandles()).slice(0, 40)) { await l.focus().catch(() => {}); await page.waitForTimeout(40); seen.push(await height()) }
  const jump = Math.max(...seen) - Math.min(...seen)
  if (jump > 1) add('FAIL', "The footer's height jumps as it is used. Reserve the room for the tallest state", `${width}px: by ${jump}px`)
  await ctx.close()
}

async function motion() {
  const o = await open(WIDE)
  if (!o) return
  const { ctx, page, footer } = o
  await page.mouse.move(1, 1)
  const shots = []
  for (let i = 0; i < 4; i++) { shots.push(await footer.screenshot({ path: join(opt.out, `idle-${i}s.png`) })); if (i < 3) await page.waitForTimeout(1000) }
  info.movesAtRest = shots.some((s) => !s.equals(shots[0]))
  add('NOTE', info.movesAtRest ? 'Moves while idle (see idle-0s to idle-3s)' : 'Still while idle')
  // off screen: is it still drawing?
  await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(400)
  const off = await footer.evaluate((f) => f.getBoundingClientRect().top >= innerHeight)
  if (off) {
    const n = await page.evaluate(async () => { const a = window.__frames; await new Promise((r) => setTimeout(r, 1000)); return window.__frames - a })
    info.framesOffScreen = n
    if (n > 5) add('WARN', 'Something on the page keeps drawing while the footer is off screen. If it is the footer, stop it', `${n} frames in 1s`)
  } else add('NOTE', 'The page is too short to scroll the footer off screen, so whether it stops drawing there was not checked. Put a screen or more of page above it')
  await ctx.close()
}

async function reducedMotion() {
  const o = await open(WIDE, { reducedMotion: 'reduce' })
  if (!o) return
  await o.page.mouse.move(1, 1); await o.page.waitForTimeout(500)
  const a = await o.footer.screenshot(); await o.page.waitForTimeout(1500)
  if (!a.equals(await o.footer.screenshot())) add('FAIL', 'Still moves with reduced motion switched on')
  await o.ctx.close()
}

async function withoutScript(expected) {
  const ctx = await browser.newContext({ viewport: { width: WIDE, height: 900 }, javaScriptEnabled: false })
  const page = await ctx.newPage()
  await page.goto(url, { waitUntil: 'load', timeout: 30000 })
  const footer = await pick(page)
  const n = footer ? await footer.locator('a[href]:visible').count() : 0
  if (n < expected) add('WARN', `Without JavaScript ${n} of ${expected} links are there. Fine for a client-only app, not for a server-rendered site`)
  else await footer.screenshot({ path: join(opt.out, 'no-script.png') })
  await ctx.close()
}

async function nameOf(h) { return h.evaluate((a) => (a.getAttribute('aria-label') || a.textContent || a.title || a.href).trim().replace(/\s+/g, ' ')) }

// runs in the page
function measure(f) {
  const vis = (el) => { const s = getComputedStyle(el); return el.getClientRects().length > 0 && s.visibility !== 'hidden' && +s.opacity > 0.01 }
  const fr = f.getBoundingClientRect()
  const vw = document.documentElement.clientWidth
  const parse = (c) => { const m = c.match(/^rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[\s,/]+/).map(Number); return [p[0], p[1], p[2], p[3] ?? 1] }
  // any colour the browser understands, as rgba
  const canvas = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true })
  const rgba = (c) => parse(c) || (() => { canvas.clearRect(0, 0, 1, 1); canvas.fillStyle = c; canvas.fillRect(0, 0, 1, 1); const d = canvas.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255] })()
  const over = (t, b) => [0, 1, 2].map((i) => t[i] * t[3] + b[i] * (1 - t[3])).concat(1)
  const lum = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 }); return 0.2126 * r + 0.7152 * g + 0.0722 * b }
  const ground = (el) => {
    const layers = []; let faded = false
    for (let e = el; e; e = e.parentElement) {
      const s = getComputedStyle(e)
      if (+s.opacity < 1) faded = true
      if (s.backgroundImage !== 'none') return null
      const c = rgba(s.backgroundColor)
      if (c[3] > 0) layers.push(c)
      if (c[3] >= 1) break
    }
    if (faded) return null
    return layers.reverse().reduce((b, t) => over(t, b), [255, 255, 255, 1])
  }
  const textNodes = (root) => { const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), out = []; while (w.nextNode()) if (w.currentNode.data.trim() && vis(w.currentNode.parentElement)) out.push(w.currentNode); return out }
  const read = (root) => textNodes(root).filter((n) => !n.parentElement.closest('[aria-hidden="true"]')) // leaves out drawn letters and decoration
  const rects = (n) => { const r = document.createRange(); r.selectNodeContents(n); return [...r.getClientRects()] }
  // the same boxes, less what a clipping parent hides
  const shown = (n) => rects(n).map((r) => {
    let { left, right, top, bottom } = r
    for (let e = n.parentElement; e && e !== f; e = e.parentElement) {
      const s = getComputedStyle(e)
      if (s.display === 'inline' || !/hidden|clip/.test(s.overflowX + s.overflowY)) continue
      const b = e.getBoundingClientRect()
      left = Math.max(left, b.left); right = Math.min(right, b.right); top = Math.max(top, b.top); bottom = Math.min(bottom, b.bottom)
    }
    return { left, right, top, bottom }
  })
  const cut = (n) => rects(n).some((r) => {
    if (r.width < 1) return false
    if (r.left < -1 || r.right > vw + 1) return true
    for (let e = n.parentElement; e; e = e.parentElement) {
      const s = getComputedStyle(e), b = e.getBoundingClientRect()
      if (/hidden|clip|auto|scroll/.test(s.overflowX) && s.display !== 'inline' && (r.right > b.right + 1.5 || r.left < b.left - 1.5)) return true
      if (/hidden|clip/.test(s.overflowY) && s.display !== 'inline' && (r.top + r.height / 2 > b.bottom || r.top + r.height / 2 < b.top)) return true
      if (e === f) break
    }
    return false
  })
  // a label wider than the box it is drawn in, with nothing clipping it
  const spills = (a) => { const b = a.getBoundingClientRect(); return getComputedStyle(a).display !== 'inline' && read(a).some((n) => rects(n).some((r) => r.right > b.right + 1.5 || r.left < b.left - 1.5)) }

  const anchors = [...f.querySelectorAll('a[href]')].filter(vis)
  const links = anchors.map((a) => {
    const r = a.getBoundingClientRect(), href = a.getAttribute('href').trim(), nodes = read(a)
    return {
      name: (a.getAttribute('aria-label') || a.innerText || a.querySelector('img[alt]')?.alt || a.querySelector('svg title')?.textContent || a.title || '').trim().replace(/\s+/g, ' '),
      href, dead: href === '' || href === '#' || /^javascript:/i.test(href), w: Math.round(r.width), h: Math.round(r.height),
      clipped: nodes.some(cut) || spills(a), size: nodes.length ? Math.min(...nodes.map((n) => parseFloat(getComputedStyle(n.parentElement).fontSize))) : 0,
    }
  })
  const boxes = anchors.map((a, i) => ({ name: links[i].name, rs: read(a).flatMap(shown) }))
  const overlaps = []
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    if (boxes[i].rs.some((p) => boxes[j].rs.some((q) => Math.min(p.right, q.right) - Math.max(p.left, q.left) > 2 && Math.min(p.bottom, q.bottom) - Math.max(p.top, q.top) > 4))) overlaps.push([boxes[i].name, boxes[j].name])
  }
  const contrast = [], unsure = new Set()
  for (const n of read(f)) {
    const el = n.parentElement
    const text = n.data.trim().replace(/\s+/g, ' ').slice(0, 40), s = getComputedStyle(el), bg = ground(el)
    if (!bg || el.closest('svg')) { unsure.add(text); continue }
    const fg = over(rgba(s.color), bg), [x, y] = [lum(fg), lum(bg)].sort((p, q) => q - p), ratio = (x + 0.05) / (y + 0.05)
    const px = parseFloat(s.fontSize), big = px >= 24 || (px >= 18.66 && +s.fontWeight >= 700)
    if (ratio < (big ? 3 : 4.5)) contrast.push({ text, ratio: ratio.toFixed(1), link: !!el.closest('a') })
  }
  const nav = f.matches('nav') ? f : f.querySelector('nav') || f.closest('nav')
  return {
    height: Math.round(fr.height), isFooter: f.tagName === 'FOOTER' || f.getAttribute('role') === 'contentinfo' || !!f.closest('footer') || !!f.querySelector('footer'),
    nav: !!nav, navLabel: !!nav && (nav.hasAttribute('aria-label') || nav.hasAttribute('aria-labelledby')),
    sideways: document.documentElement.scrollWidth - vw,
    footerSticksOut: [...f.querySelectorAll('*')].some((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.right > vw + 1 }),
    links, overlaps, contrast, unsure: [...unsure],
  }
}

// ---------------------------------------------------------------- finding a browser

async function launch() {
  const lib = await playwright()
  const cache = [join(homedir(), 'Library/Caches/ms-playwright'), join(homedir(), '.cache/ms-playwright'), join(process.env.LOCALAPPDATA || '', 'ms-playwright')]
  const tries = [process.env.CHROME_PATH && { executablePath: process.env.CHROME_PATH }, {}, { channel: 'chrome' }, { channel: 'msedge' }]
  for (const dir of cache) {
    if (!existsSync(dir)) continue
    for (const d of (await readdir(dir)).filter((n) => n.startsWith('chromium')).sort().reverse()) for (const p of [
      'chrome-headless-shell-mac-arm64/chrome-headless-shell', 'chrome-headless-shell-mac-x64/chrome-headless-shell', 'chrome-headless-shell-linux64/chrome-headless-shell', 'chrome-headless-shell-win64/chrome-headless-shell.exe',
      'chrome-mac/Chromium.app/Contents/MacOS/Chromium', 'chrome-linux/chrome', 'chrome-win/chrome.exe']) if (existsSync(join(dir, d, p))) tries.push({ executablePath: join(dir, d, p) })
  }
  for (const p of ['/Applications/Brave Browser.app/Contents/MacOS/Brave Browser', '/usr/bin/chromium', '/usr/bin/google-chrome']) if (existsSync(p)) tries.push({ executablePath: p })
  for (const t of tries.filter(Boolean)) try { return await lib.chromium.launch(t) } catch {}
  quit('No Chrome or Chromium found. Run `npx playwright install chromium`, or set CHROME_PATH.')
}

async function playwright() {
  const from = [process.cwd(), resolve(url.startsWith('file:') ? fileURLToPath(url.replace(/[?#].*/, '')) : '.', '..'), import.meta.dirname, join(homedir(), '.cache/product-footer')]
  const npx = join(homedir(), '.npm/_npx')
  if (existsSync(npx)) for (const d of await readdir(npx)) from.push(join(npx, d))
  for (const dir of from) for (const name of ['playwright-core', 'playwright']) {
    try { const m = await import(pathToFileURL(createRequire(join(dir, 'x.js')).resolve(name)).href); const lib = m.chromium ? m : m.default; if (lib?.chromium) return lib } catch {}
  }
  quit('Needs playwright-core. Run `npm i --prefix ~/.cache/product-footer playwright-core`, then try again.')
}
