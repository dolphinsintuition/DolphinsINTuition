// DIC-14235: classify outbound clicks to Dolphins Intuition's own channels.
//
// Only links to the project's own profiles (or its own YouTube videos / GitHub
// repositories / Hugging Face organisation) count. A link to, say, another
// project's GitHub repository or an unrelated YouTube video is not a
// channel_click. Keep this list in step with the channels in channelLinks.test.mjs.

export const CHANNELS = ['youtube', 'substack', 'x', 'linkedin', 'tiktok', 'facebook', 'github', 'huggingface', 'bluesky']

const YOUTUBE_VIDEOS = new Set([
  'XLfc0WO4lwc', 'UxFbbo0e14g', 'aBhsVnKqPG0', '-G9k_ldJESU', 'opmuwJZmVz8',
  'ApWVzB6-VgM', 'G1u_ptPh1gA', '-IynLIfwyZI', 'qn0V-9wfbb0', '5pvV0S2gtXM',
  'abItuLxq0zE', '9oH5JVuLhUk', 'BeX2uJrYR0s', 'mbz0g-2ajFA', 'kNYBUCu1FKA',
])

const cleanPath = (path) => path.replace(/\/+$/, '').toLowerCase()
const withoutTrailingSlash = (path) => path.replace(/\/+$/, '')

function matches(host, path, needle) {
  const p = cleanPath(path)
  return p === needle || p.startsWith(needle + '/')
}

/** Return the GA4 channel value for an owned-channel URL, or null. */
export function channelForHref(href, base = 'https://dolphinsintuition.com') {
  let url
  try {
    url = new URL(href, base)
  } catch {
    return null
  }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') return null
  const host = url.hostname.toLowerCase().replace(/^www\./, '')
  const path = url.pathname

  if (host === 'youtu.be') {
    const id = withoutTrailingSlash(path).slice(1)
    return YOUTUBE_VIDEOS.has(id) ? 'youtube' : null
  }
  if (host === 'youtube.com' || host === 'm.youtube.com') {
    if (matches(host, path, '/@dolphinsintuition')) return 'youtube'
    if (withoutTrailingSlash(path) === '/watch' && YOUTUBE_VIDEOS.has(url.searchParams.get('v') || '')) return 'youtube'
    return null
  }
  if (host === 'dolphinsintuition.substack.com') return 'substack'
  if (host === 'substack.com' && matches(host, path, '/@dolphinsintuition')) return 'substack'
  if (host === 'x.com' || host === 'twitter.com') return matches(host, path, '/dolphinsintuition') ? 'x' : null
  if (host === 'linkedin.com') return matches(host, path, '/company/dolphins-intuition') ? 'linkedin' : null
  if (host === 'tiktok.com') return matches(host, path, '/@dolphinsintuition') ? 'tiktok' : null
  if (host === 'facebook.com' || host === 'm.facebook.com') {
    if (matches(host, path, '/dolphinsintuition')) return 'facebook'
    if (cleanPath(path) === '/profile.php' && url.searchParams.get('id') === '886658975007170') return 'facebook'
    return null
  }
  if (host === 'github.com') return matches(host, path, '/dolphinsintuition') ? 'github' : null
  if (host === 'bsky.app') return matches(host, path, '/profile/dolphinsintuition.bsky.social') ? 'bluesky' : null
  if (host === 'huggingface.co') {
    if (matches(host, path, '/dolphinsintuition')) return 'huggingface'
    if (path.toLowerCase().startsWith('/datasets/dolphinteam/')) return 'huggingface'
    return null
  }
  return null
}
