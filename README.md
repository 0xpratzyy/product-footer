# product-footer

**Your footer could be anyone's. This skill makes one only your product could have.**

**[See it work](https://0xpratzyy.github.io/product-footer/)**: six footers, a slot machine, and one we broke on purpose.

![Plain link columns turn into a video editor's timeline, then into other products' footers](docs/demo.gif)

A free skill for coding agents. It looks at your product, finds the thing your users work with all day, and turns your footer's links into the parts of it. [Refs](https://refs.video) is a library of videos taken apart shot by shot, so its footer is an edit timeline and every link is a clip.

It doesn't add a picture next to four link columns. The links are the picture.

## Install

```sh
npx skills add 0xpratzyy/product-footer
```

It asks which agent you use. Or copy the folder in yourself:

```sh
git clone https://github.com/0xpratzyy/product-footer
mkdir -p ~/.claude/skills && cp -r product-footer/skills/product-footer ~/.claude/skills/    # Claude Code
mkdir -p ~/.cursor/skills && cp -r product-footer/skills/product-footer ~/.cursor/skills/    # Cursor
```

Then ask your agent:

```text
Make a footer for this site that could only be ours.
```
```text
Our footer is four boring columns. Redo it from the product itself.
```
```text
I like this footer [screenshot]. Do for us what it does for them.
```

## Examples

| Product | Where the idea was found | So a link is |
|---|---|---|
| [Refs](skills/product-footer/examples/refs-timeline/index.html) | its users spend the day in an edit timeline | a clip |
| [GameLooks](skills/product-footer/examples/gamelooks-frame/index.html) | the corner marks on its home page | a thing in the game |
| [Matchcut](skills/product-footer/examples/matchcut-headlines/index.html) | its contact sheet of blurred headlines | the word in focus |
| [botgate](skills/product-footer/examples/botgate-blocklist/index.html) | a list of 70 bots in the repo | a name left standing |
| [Claude Wrapped](skills/product-footer/examples/claude-wrapped-story/index.html) | its story cards, and a seven-letter word | a card in the story |
| [Orangepost](skills/product-footer/examples/orangepost-warmup/index.html) | a default setting in the code | a day of sending |

Refs is live on [refs.video](https://refs.video). The others were made as examples and aren't on those products' sites. Clone the repo to open them, or see them live on [the site](https://0xpratzyy.github.io/product-footer/). Claude Wrapped is fan-made and not affiliated with Anthropic.

## What it does

1. Opens the product: the app, the code, the files it produces, the current footer. A tagline only gives you the category.
2. Finds three ideas from three different places, and puts each through four tests.
3. Lists your real links before drawing anything. It doesn't invent pages to fill a shape.
4. Draws it at rest, in your own type and colours, then gives it one behaviour.
5. Rearranges it for phones, with every link still there.
6. Checks it in a real browser, looks at the screenshots, and fixes what it sees.

The four tests:

- **Swap.** Put another company's name on it. If it still works, it was decoration.
- **Delete.** Remove everything that isn't a link. If a normal footer is left, the links weren't in the idea.
- **Stranger.** Someone new still finds Pricing and Privacy in a second or two.
- **Label.** Your real labels fit at phone width.

## The checker works on any footer

```sh
node skills/product-footer/scripts/check-footer.mjs https://your-site.com --out /tmp/footer-check
```

It opens the page at five widths, hovers it, tabs through it and turns motion off. It reports clipped or overlapping labels, dead links, links that vanish on phones, low contrast, small tap targets, missing focus, height that jumps, and motion that ignores the reduced-motion setting. It needs Node and `playwright-core` with a Chrome or Chromium, and tells you what to run if either is missing.

To see it complain, run it on [tests/broken-footer.html](tests/broken-footer.html), which has six mistakes in it on purpose.

It can't tell you whether the footer is any good.

## Does it help?

We tried it on three real products. Each got two footers from the same brief, one made with the skill and one without. A separate agent then judged each pair without knowing which was which. It picked the one made with the skill two times out of three. In the one it lost, the other footer was bolder, so the skill now says that quiet doesn't mean faint. Three pairs and one judge is a small test.

## What it won't do

- Some products should have a plain footer. If people arrive worried (medical, legal, government), the skill says so and sets a quiet one.
- It needs something to look at. With only a name and a tagline you'll get the category's idea, which is the one everybody has.
- The checks run in Chromium. Look at yours in Safari and Firefox too.

## The site

`site/` builds the demo page from the same example files the skill ships: run `node site/build.mjs`, then open `site/dist/index.html`. No dependencies.

## License

MIT. The fonts in `site/fonts` and in the examples are under the SIL Open Font License, see [FONTS.md](FONTS.md).

Made by [Refs](https://refs.video?from=product-footer).
