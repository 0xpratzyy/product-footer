// Builds site/dist from site/src and the example footers in the skill, so the site shows the same files the skill ships.
// node site/build.mjs
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync } from 'node:fs'
import { dirname, join, basename } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createHash } from 'node:crypto'
import { examples } from './src/examples.mjs'
import { board, compare, feet } from './src/shop.mjs'
import { big, icon, logo } from './src/type.mjs'

const HOME = 'https://onlyfooters.vercel.app/' // link previews need the whole address
const site = dirname(fileURLToPath(import.meta.url)), src = join(site, 'src'), dist = join(site, 'dist')
const shipped = join(site, '../skills/product-footer/examples')
rmSync(dist, { recursive: true, force: true })
mkdirSync(join(dist, 'fonts'), { recursive: true })
cpSync(join(site, 'fonts'), join(dist, 'fonts'), { recursive: true })
cpSync(join(site, 'public'), dist, { recursive: true })

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const faces = [], scripts = []

// Each footer goes into its own shadow root: full width, its own styles, nothing leaking either way.
function lift(x) {
  const dir = join(shipped, x.dir), html = readFileSync(join(dir, 'index.html'), 'utf8')
  let css = [...html.matchAll(/<style>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join('\n')
  let n = 0
  css = css.replace(/@font-face\s*{[^}]*}/g, (face) => {
    faces.push(face.replace(/url\((['"]?)([^)'"]+)\1\)/g, (_, q, url) => {
      const name = url.startsWith('data:') ? `${x.key}-${++n}.woff2` : `${x.key}-${basename(url)}`
      const bytes = url.startsWith('data:') ? Buffer.from(url.split(',')[1], 'base64') : readFileSync(join(dir, url))
      writeFileSync(join(dist, 'fonts', name), bytes)
      return `url(fonts/${name})`
    }))
    return ''
  })
  css = css.replace(/:root\b/g, ':host').replace(/(^|[},\s])body\s*{/g, '$1.body{')
  const footer = html.match(/<footer[\s\S]*<\/footer>/)[0]
    .replace(/(<a\b[^>]*?)href="#[^"]*"/g, `$1href="${x.url}"`)
    .replace(/<a /g, '<a target="_blank" rel="noopener" ')
  const code = html.match(/<script[^>]*>([\s\S]*?)<\/script>\s*(?:<\/body>\s*<\/html>|<\/html>)?\s*$/)?.[1] ?? ''
  scripts.push(`  ${x.key}(document) {\n${code}\n  },`)
  return `<template shadowrootmode="open"><style>:host{all:initial;display:block}${css}
[data-fly],[data-fly]::before{-webkit-text-fill-color:transparent!important;-webkit-text-stroke-color:transparent!important;text-shadow:none!important}${x.css ?? ''}</style><div class="body">${footer}</div></template>`
}

// `is` and `so` are the whole explanation. `plain` is the same links as the grey footer everyone has.
const example = (x) => `
<section class="ex" id="${x.key}" aria-labelledby="${x.key}-h">
  <h3 class="wrap" id="${x.key}-h" tabindex="-1"><span>${esc(x.is)}</span> ${esc(x.so)}</h3>
  <div class="stage" data-key="${x.key}" data-mid="${x.mid}" style="--bg:${x.bg}"><div class="live">${lift(x)}</div>
    <div class="plain" aria-hidden="true"><div class="plain-in"><div class="plain-name"><b>${esc(x.name)}</b></div>${x.plain.map((col) => `<div class="plain-col">${col.map((l) => `<i>${esc(l)}</i>`).join('')}</div>`).join('')}</div></div>
    <div class="fly" aria-hidden="true"></div>
  </div>
</section>`

const found = examples.filter((x) => existsSync(join(shipped, x.dir, 'index.html')))
for (const x of examples) if (!found.includes(x)) console.warn('left out, no such example:', x.dir)
let page = readFileSync(join(src, 'index.html'), 'utf8')
const parts = {
  examples: found.map(example).join(''), board: board(found), compare, feet,
  nice: big('nice', 'shoes'), same: big('same site', 'new shoes'), pick: big('pick a pair'), take: big('take them', 'home'), logo,
}
page = page.replaceAll('{home}', HOME).replace(/<!--\s*build:(\w+)\s*-->/g, (_, k) => parts[k])
writeFileSync(join(dist, 'site.css'), faces.join('\n') + '\n' + readFileSync(join(src, 'site.css'), 'utf8'))
writeFileSync(join(dist, 'site.js'), `const footers = {\n${scripts.join('\n')}\n}\n` + readFileSync(join(src, 'site.js'), 'utf8'))
// A new page never runs with an old script or style from the browser's cache.
const stamp = (f) => `"${f}?v=${createHash('sha256').update(readFileSync(join(dist, f))).digest('hex').slice(0, 8)}"`
for (const f of ['site.css', 'site.js']) page = page.replace(`"${f}"`, stamp(f))
writeFileSync(join(dist, 'favicon.svg'), icon)
writeFileSync(join(dist, 'index.html'), page)
console.log(`built ${found.length} footers, ${(Buffer.byteLength(page) / 1024).toFixed(0)} KB of HTML`)
