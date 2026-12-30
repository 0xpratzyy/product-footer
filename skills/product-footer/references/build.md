# Building it

Snippets are plain DOM code, to adapt to the project's framework. The Refs example uses all of them together.

**Contents:** Structure · Sizing parts from labels · The loop · Taking over · Reward on hover · Phone · Frameworks · Traps

## Structure

```html
<footer class="pf">
  <a class="pf-mark" href="/">Name</a>
  <p>One plain sentence.</p>
  <div class="pf-box">            <!-- positioned; the moving part is measured against this -->
    <div aria-hidden="true">…ruler, ticks, notation…</div>
    <nav aria-label="Footer"><ul role="list">…<li data-part><a href="/pricing">Pricing</a></li>…</ul></nav>
    <div class="pf-moving" aria-hidden="true"></div>
  </div>
  <div class="pf-end"><span>© 2026 Name</span><span>Closing line</span></div>
</footer>
```

- Prefix every class, or use the project's scoping. A footer is on every page, so a stray `.row` breaks things far away.
- Take colours and fonts from the project's tokens.
- Write the copyright year however the site already does it.
- The moving part gets `pointer-events: none`, or it sits on top of the link you are trying to click.
- Drawn curves, scallops, notches and connectors are inline SVG or CSS. Keep the words as HTML text: they wrap, translate, get found with Cmd+F and are read aloud.

## Sizing parts from labels

If a part's width means something (time, length, quantity), let the label set the smallest it can be and share out the rest. Even widths look like a table; true-to-label widths look like the real object.

```js
// px each label needs, then the row's spare width shared in proportion
const need = labels.map((l) => measure(l) + padding * 2);
const spare = rowWidth - need.reduce((a, b) => a + b, 0);   // negative: too many parts, add a row
const widths = need.map((n) => n + spare * (n / (rowWidth - spare)));
```

Do this once, at the narrowest width the layout is used at, and write the result as percentages in the markup. The server-rendered page is then already right, with no measuring and no shift on load. Grid or flex with `flex: <n> 1 auto` often does the same job with no arithmetic.

## The loop

Run it only while there is something to see. This stops for reduced motion, off screen and while the visitor holds the part.

```js
const still = matchMedia('(prefers-reduced-motion: reduce)');
const s = { t: REST, held: false, seen: false, raf: 0, last: 0 };

function draw() {
  moving.style.transform = `translate3d(${(s.t / LENGTH) * boxWidth}px,0,0)`;
  for (const p of parts) {
    const on = s.t >= p.a && s.t < p.b;
    if (on !== p.on) { p.on = on; p.el.toggleAttribute('data-live', on); }   // write only on change
  }
}
function tick(now) {
  s.raf = 0;
  s.t = (s.t + Math.min(0.1, (now - s.last) / 1000) * SPEED) % LENGTH;      // clamp: a background tab returns with a huge gap
  s.last = now; draw();
  if (s.seen && !s.held && !still.matches) s.raf = requestAnimationFrame(tick);
}
const run  = () => { if (!s.raf && s.seen && !s.held && !still.matches) { s.last = performance.now(); s.raf = requestAnimationFrame(tick); } };
const stop = () => { cancelAnimationFrame(s.raf); s.raf = 0; };

new IntersectionObserver(([e]) => { s.seen = e.isIntersecting; s.seen ? run() : stop(); }).observe(footer);
new ResizeObserver(() => { boxWidth = box.clientWidth; draw(); }).observe(box);
```

Animate `transform` and `opacity` only. If the idea is a plain loop with no state, a CSS animation is simpler: wrap it in `@media (prefers-reduced-motion: no-preference)` and set `animation-play-state` from the same observer.

Not every idea needs a loop. A stub that tears a little under the pointer, or a stamp that lands when a link is focused, is a CSS transition, and the page has nothing running.

## Taking over

```js
const hold = (on) => { s.held = on; on ? stop() : run(); };
const seek = (x) => { const r = box.getBoundingClientRect(); s.t = clamp((x - r.left) / r.width) * LENGTH; draw(); };

box.addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; hold(true); seek(e.clientX); });
box.addEventListener('pointerleave', (e) => { if (e.pointerType !== 'touch') hold(false); });
box.addEventListener('focusin', (e) => { const p = partOf(e.target); if (p) { s.t = p.a + 0.01; hold(true); draw(); } });
box.addEventListener('focusout', (e) => { if (!box.contains(e.relatedTarget)) hold(false); });
```

- If there is something to drag on touch, make it a strip of its own that holds no links, with `touch-action: none` on that strip only. On the whole footer it stops the page scrolling.
- Coalesce heavy pointer work into one `requestAnimationFrame`.
- Style the live state with an attribute (`[data-live]`), and give `:hover` and `:focus-visible` their own, slightly stronger styles. Links then answer without JavaScript too.
- A change of state never changes size. Reserve the room for anything that appears.

## Reward on hover

At most one part may do something extra when hovered, showing something real from the product. Load it on the first `pointerenter` or `focusin`, never with the page. Keep it faint enough that the label over it is as readable as before.

## Phone

Decide the arrangement at 390px on its own, then check 320px.

- **More rows, fewer parts each.** Same marks, same links.
- **Turned on its side.** A horizontal sequence becomes a vertical one, each part a full-width row.
- **One piece of it.** A wide object shown as the single section that holds the links.

If the arrangement can't be reached with CSS alone, render both and switch with `display: none` in a media query, which also takes the hidden one out of the tab order and the screen reader. Hiding with `opacity` or by moving it off screen leaves a second set of links to tab through.

Rows are at least 40px tall. Text stays at 12px or more.

## Frameworks

- **Next.js, Remix, Astro and the like:** the links are server-rendered. Only the behaviour is client code, either a small client component around server-rendered children or one effect on a ref. Update the DOM through refs inside the loop; React state at 60 frames a second re-renders the footer for nothing.
- **Next `<Link>`:** a footer puts a dozen links in view at once. `prefetch={false}` avoids fetching all of them.
- **Clean up** the frame, both observers and every listener when it unmounts.
- **Strict Mode** runs effects twice in development, so a missing cleanup shows as double speed.
- **Plain HTML or a site builder:** one `<script type="module">` after the footer.

## Traps

- `overflow: hidden` on the footer cuts focus rings. Use `overflow-x: clip` on the outermost element if something must bleed.
- A 1px line moved by `transform` blurs between pixels. Round it to 0.5px, or accept it on something slow.
- A shape cut with `clip-path` or `mask` cuts its own outline and focus ring. Draw the ring inside, or on an unclipped parent.
- Text rotated 90° reads as decoration. Fine for a mark, not for a link.
- Muted text on a muted ground: links need 4.5:1, and so does the copyright line.
- The page's own dark or light mode: check both if the site has both.
