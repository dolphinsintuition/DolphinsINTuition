import Link from 'next/link'

export const metadata = {
  title: 'Videos',
  description:
    'Short videos on dolphin communication, echolocation and how we test AI on dolphin audio — in Cantonese, Mandarin and English.',
  alternates: { canonical: 'https://dolphinsintuition.com/videos/' },
}

const videos = [
  { id: 'XLfc0WO4lwc', title: 'Echo — Why Every Dolphin Has a Name', lang: 'Cantonese' },
  { id: 'UxFbbo0e14g', title: 'Echo — How Smart Are Dolphins, Really?', lang: 'Cantonese' },
  { id: 'aBhsVnKqPG0', title: 'Echo — The Language of Whistles', lang: 'Cantonese' },
  { id: '-G9k_ldJESU', title: 'Meet Echo | DolphinsIntuition', lang: 'Cantonese' },
  { id: 'opmuwJZmVz8', title: 'Finn — Seeing With Sound (Echolocation Explained)', lang: 'Cantonese' },
  { id: 'ApWVzB6-VgM', title: 'Finn — How Dolphins Sleep (Unihemispheric Sleep)', lang: 'Cantonese' },
  { id: 'G1u_ptPh1gA', title: 'Meet Finn | DolphinsIntuition', lang: 'Cantonese' },
  { id: '-IynLIfwyZI', title: 'Echo — Why Every Dolphin Has a Name', lang: 'Mandarin' },
  { id: 'qn0V-9wfbb0', title: 'Echo — How Smart Are Dolphins, Really?', lang: 'Mandarin' },
  { id: '5pvV0S2gtXM', title: 'Echo — The Language of Whistles', lang: 'Mandarin' },
  { id: 'abItuLxq0zE', title: 'Meet Echo | DolphinsIntuition', lang: 'Mandarin' },
  { id: '9oH5JVuLhUk', title: 'Finn — Seeing With Sound (Echolocation Explained)', lang: 'Mandarin' },
  { id: 'BeX2uJrYR0s', title: 'Finn — How Dolphins Sleep (Unihemispheric Sleep)', lang: 'Mandarin' },
  { id: 'mbz0g-2ajFA', title: 'Meet Finn | DolphinsIntuition', lang: 'Mandarin' },
  { id: 'kNYBUCu1FKA', title: 'Echo — Why Every Dolphin Has a Name', lang: 'English' },
]

const groups = ['Cantonese', 'Mandarin', 'English']

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Dolphins Intuition — videos',
  itemListElement: videos.map((v, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'VideoObject',
      name: v.title,
      url: `https://www.youtube.com/watch?v=${v.id}`,
      thumbnailUrl: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`,
      uploadDate: '2026-10-26',
      inLanguage: v.lang === 'Cantonese' ? 'yue' : v.lang === 'Mandarin' ? 'zh' : 'en',
    },
  })),
}

export default function VideosPage() {
  return (
    <main className="bg-ocean-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="max-w-5xl mx-auto px-6 py-24">
        <p className="text-teal-bio text-sm font-medium tracking-[0.2em] uppercase mb-4">
          Videos
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight mb-6">
          Dolphins Intuition, on video
        </h1>
        <p className="text-white/50 leading-relaxed mb-10">
          Short videos on dolphin communication, echolocation and how we test AI on dolphin
          audio — in Cantonese, Mandarin and English. The 15 most recent from the{' '}
          <a
            className="link"
            href="https://www.youtube.com/@DolphinsIntuition"
            target="_blank"
            rel="noopener noreferrer"
          >
            YouTube channel
          </a>
          . For the evidence behind the claims, start at{' '}
          <Link className="link" href="/lab/">
            the lab
          </Link>
          .
        </p>

        {groups.map((group) => (
          <section key={group} className="mb-12">
            <h2 className="font-display text-xl font-semibold text-white mb-4">{group}</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {videos
                .filter((v) => v.lang === group)
                .map((v) => (
                  <a
                    key={v.id}
                    href={`https://www.youtube.com/watch?v=${v.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block rounded-xl overflow-hidden border border-white/10 bg-white/5 hover:border-teal-bio transition-colors"
                  >
                    <img
                      src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`}
                      alt=""
                      loading="lazy"
                      className="w-full aspect-video object-cover"
                    />
                    <span className="block p-4 text-white/80 text-sm leading-snug">{v.title}</span>
                  </a>
                ))}
            </div>
          </section>
        ))}

        <p className="text-white/35 text-sm leading-relaxed mt-12">
          <Link className="link" href="/lab/">
            The lab
          </Link>{' '}
          ·{' '}
          <Link className="link" href="/research/">
            Research
          </Link>{' '}
          ·{' '}
          <Link className="link" href="/demo/">
            Try the demo
          </Link>
        </p>
      </article>
    </main>
  )
}
