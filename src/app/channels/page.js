import Image from 'next/image'
import Link from 'next/link'
import { overview, readyChannels, taggedChannelUrl } from '@/lib/channels'

export const metadata = {
  title: 'Channels',
  description: overview.paragraphs[2],
}

export default function ChannelsOverview() {
  return (
    <main className="min-h-screen bg-ocean-black text-white">
      <section className="max-w-4xl mx-auto px-6 pt-20 pb-14">
        <p className="text-teal-bio text-sm tracking-widest uppercase mb-5">Channels</p>
        <h1 className="font-display text-4xl md:text-6xl font-bold leading-tight mb-8">
          {overview.paragraphs[0]}
        </h1>
        <div className="space-y-5 text-white/70 text-lg leading-relaxed">
          {overview.paragraphs.slice(1, -1).map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <p className="mt-10 font-display text-2xl md:text-3xl text-teal-bio">
          {overview.paragraphs[overview.paragraphs.length - 1]}
        </p>
      </section>

      <section aria-label="Dolphins Intuition channels" className="max-w-6xl mx-auto px-6 pb-24">
        <div className="grid gap-8 md:grid-cols-2">
          {readyChannels.map((channel) => (
            <article
              key={channel.key}
              className="glow-border rounded-2xl overflow-hidden bg-ocean-black flex flex-col"
            >
              <Link
                href={`/channels/${channel.key}/`}
                className="relative block aspect-[5/4] bg-ocean-deep overflow-hidden"
                aria-label={`Open the ${channel.name} channel page`}
              >
                <Image
                  src={channel.screenshot}
                  alt={`Public ${channel.name} channel for Dolphins Intuition`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-top"
                />
              </Link>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-display text-2xl font-semibold text-white">{channel.name}</h2>
                  <span className="text-white/40 text-sm">{channel.handle}</span>
                </div>
                <div className="mt-auto pt-6 flex flex-wrap items-center gap-4">
                  <a
                    href={taggedChannelUrl(channel)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-full border border-teal-bio/50 px-5 py-2.5 text-sm font-medium text-teal-bio hover:border-teal-bio hover:text-teal-glow transition-colors"
                  >
                    {channel.ask} on {channel.name}
                  </a>
                  <Link
                    href={`/channels/${channel.key}/`}
                    className="text-sm text-white/60 hover:text-teal-bio transition-colors"
                  >
                    Channel page
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
