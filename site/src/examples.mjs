// What the site says about each footer. The footers themselves are in skills/product-footer/examples.
// `plain` holds link labels word for word: they are what moves into the real footer. `mid` is their colour on the way.
export const examples = [
  {
    key: 'spotify', dir: 'spotify-lyrics', name: 'Spotify', url: 'https://www.spotify.com', bg: '#1c9148', mid: '#ffffff',
    is: 'Spotify is about music.', so: 'So the links are song lyrics.',
    plain: [['Web Player', 'Premium plans', 'Import your music'], ['For the Record', 'For Artists', 'Support'], ['Legal', 'Privacy Policy']],
  },
  {
    key: 'refs', dir: 'refs-timeline', name: 'Refs', url: 'https://refs.video', bg: '#070707', mid: '#efefef', css: '.lf-in{border-top:0}',
    is: 'Refs is about video.', so: 'So the links are clips in a video.',
    plain: [['Archive', 'Channels', 'Add to Claude', 'Pricing'], ['About', 'Blog', 'Method'], ['Source policy', 'Terms', 'Privacy']],
  },
  {
    key: 'duolingo', dir: 'duolingo-path', name: 'Duolingo', url: 'https://www.duolingo.com', bg: '#ffffff', mid: '#3c3c3c',
    is: 'Duolingo is about lessons.', so: 'So the links are lessons.',
    plain: [['Courses', 'Podcast', 'Blog', 'Store'], ['Research', 'Careers', 'Duolingo FAQs'], ['Terms', 'Privacy']],
  },
  {
    key: 'gamelooks', dir: 'gamelooks-frame', name: 'GameLooks', url: 'https://gamelooks.dev', bg: '#1a221a', mid: '#e9ddbd', css: '.gax{border-top:0}',
    is: 'GameLooks is about games.', so: 'So the links are things in a game.',
    plain: [['Worlds', 'Characters', 'Effects', 'Game UI'], ['Fix a look', 'Make a game', 'Words to use'], ['Pricing', 'Terms', 'Privacy']],
  },
  {
    key: 'claude', dir: 'claude-reply', name: 'Claude', url: 'https://claude.com', bg: '#f7f4ed', mid: '#1f1e1b',
    is: 'Claude answers questions.', so: 'So the links are in the answer.',
    plain: [['Claude Code', 'Skills', 'Artifacts'], ['Pricing', 'Status', 'Changelog'], ['Support center', 'Privacy policy']],
  },
  {
    key: 't3code', dir: 't3code-threads', name: 'T3 Code', url: 'https://t3.codes', bg: '#0e0f10', mid: '#f1f2f3', css: '.tcd{border-top:0}',
    is: 'T3 Code gives jobs to AI.', so: 'So every link is a job.',
    plain: [['Download', 'Docs', 'iOS app', 'Android app'], ['GitHub', 'Discord'], ['Terms', 'Privacy', 'Security']],
  },
]
