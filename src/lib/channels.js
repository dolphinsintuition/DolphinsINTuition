// Channel guide copy and settings for /channels.
//
// `ready` is the single switch for a channel. Set it to true once the public
// channel shows at least three posts. That switches on the link from /channels,
// the channel button, the QR code and the PDF copy.

export const overview = {
  paragraphs: [
    'Another mind is waiting. What would you ask it?',
    'Dolphins have lived in the sea for millions of years. They have families, lifelong companions and signature whistles that work much like names. We share a planet with them, and we still cannot ask them a single question.',
    'Dolphins Intuition is learning to listen. We build tools to explore whether dolphin communication is more structured than we currently understand, and we gather what is known about dolphin life, from community and care to birth and death, in one place for everyone, not just marine biologists.',
    'Our name says it: Dolphins IN Tuition. They are the teachers. We are the class.',
    'Our audacious goal is to talk with dolphins. Our target is the XPRIZE Interspecies Communication. Our rule is do no harm. Our guides are Finn and Echo, two AI characters.',
    'Interaction, not translation. That is the honest frontier.',
    'Bring your question. Join the class.',
    'Listening at the edge of language.',
  ],
}

export const channels = [
  {
    key: 'youtube',
    name: 'YouTube',
    handle: '@dolphinsintuition',
    url: 'https://www.youtube.com/@DolphinsIntuition',
    ready: true,
    what: 'Short videos with Finn and Echo, two AI characters, explaining what dolphins do and what we are learning. There is no fixed schedule: new videos are posted when a piece is ready.',
    who: 'For young children with parents, teenagers, adults and researchers.',
    ask: 'Subscribe',
    screenshot: '/channels/youtube.png',
    screenshotWidth: 1100,
    screenshotHeight: 960,
    qr: '/channels/youtube-qr.png',
  },
  {
    key: 'bluesky',
    name: 'Bluesky',
    handle: '@dolphinsintuition.bsky.social',
    url: 'https://bsky.app/profile/dolphinsintuition.bsky.social',
    ready: true,
    what: 'Research notes, project updates and links to new work, posted when there is something new to share.',
    who: 'For dolphin lovers, scientists and AI people.',
    ask: 'Repost',
    screenshot: '/channels/bluesky.png',
    screenshotWidth: 640,
    screenshotHeight: 760,
    qr: '/channels/bluesky-qr.png',
  },
  {
    key: 'substack',
    name: 'Substack',
    handle: 'dolphinsintuition.substack.com',
    url: 'https://dolphinsintuition.substack.com/',
    ready: false,
    what: 'Longer articles about what we are learning, published when there is a new piece to share.',
    who: 'For dolphin lovers, scientists and AI people who want the longer read.',
    ask: 'Subscribe',
  },
  {
    key: 'facebook',
    name: 'Facebook',
    handle: 'DolphinINTuition',
    url: 'https://www.facebook.com/DolphinINTuition',
    ready: true,
    what: 'Project updates and links to new work, posted when there is something new to share.',
    who: 'For young children with parents, teenagers, adults and researchers.',
    ask: 'Subscribe',
    screenshot: '/channels/facebook.png',
    screenshotWidth: 1100,
    screenshotHeight: 960,
    qr: '/channels/facebook-qr.png',
    captureNote: 'Channel card for Facebook, 2 Jan 2027 (HKT).',
  },
  {
    key: 'instagram',
    name: 'Instagram',
    handle: '@dolphinintuition',
    url: 'https://www.instagram.com/dolphinintuition/',
    ready: true,
    what: 'Images and short videos with Finn and Echo, two AI characters, published when a new piece is ready.',
    who: 'For young children with parents, teenagers and adults.',
    ask: 'Repost',
    screenshot: '/channels/instagram.png',
    screenshotWidth: 1100,
    screenshotHeight: 960,
    qr: '/channels/instagram-qr.png',
    captureNote: 'Channel card for Instagram, 2 Jan 2027 (HKT).',
  },
  {
    key: 'x',
    name: 'X',
    handle: '@DolphinsIntuition',
    url: 'https://x.com/DolphinsIntuition',
    ready: true,
    what: 'Short updates and links to new work, posted when there is something new to share.',
    who: 'For dolphin lovers, scientists and AI people.',
    ask: 'Repost',
    screenshot: '/channels/x.png',
    screenshotWidth: 1100,
    screenshotHeight: 960,
    qr: '/channels/x-qr.png',
    captureNote: 'Channel card for X, 2 Jan 2027 (HKT).',
  },
  {
    key: 'linkedin',
    name: 'LinkedIn',
    handle: 'dolphins-intuition',
    url: 'https://www.linkedin.com/company/dolphins-intuition/',
    ready: true,
    what: 'Project updates and research notes, posted when there is something new to share.',
    who: 'For researchers, dolphin lovers and AI people.',
    ask: 'Comment',
    screenshot: '/channels/linkedin.png',
    screenshotWidth: 1100,
    screenshotHeight: 960,
    qr: '/channels/linkedin-qr.png',
    captureNote: 'Channel card for LinkedIn, 2 Jan 2027 (HKT).',
  },
  {
    key: 'tiktok',
    name: 'TikTok',
    handle: '@dolphinsintuition',
    url: 'https://www.tiktok.com/@dolphinsintuition',
    ready: true,
    what: 'Short vertical videos with Finn and Echo, two AI characters, published when a new piece is ready.',
    who: 'For young children with parents, teenagers and adults.',
    ask: 'Repost',
    screenshot: '/channels/tiktok.png',
    screenshotWidth: 1100,
    screenshotHeight: 960,
    qr: '/channels/tiktok-qr.png',
    captureNote: 'Channel card for TikTok, 2 Jan 2027 (HKT).',
  },
  {
    key: 'hackernews',
    name: 'Hacker News',
    handle: 'dolphinsintuition',
    url: 'https://news.ycombinator.com/user?id=dolphinsintuition',
    ready: false,
    what: 'Project updates and links to new work, posted when there is something new to share.',
    who: 'For AI people and scientists.',
    ask: 'Comment',
  },
  {
    key: 'github',
    name: 'GitHub',
    handle: 'dolphinsintuition',
    url: 'https://github.com/dolphinsintuition',
    ready: false,
    what: 'Code, data notes and the site repository, updated when there is something new to share.',
    who: 'For ML and bioacoustics researchers.',
    ask: 'Review',
  },
  {
    key: 'huggingface',
    name: 'Hugging Face',
    handle: 'dolphinsintuition',
    url: 'https://huggingface.co/dolphinsintuition',
    ready: false,
    what: 'Models and datasets from the project, published when they are ready to share.',
    who: 'For ML and bioacoustics researchers.',
    ask: 'Review',
  },
  {
    key: 'email',
    name: 'Email',
    handle: 'dolphinsintuition@gmail.com',
    url: 'mailto:dolphinsintuition@gmail.com',
    ready: false,
    what: 'No posts. Email is for direct messages only.',
    who: 'For everyone, not just marine biologists.',
    ask: 'Comment — bring your question.',
  },
]

export const readyChannels = channels.filter((channel) => channel.ready)

export function getChannel(key) {
  return channels.find((channel) => channel.key === key)
}

// Link tagging rule: tag links that point at dolphinsintuition.com with the
// lowercase source, medium, campaign and content values. The rule's source
// list predates Bluesky; `bluesky` is added here in the same lowercase form.
export function taggedChannelUrl(channel) {
  const url = new URL(channel.url)
  url.searchParams.set('utm_source', channel.key)
  url.searchParams.set('utm_medium', 'social')
  url.searchParams.set('utm_campaign', 'dolphinsintuition-evergreen')
  url.searchParams.set('utm_content', 'profile')
  return url.toString()
}
