// What the site says about each footer. The footers themselves are in skills/product-footer/examples.
// `mark` finds the wordmark text, so the slot machine can put another name there.
const made = 'Made for this page with the skill.'
const ticks = Array.from({ length: 45 }, (_, i) => `<i style="left:${(i / 44) * 100}%;height:${i % 5 ? 4 : 9}px"></i>`).join('')
const mail = '<svg viewBox="0 0 18 13" width="18" height="13"><path d="M4.1 2h10.3a1.3 1.3 0 0 1 1.25 1.6l-1.35 6A1.8 1.8 0 0 1 12.55 11H2.3a1.3 1.3 0 0 1-1.25-1.6l1.35-6A1.8 1.8 0 0 1 4.1 2Z" fill="#ff601f"/><path d="m4 5 4.2 2.8L13.6 5" fill="none" stroke="#191814" stroke-width="1.1"/></svg>'

// The 5x7 letters of the Claude Wrapped cards, and the hills behind the GameLooks scene, for the pile at the bottom.
const dots = { W: ['10001', '10001', '10001', '10101', '10101', '10101', '01010'], R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'], A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'], P: ['11110', '10001', '10001', '11110', '10000', '10000', '10000'], E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'], D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'] }
const cards = [...'WRAPPED'].map((l) => `<i><svg viewBox="0 0 24 34" width="30" height="42">${dots[l].flatMap((row, y) => [...row].map((on, x) => `<path${on === '1' ? '' : ' opacity=".12"'} d="M${x * 5} ${y * 5}h4v4h-4z"/>`)).join('')}</svg></i>`).join('')
const hills = Array.from({ length: 26 }, (_, i) => {
  const x = i * 62 - 40, w = 74 + ((i * 37) % 50), top = 6 + ((i * 23) % 24), mid = x + w * (.35 + ((i * 7) % 4) / 12)
  return `<path fill="${['#2a3d33', '#33483d', '#3a5044'][i % 3]}" d="M${x} 56 ${mid} ${top} ${mid + 9} 56z"/><path fill="${['#405147', '#506753', '#4d5c49'][i % 3]}" d="M${mid + 9} 56 ${mid} ${top} ${x + w} 56z"/>`
}).join('')

