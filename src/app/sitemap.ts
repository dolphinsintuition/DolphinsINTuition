import type { MetadataRoute } from 'next'
import { getAllBlogPosts } from '@/lib/blog'
import { readyChannels } from '@/lib/channels'

export const dynamic = 'force-static'

const BASE = 'https://dolphinsintuition.com'

// trailingSlash: true — every URL below must carry the trailing slash.
const pages: Array<{ path: string; priority: number; changeFrequency: 'weekly' | 'monthly' | 'yearly' }> = [
  { path: '/', priority: 1, changeFrequency: 'weekly' },
  { path: '/research/', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/science/', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/demo/', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/mission/', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/about/', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/about/editorial/', priority: 0.5, changeFrequency: 'yearly' },
  { path: '/about/brief/', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/blog/', priority: 0.7, changeFrequency: 'weekly' },
  { path: '/newsletter/', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/log/', priority: 0.5, changeFrequency: 'monthly' },
  { path: '/channels/', priority: 0.7, changeFrequency: 'weekly' },
  ...readyChannels.map((channel) => ({
    path: `/channels/${channel.key}/`,
    priority: 0.6,
    changeFrequency: 'weekly' as const,
  })),
  { path: '/lab/', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/lab/whistle-demo/', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/lab/whisper/', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/lab/dolphingemma-eval/', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/lab/reproducibility/', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/research/dolphingemma/', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/research/signature-whistles/', priority: 0.8, changeFrequency: 'yearly' },
  { path: '/lab/signature-whistle-benchmark/', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/lab/signature-whistle-benchmark/replication/', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/lab/signature-whistle-benchmark/unseen-recordings/', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/lab/signature-whistle-benchmark/baseline/', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/research/diana-reiss/', priority: 0.5, changeFrequency: 'yearly' },
  { path: '/lab/why-not-translation/', priority: 0.7, changeFrequency: 'yearly' },
  { path: '/lab/corrections/', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/contact/', priority: 0.4, changeFrequency: 'yearly' },
  { path: '/lab/state-of-dolphin-ai-2026/', priority: 0.8, changeFrequency: 'yearly' },
  { path: '/privacy/', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/cookies/', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/videos/', priority: 0.6, changeFrequency: 'monthly' },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  const staticPages = pages.map((page) => ({
    url: `${BASE}${page.path}`,
    lastModified: now,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }))

  const posts = getAllBlogPosts().map((post) => ({
    url: `${BASE}/blog/${post.slug}/`,
    lastModified: post.metadata.date ? new Date(post.metadata.date) : now,
    changeFrequency: 'yearly' as const,
    priority: 0.5,
  }))

  return [...staticPages, ...posts]
}
