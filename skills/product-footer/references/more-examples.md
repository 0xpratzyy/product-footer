# More, in short

Each came from a different place in its product. Read them for where the idea was found; the shapes are used up.

## botgate: found in a file in the repo

An agent skill that blocks AI crawlers which only take your pages, and lets in the ones that send you visitors.

- **Passed over:** a gate or a wall (a pun on the name, not something its users handle) and terminal output (any developer tool).
- **The idea:** its own block list. All 70 names from `robots.txt` in alphabetical order, each crossed off, with the eight links filed among them. The links are the only names not crossed off.
- **What moves:** one highlight, looking one name up at a time. A note says who runs that bot and which related one still gets in, which is the thing botgate does that other lists don't.
- **True:** 70 is a count of the file. The notes are from the product's own docs.
- **Phone:** 22 of the names and all eight links, in 42px rows.

Open `examples/botgate-blocklist/index.html`.

## Orangepost: found in a default setting

Self-hosted email sending on your own Cloudflare account.

- **Passed over:** stamps and postmarks (any mail product), the automation canvas (another node graph), an unsubscribe page (every email service has one).
- **The idea:** its domain warmup. A new domain may send 300 emails on its first day and 1.25 times more each healthy day. Each link is one day and stands on that day's cap, so the row climbs in steps. The mail is small envelopes in the product's own mark, solid when sent and outlined when still due.
- **What moves:** today's envelopes send one by one. Pointing at a day sends that day's.
- **True:** 300, 375, 469, 586 and so on come from the rule in the code.
- **Phone:** on its side. Days run down and the cap steps out to the right.

Open `examples/orangepost-warmup/index.html`.

## Six products everyone knows

Concepts, not made by those companies. They show how little it takes when the product is familiar: one idea, one behaviour, about nine links.

- **Spotify, from the lyrics view.** The links are the lines of the song, huge, and they light up one after another. Point at one and the song jumps there. Passed over: a track list (needs made-up run times) and a sound wave (any audio company). Open `examples/spotify-lyrics/index.html`.
- **Duolingo, from the lesson path.** Each link is a round raised button on the winding path, and it squashes when you press it. Passed over: a "start" bubble, because it makes one link look picked. Open `examples/duolingo-path/index.html`.
- **ElevenLabs, from a voice.** The links are words being said. Each word has its own wave above it and turns red letter by letter as it is spoken. A bare sound wave could be any audio company; here the words themselves are read out. Open `examples/elevenlabs-voices/index.html`.
- **Stripe, from a receipt.** The links are lines on till paper that folds across the page, and the total is $0.00 because links are free. Passed over: made-up prices and a barcode. Open `examples/stripe-receipt/index.html`.
- **Claude, from a chat.** The links are words in the reply. Touch one and the bubble above types the question it answers. Passed over: suggestion chips under a message box (any chatbot). Open `examples/claude-reply/index.html`.
- **T3 Code, from its sidebar.** Each link is a thread with its state. Point at one and it goes to work, then it is done. Passed over: a code diff (any code tool). Open `examples/t3code-threads/index.html`.

## GameLooks: found on its own home page

A library of how games look, with the pictures taken apart.

- **Passed over:** a before-and-after slider (the links would only sit on top of it), a game's layers pulled apart (room for about five of the eighteen links), and an inventory grid (any games site).
- **The idea:** the home page puts lime corner marks around one part of a game picture and gives its left, top, width and height. The footer is one game screen drawn for it, and the links are the things in it: Characters is the wizard, Pricing is the shop, Game UI is the hearts and the map.
- **What moves:** the marks. Point at a thing and they close around it, and everything outside goes back to line drawing.
- **Restraint:** the small print stays plain text under the picture. Not every link has to be in the scene.
- **Phone:** the scene is laid out again as a tall one, not shrunk.

Open `examples/gamelooks-frame/index.html`.

## Matchcut: found in the output

A skill that cuts a sentence together from real web pages, one word each.

- **Passed over:** a grid of tiles (true to the product, but the words get small and it falls into a list on phones), and one giant frame that cuts between links (striking, but the links sit beside it).
- **The idea:** its contact sheet is a stack of blurred headlines, each with one sharp word held in the same spot. Each row is a headline that happens to contain a link's label, and the label is the sharp word.
- **What moves:** point at a word and the page behind it cuts, on the beat, while the word stays put.
- **True to life, not true:** the headlines are written for the footer, so the footer doesn't call them real.

Open `examples/matchcut-headlines/index.html`.

## Claude Wrapped: found in its own template

A fan-made skill that turns your year with Claude into a tap-through story.

- **Passed over:** a year heatmap (any activity tracker), and a receipt of the year (a pun, and it needs invented numbers).
- **The idea:** the stories are tall cards with letters made of squares. "Wrapped" has seven letters, so seven links are seven cards and the row spells the word.
- **What moves:** the squares of a letter rearrange into a picture of where the link goes.
- **Fixed by looking:** the first card used to rest in the accent colour. It looked picked, and the word read RAPPED.

Open `examples/claude-wrapped-story/index.html`.

## A studio of small, playful apps: found in the site's own sentence

The site says its apps are less like software and more like things you'd keep on your desk.

- **Passed over:** a home screen or dock (any app studio), and a second row of the icons already at the top of the page.
- **The idea:** at the top the apps are icons on a shelf. At the bottom they are the objects they are modelled on, standing on a desk line.
- **What moves:** touch one and it does what its app does: a receipt prints, a matchbox slides open.
- **Restraint:** nothing moves until it is touched. On phones each does it once as it scrolls into view.

## A cut-and-paste collage app: found in the site's own artwork

People cut things out of photos and arrange them on a cutting mat.

- **Passed over:** another framed mat covered in stickers, which the page already shows several times.
- **The idea:** the page is a sheet of paper. It ends in a cut edge, and the mat it was lying on shows underneath. The links are cutouts already on the site, chosen for what they say: a locked diary is Privacy, a keycap reading "Fine" is Terms.
- **What moves:** you do it. Pick a cutout up and move it. It leaves a dark print where it lay, and the print fades, because cutting mats heal.
- **Small thing that mattered:** grid lines ran through the sentence until it was set in a blank panel snapped to the grid, which real mats have printed on them. When the real object has an answer to a layout problem, use it.
