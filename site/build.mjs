// Builds site/dist from site/src and the example footers in the skill, so the site shows the same files the skill ships.
// node site/build.mjs
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync } from 'node:fs'
import { dirname, join, basename } from 'node:path'
import { fileURLToPath } from 'node:url'
import { examples } from './src/examples.mjs'

const HOME = 'https://0xpratzyy.github.io/product-footer/' // link previews need the whole address
const site = dirname(fileURLToPath(import.meta.url)), src = join(site, 'src'), dist = join(site, 'dist')
const shipped = join(site, '../skills/product-footer/examples')
rmSync(dist, { recursive: true, force: true })
mkdirSync(join(dist, 'fonts'), { recursive: true })
cpSync(join(site, 'fonts'), join(dist, 'fonts'), { recursive: true })
cpSync(join(site, 'public'), dist, { recursive: true })

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const faces = [], scripts = []

// Each footer goes into its own shadow root: full width, its own styles, nothing leaking either way.
function lift(x, file = join(shipped, x.dir, 'index.html')) {
  const dir = dirname(file), html = readFileSync(file, 'utf8')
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

const plain = (x) => `<div class="plain" aria-hidden="true"><div class="plain-in"><div class="plain-name"><b data-name>${esc(x.name)}</b><small>© 2026 <span data-name>${esc(x.name)}</span>. All rights reserved.</small></div>${
  x.columns.map(([h, ...links]) => `<div class="plain-col"><small>${h}</small>${links.map((l) => `<span><i>${esc(l)}</i></span>`).join('')}</div>`).join('')}</div></div>`

const stage = (x) => `<div class="stage" ${x === found[0] ? 'id="refs" ' : ''}data-key="${x.key}" style="${world(x)}">
      <div class="live" role="group" aria-label="The ${esc(x.name)} footer, live">${lift(x)}</div>
      ${plain(x)}
    </div>`
const notes = (x) => `<div class="ex-notes">
        <p><b>${esc(x.name)}.</b> ${esc(x.what)}</p>
        <p>${esc(x.found)} ${esc(x.moves)}</p>
        <p class="ex-status">${x.status}</p>
      </div>`
const world = (x) => `--bg:${x.bg};--fg:${x.fg};--face:${x.face}`
const scene = (x) => `
<section class="ex" id="${x.key}" style="${world(x)}" aria-labelledby="${x.key}-h">
  <div class="track">
  <div class="pin" data-scene data-way="${x.way ?? ''}">
    <div class="ex-top wrap">
      <h2 id="${x.key}-h">A link is <span class="roll"><span class="was" aria-hidden="true">${esc(x.was)}</span><span class="now">${esc(x.linkIs)}.</span></span></h2>
      ${notes(x)}
    </div>
    ${stage(x)}
    <div class="fly" aria-hidden="true"></div>
  </div>
  <div class="run"></div>
  </div>
  <div class="after wrap">${notes(x)}</div>
</section>`

const found = examples.filter((x) => existsSync(join(shipped, x.dir, 'index.html')))
for (const x of examples) if (!found.includes(x)) console.warn('left out, no such example:', x.dir)
let page = readFileSync(join(src, 'index.html'), 'utf8')
const parts = {
  hero: stage(found[0]),
  first: `<section class="ex-first" style="${world(found[0])}" aria-labelledby="${found[0].key}-h"><div class="wrap ex-top"><h2 id="${found[0].key}-h">Here a link is ${esc(found[0].linkIs)}.</h2>${notes(found[0])}</div></section>`,
  examples: found.slice(1).map(scene).join(''),
  sheets: found.map((x, i) => `<li class="sheet" style="z-index:${found.length - i};${world(x)}"><a href="${x.sheet.href}"><span class="sheet-art" aria-hidden="true">${x.sheet.art}</span><span class="sheet-row"><span>${esc(x.sheet.label)}</span><span aria-hidden="true">${esc(x.sheet.closing)}</span></span></a></li>`).join('\n'),
  broken: `<div class="broken">${lift({ key: 'broken', url: '#', css: '@media (prefers-reduced-motion:reduce){*{animation:none!important}}[data-ok]{outline:2px solid #0000ee!important;outline-offset:1px}' }, join(site, '../tests/broken-footer.html'))}</div>`,
}
page = page.replaceAll('{home}', HOME).replace(/<!--\s*build:(\w+)\s*-->/g, (_, k) => parts[k])
writeFileSync(join(dist, 'index.html'), page)
writeFileSync(join(dist, 'site.css'), faces.join('\n') + '\n' + readFileSync(join(src, 'site.css'), 'utf8'))
const slot = Object.fromEntries(found.map((x) => [x.key, { name: x.name, on: x.on, nope: x.nope, mark: x.mark, bg: x.bg }]))
writeFileSync(join(dist, 'site.js'), `const slots = ${JSON.stringify(slot)}
const footers = {\n${scripts.join('\n')}\n}\n` + readFileSync(join(src, 'site.js'), 'utf8'))
console.log(`built ${found.length} footers, ${(Buffer.byteLength(page) / 1024).toFixed(0)} KB of HTML`)