export const examples = [
  {
    key: 'refs', dir: 'refs-timeline', name: 'Refs', url: 'https://refs.video',
    bg: '#070707', fg: '#efefef', face: 'Figtree',
    linkIs: 'a clip',
    what: 'A library of real videos, taken apart shot by shot.',
    found: 'Its users spend the day in an edit timeline, so the links sit on one.',
    moves: 'Move across it to scrub.',
    status: 'Live on <a href="https://refs.video">refs.video</a>. The skill came out of this one.',
    on: 'on an edit timeline', nope: 'doesn’t cut film', mark: '.lf-wm',
    columns: [['Product', 'Archive', 'Channels', 'Add to Claude', 'Pricing'], ['Company', 'About', 'Blog', 'Method'], ['Legal', 'Source policy', 'Terms', 'Privacy']],
    sheet: { label: 'See the examples', href: '#refs', closing: 'End of reel', art: `<span class="art-ticks">${ticks}</span>` },
  },
  {
    key: 'gamelooks', dir: 'gamelooks-frame', name: 'GameLooks', url: 'https://gamelooks.dev',
    bg: '#1a221a', fg: '#e9ddbd', face: "'Gax Pixel'", way: 'pixel',
    linkIs: 'a thing in the game', was: 'just a link.',
    what: 'A library of how games look, with the pictures taken apart.',
    found: 'Its home page puts corner marks around one part of a game and measures it. So do these.',
    moves: 'Point at anything and the marks close around it.',
    status: made,
    on: 'inside a video game', nope: 'has never met a wizard', mark: '.gax-mark', css: '.gax{border-top:0}',
    columns: [['Product', 'Worlds', 'Characters', 'Effects', 'Game UI'], ['Make', 'Fix a look', 'Make a game', 'Words to use'], ['Legal', 'Pricing', 'Privacy']],
    sheet: { label: 'Find six mistakes', href: '#check', closing: 'left 0%, top 0%, wide 100%, high 100%', art: `<svg class="art-hills" viewBox="0 0 1560 56" preserveAspectRatio="xMidYMax slice">${hills}<circle cx="1130" cy="22" r="14" fill="#e9ddbd"/></svg>` },
  },
  {
    key: 'matchcut', dir: 'matchcut-headlines', name: 'Matchcut', url: 'https://matchcut.refs.video',
    bg: '#0c0c0d', fg: '#f2f3f4', face: "'Roboto Flex'",
    linkIs: 'the word in focus', was: 'still just a link.', way: 'cut',
    what: 'A skill that cuts a sentence together from real web pages, one word each.',
    found: 'Its contact sheet is blurred headlines with one sharp word held in the same spot. So is this.',
    moves: 'Point at a word and the pages cut behind it, on the beat.',
    status: made,
    on: 'on a stack of headlines', nope: 'hasn’t made the headlines', mark: '.mark',
    columns: [['Product', 'Install', 'Demo', 'Try'], ['Developers', 'Code', 'Sources', 'License'], ['Company', 'Refs', 'Terms', 'Privacy']],
    sheet: { label: 'Star it on GitHub', href: 'https://github.com/0xpratzyy/product-footer', closing: 'Every word, a different page', art: '<span class="art-cut"><i>A quiet night for the brightest </i><b>star</b><i> anyone has named after a dog</i></span>' },
  },
  {
    key: 'botgate', dir: 'botgate-blocklist', name: 'botgate', url: 'https://github.com/0xpratzyy/botgate',
    bg: '#edf0f0', fg: '#14181a', face: 'Archivo',
    linkIs: 'a name left standing', was: 'a link is a link.',
    what: 'A skill that blocks the crawlers that only take your pages.',
    found: 'It blocks 70 bots by name, and that list was sitting in a file in the repo.',
    moves: 'Point at a name to see who runs it.',
    status: made,
    on: 'on a list of banned bots', nope: 'has no quarrel with GPTBot', mark: '.bg-name',
    columns: [['Product', 'What it blocks', 'Robots.txt', 'Sources'], ['Integrations', 'Cloudflare', 'Middleware', 'Nginx'], ['Legal', 'License', 'GitHub']],
    sheet: { label: 'Pull the lever', href: '#swap', closing: '70 on the list. Anyone else can come in.', art: '<span class="art-names"><s>SemrushBot</s><s>serpstatbot</s><s>Webzio</s><s>YiBot</s><s>Zoominfobot</s><s>AhrefsBot</s><s>Bytespider</s><s>CCBot</s><s>Diffbot</s><s>GPTBot</s><s>KimiBot</s><s>PanguBot</s></span>' },
  },
  {
    key: 'wrapped', dir: 'claude-wrapped-story', name: 'Claude Wrapped', url: 'https://claudewrapped.xyz',
    bg: '#191817', fg: '#f5f1ea', face: 'Newsreader', way: 'list',
    linkIs: 'a card in the story', was: 'yes, a link again.',
    what: 'Your year with Claude, as a tap-through story. Fan-made, not from Anthropic.',
    found: 'Its stories are tall cards with letters made of squares. Seven links, and “wrapped” has seven letters.',
    moves: 'Point at a card and its letter turns into a picture.',
    status: made,
    on: 'on a year-in-review story', nope: 'didn’t spend the year with Claude', mark: '.wrx-mark',
    columns: [['Product', 'Make yours', 'Demo story', 'claude.ai demo'], ['About', 'How it counts', 'Privacy'], ['Project', 'GitHub', 'Report a bug', 'MIT license']],
    sheet: { label: 'Read the skill', href: 'https://github.com/0xpratzyy/product-footer/blob/main/skills/product-footer/SKILL.md', closing: 'Year wrapped.', art: `<span class="art-cards">${cards}</span>` },
  },
  {
    key: 'orangepost', dir: 'orangepost-warmup', name: 'Orangepost', url: 'https://orangepost.xyz',
    bg: '#191814', fg: '#faf8f1', face: 'Geist',
    linkIs: 'a day of sending', was: 'one last plain link.', way: 'post',
    what: 'Email from your own Cloudflare account.',
    found: 'A new domain may send 300 emails on day one and 1.25 times more each healthy day. That default setting is the staircase.',
    moves: 'Point at a day to send its mail.',
    status: made,
    on: 'on an email warmup plan', nope: 'isn’t warming up a domain', mark: '.wu-brand span, .wu-brand',
    columns: [['Product', 'Quick start', 'API demo', 'Dashboard', 'Automations'], ['Resources', 'Pricing', 'Documentation'], ['Community', 'ChatGPT', 'GitHub']],
    sheet: { label: 'Install the skill', href: '#install', closing: '10,000 a day by day 17', art: `<span class="art-mail">${mail.repeat(90)}</span>` },
  },
]
