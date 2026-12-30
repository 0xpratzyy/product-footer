---
name: product-footer
description: Design and build a one-of-a-kind website footer derived from the product itself, where the site's links become parts of the thing the product's users work with (a video product's footer is an edit timeline whose links are clips; a garment studio's is a care label). Use whenever someone wants a custom, creative, memorable or signature footer, a footer that "feels like our product", a redesign of a boring link-column footer, or shares footer inspiration (footer.design, a screenshot of a footer they like), and also when building a landing page or marketing site whose footer has not been designed yet. Covers finding the idea, mapping links onto it, building it in the project's own stack, the phone version, and a browser check. Not for email footers, document footers or legal footer text.
---

# Product footer

Make a footer that could only belong to this product.

## The one idea

**The links are parts of the thing the product's users already handle.**

Refs is a library of videos taken apart shot by shot. Its footer is an edit timeline: every link is a clip on a V1 or A1 track, a playhead drifts across and lights the clip under it, and moving the mouse scrubs it. Nothing sits beside the links as decoration. The links are the timeline. See `references/refs-timeline.md` for how each piece was decided, and run `examples/refs-timeline/index.html`.

Most "creative" footers don't do this. They put ordinary link columns next to a giant wordmark, a landscape or a pile of stickers. That can look lovely, and any other company could use it by changing the name.

Five ways it goes wrong:

- **Decoration.** The idea sits next to the links. Delete the art and an ordinary footer is left.
- **Category cliché.** A terminal for a developer tool, a globe for anything global, a node graph for anything AI, a chat bubble for a chatbot. True of the category, so it says nothing about this product.
- **Costume.** A replica so faithful that someone looking for Privacy has to work out how it operates first.
- **Cockpit.** Readouts to fill the instrument: coordinates, percentages, sizes, colour chips, version numbers, "all systems operational". Made up, they are small lies. True, they are still clutter: a row like `left 0% top 0% wide 100%` tells a visitor nothing they came for.
- **Shouting.** Brighter and busier than the page above it. A footer is where the page comes to rest. It should be quiet until someone touches it.

## Workflow

### 1. Look at the product, not its description

A tagline gives you the category. The idea is in the details of the surface people actually use, so open it: the app or its screenshots, the site, the main components in the code, a file it produces. Read the existing footer, the design tokens, the fonts and the stack while you are there.

Write down, from what you saw:

- **The surface.** What do its users look at for the longest time? What do they make with it, or take away from it?
- **The parts.** What is that surface made of? Which parts come in rows, sets or a sequence, at different lengths? Links are 6 to 14 short labels of uneven length, so this is what will hold them.
- **The marks.** The small native notation an insider would recognise: `V1`, a bar number, a perforation, a hunk header, a seat row.
- **The gesture.** What do users do to it all day? Scrub, tear, thread, drag, tick, stamp.
- **Its own artwork and words.** Drawings, cutouts, icons and sentences already on the site. A line the product has already written about itself beats a new one, and its own artwork can sometimes be the links.
- **The facts, if any.** A number earns a place only when a visitor would want it or the idea can't be read without it, like the times on a ruler. Most footers need none. Note where each one came from.

### 2. Find three candidates, then pick

Take each candidate from a different place, because the first idea is usually the category's: the surface users work on, the thing the product makes, the notation of its field, how the thing is delivered or packaged. `references/surfaces.md` has starting points by kind of product, with the cliché to step past in each.

Fill in this table for each one:

| | |
|---|---|
| A link is | a clip |
| A group of links is | a track (V1 main pages, A1 the rest) |
| A link's size or place comes from | in and out points on a ruler |
| The part that moves, and what it does to a link | the playhead, which lights the clip it crosses |
| What the visitor can do to it | scrub it |
| The closing line | "End of reel" |

Then put each through four tests:

1. **Swap.** Put a competitor's name on it, then a company from another field. If it still works for the second, it is decoration. If it works equally well for every competitor, look for something more specific to how this product does it.
2. **Delete.** Remove everything that isn't a link. If an ordinary footer is left, the links aren't in the idea.
3. **Stranger.** Someone who has never seen the product still finds Pricing and Privacy in a second or two, as plain readable words.
4. **Label.** The real labels fit the parts at phone width, including the longest one.

A candidate with no answer for "a link is" or "the part that moves" is out. If two survive, take the one built on what this product does that others like it don't. That is usually where the idea nobody expects is: a default in the settings, a rule in the code, a file in the repo. Pick it yourself and build it; the runners-up go in your closing message as a line each, so the user can redirect you cheaply.

If nothing survives, the product's paper form often does: its label, ticket, receipt, index card, spine. If the user asked for something plain, or it is a service where people arrive worried (medical, legal, government), do a well-set quiet footer and say why.

### 3. Fix the links before drawing

List every link with its real destination, taken from the existing footer, the routes or the sitemap. Don't invent pages to fill the shape; if a slot is empty, leave it empty or change the shape. Split them into the few people come for and the fine print, since most ideas have a natural loud row and quiet row.

If there is no site yet, use the links the user gave you and list any assumed ones in your closing message.

### 4. Draw it at rest

Rest is what nearly everyone sees, so it has to be recognisable as a still, with nothing hovered. A structure that works:

