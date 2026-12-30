// What the site says about each footer. The footers themselves are in skills/product-footer/examples.
// `plain` holds link labels word for word: they are what moves into the real footer. `mid` is their colour on the way.
export const examples = [
  {
    key: 'elevenlabs', dir: 'elevenlabs-voices', name: 'ElevenLabs', url: 'https://elevenlabs.io', bg: '#ffffff', mid: '#131313',
    is: 'ElevenLabs makes voices.', so: 'So the links are words being said.',
    plain: [['Text to Speech', 'Voice Cloning', 'ElevenAgents', 'Studio'], ['Docs', 'Pricing', 'Careers'], ['Safety', 'Terms', 'Privacy']],
  },
  {
    key: 'refs', dir: 'refs-timeline', name: 'Refs', url: 'https://refs.video', bg: '#070707', mid: '#efefef', css: '.lf-in{border-top:0}',
    is: 'Refs is about video.', so: 'So the links are clips in a video.',
    plain: [['Archive', 'Channels', 'Add to Claude', 'Pricing'], ['About', 'Blog', 'Method'], ['Source policy', 'Terms', 'Privacy']],
  },
  {
    key: 'stripe', dir: 'stripe-receipt', name: 'Stripe', url: 'https://stripe.com', bg: '#22297c', mid: '#7a85e6',
    is: 'Stripe is about payments.', so: 'So the links are lines on a receipt.',
    plain: [['Payments', 'Billing', 'Connect'], ['Pricing', 'Documentation', 'Customer stories', 'Get support', 'Newsroom'], ['Careers', 'Privacy and terms']],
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
