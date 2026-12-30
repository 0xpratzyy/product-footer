# product-footer

**Make your footer look like your product.**

A free skill for Claude Code, Cursor and Codex. It looks at what you make and builds your footer from it.

**[See the examples on OnlyFooters](https://onlyfooters.vercel.app)**

![A pair of block-built high-tops turns around. Then shoes on a pegboard are pressed, and each one opens the footer of a website](docs/demo.gif)

## Get it

```sh
npx skills add 0xpratzyy/product-footer
```

Then tell your AI:

```text
Make a footer for my site.
```

You can also show it a footer you like:

```text
I like this footer [screenshot]. Do the same kind of thing for us.
```

## Examples

| Product | It's about | So the links are |
|---|---|---|
| [Spotify](skills/product-footer/examples/spotify-lyrics/index.html) | music | song lyrics |
| [Refs](skills/product-footer/examples/refs-timeline/index.html) | video | clips in a video |
| [Duolingo](skills/product-footer/examples/duolingo-path/index.html) | lessons | lessons |
| [GameLooks](skills/product-footer/examples/gamelooks-frame/index.html) | games | things in a game |
| [Claude](skills/product-footer/examples/claude-reply/index.html) | answers | words in the answer |
| [T3 Code](skills/product-footer/examples/t3code-threads/index.html) | giving jobs to AI | jobs |

Refs and GameLooks are ours. The Refs one is live on [refs.video](https://refs.video). We made the Spotify, Duolingo, Claude and T3 Code ones to show the idea. Those companies didn't make them or ask for them.

The files are in [skills/product-footer/examples](skills/product-footer/examples). There are a few more in there too. Open any `index.html` in your browser.

## How it works

1. It opens your product and looks at what people do in it.
2. It thinks of three ideas and drops the ones that could belong to anyone.
3. It uses your real links. It doesn't make up pages.
4. It builds the footer in your own fonts and colours.
5. It makes a phone version with every link still there.
6. It opens the footer in a real browser, checks it, and fixes what's wrong.

## Check any footer

The skill comes with a small script. It works on any site:

```sh
node skills/product-footer/scripts/check-footer.mjs https://your-site.com
```

It finds cut-off words, dead links, links missing on phones, text that's too pale, and more. It needs Node and Playwright. To see it find things, run it on [a footer we broke on purpose](tests/broken-footer.html).

## Good to know

- Some sites should have a plain footer, like a hospital's. The skill will tell you.
- It needs to see your product. With only a name, the ideas will be weak.
- It checks in Chrome. Look at yours in Safari and Firefox too.
- We tested it on three products, with and without the skill. A separate AI judge, who didn't know which was which, picked the skill's footer two times out of three. That's a small test.

## The website

`node site/build.mjs` builds it into `site/dist`.

The shoes are made of code too. `site/voxels/models.py` says where every block goes, `render.py` makes the pictures in Blender, and `pack.py` gets them ready for the page. The blue room behind the first pair was made with Nano Banana.

## License

MIT. The fonts are under the SIL Open Font License, see [FONTS.md](FONTS.md).

Made by [Refs](https://refs.video?from=product-footer).