- the wordmark, and one plain sentence about what the product is or stands for, in its own words where it has them
- the instrument, holding all the links
- a closing row: copyright on one side, and one short line in the product's own words on the other

Borrow the **structure and marks** of the real thing (its rows, ruler, spacing, notation) and draw them in the site's own colours, type and line weights. Skip textures, shadows and fake material: a hairline drawing of a care label reads as a care label, and it still belongs to the page. Use one accent, on the moving part only. Keep marks and numbers small and quiet, in the site's mono face if it has one. Labels stay in the site's normal text face at 13px or more.

**Quiet is not faint.** Quiet means still, few colours and no shouting. It doesn't mean pale grey hairlines nobody notices. Give the drawing one part with real size or weight, so it holds from across the room, and check it by shrinking the screenshot to a thumbnail: the idea should survive.

**Nothing at rest should look picked.** The brightest spot must not be something you can't click, and no link should look like the current page because the moving part happens to be parked there. And if the parts carry numbers, make sure a stranger won't read them as facts about that link.

**No extras.** Two or three native marks are enough to be recognised. Then point at everything that isn't a link, the name, the one sentence or the legal line, and ask what a visitor would lose without it. If the answer is "nothing, but it looks technical", delete it: live readouts, swatches, status dots, counters, serial numbers, clocks.

Height: roughly 400 to 600px on a laptop. A footer taller than the screen can't be seen as one thing.

### 5. Give it one behaviour

One rule for how it moves, which a visitor learns the first time they touch it, and the movement always lands on a link. In the Refs footer the playhead lights the clip it crosses. In a footer where every link is a different object, the rule can be "touch one and it does its one thing". A second rule competes with the first.

- **Idle:** slow enough that you notice it only after a few seconds, and stopped whenever the footer is off screen. If the real object wouldn't move by itself, let it rest.
- **Pointer:** it takes the part over straight away, with no easing lag. Let go and it carries on from where it was left.
- **Keyboard:** focusing a link does what hovering does, and the focus ring stays visible.
- **Touch:** nothing may depend on hover, and the page must still scroll when a finger lands on the footer.
- **Reduced motion:** it rests in its best-looking position. Pointer and focus still work.
- **Clicking a link just follows it.** Don't put an animation between the click and the page.

`references/build.md` has working code for all of these: the loop, takeover, focus, sizing parts from their labels, and framework notes. Read it before writing the component.

### 6. Redesign it for the phone

Squeezing the desktop version clips the labels. Keep the idea and change the arrangement: more rows with fewer parts, or the instrument turned on its side. Every link in the desktop version is there, whole, at 390 and 320px, with at least 40px of height to tap.

### 7. Look at it, then check it

```bash
node <skill>/scripts/check-footer.mjs <url or file.html> --out /tmp/footer-check
```

It takes screenshots at five widths plus hover, focus and motion frames, and it reports clipped or overlapping labels, sideways scroll, dead links, links missing on phones, low contrast, small tap targets, invisible focus, height that jumps while it is used, motion that ignores the reduced-motion setting, and drawing that continues off screen. The page needs to be taller than the window, so if the footer is on a page of its own, put a stand-in for the end of the page above it. For a footer in a running site, give it the page's URL; `--select` picks the element if it isn't `footer`.

Fix every FAIL and read every WARN. The script can't tell whether the footer is any good, so open the screenshots and answer:

- Covering the wordmark, would someone who uses this product name it from the still?
- Would someone who has never used it find Privacy straight away?
- Beside the page above, does it belong: same type, same line weight, and quieter?
- What is the first thing you'd remove? Remove it. Is there any number, chip or label nobody asked for? Remove that too.
- On the phone, is it still the idea, or did it turn into a list?
- As a thumbnail, does the idea still show, or has it gone grey?
- With nothing touched, does any link look selected?
- Is anything showing that belongs to another width: a spare row, a second label, a line that runs on into nothing?

### 8. Hand over

Tell the user, briefly: the idea in a sentence, what moves and why, the runners-up in a line each, where any number came from, any links you assumed, and what you checked with the result.

## Fitting in

The project's design rules and tokens win over anything here, and so do the user's own. Use the stack that is there and add no dependency for a footer. Keep links as real `<a>` elements inside `<footer>` and `<nav aria-label="Footer">`, in the server-rendered HTML, so they work before and without JavaScript. Drawn marks (rulers, ticks, notation) are `aria-hidden`.

If the user shares a footer they like, take what makes it work, usually how the links relate to the idea, and not its look. For looking through real ones, `references/gallery.md` says what is on footer.design, how to search it and what most of it gets wrong for this purpose.

## Files

| File | Read it when |
|---|---|
| `references/refs-timeline.md` | Step 2, to see one worked out from product to finished parts |
| `references/more-examples.md` | Step 2, for more in short, none of them alike |
| `references/surfaces.md` | Step 2, when candidates come out as the category's cliché |
| `references/build.md` | Step 5, before writing code |
| `references/gallery.md` | The user wants references, or shares one |
| `examples/` | Whole footers, each a page you can open in a browser. Look at them for the level of finish. Take the reasoning, not the shape |
