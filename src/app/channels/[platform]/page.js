import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { channels, getChannel, overview, taggedChannelUrl } from '@/lib/channels'

export const dynamicParams = false

export function generateStaticParams() {
  return channels.map((channel) => ({ platform: channel.key }))
}

export async function generateMetadata({ params }) {
  const { platform } = await params
  const channel = getChannel(platform)
  if (!channel) return {}

  return {
    title: `${channel.name} | Channels`,
    description: overview.paragraphs[2],
    ...(channel.ready ? {} : { robots: { index: false, follow: false } }),
  }
}

function CopySection({ title, children }) {
  return (
    <section className="mb-7">
      <h2 className="font-display text-xl font-semibold text-white mb-2">{title}</h2>
      <p className="text-white/65 leading-relaxed">{children}</p>
    </section>
  )
}

export default async function ChannelPage({ params }) {
  const { platform } = await params
  const channel = getChannel(platform)
  if (!channel) notFound()

  return (
    <main className="min-h-screen bg-ocean-black text-white">
      <div className="max-w-5xl mx-auto px-6 py-16">
        <Link href="/channels/" className="text-sm text-white/50 hover:text-teal-bio transition-colors">
          ← Channels
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <h1 className="font-display text-4xl md:text-5xl font-bold">{channel.name}</h1>
          {!channel.ready && (
            <span className="rounded-full border border-white/20 px-4 py-1.5 text-sm text-white/70">
              Starting soon
            </span>
          )}
        </div>
        <p className="mt-2 text-white/40">{channel.handle}</p>

        {channel.ready ? (
          <div className="mt-10 grid gap-12 md:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="glow-border rounded-2xl overflow-hidden bg-ocean-deep">
                <Image
                  src={channel.screenshot}
                  alt={`Public ${channel.name} channel for Dolphins Intuition`}
                  width={channel.screenshotWidth}
                  height={channel.screenshotHeight}
                  className="w-full h-auto"
                  priority
                />
              </div>
              <p className="mt-3 text-xs text-white/30">
                {channel.captureNote || `Screenshot of the public ${channel.name} channel, 2 Jan 2027 (HKT).`}
              </p>
            </div>

            <div>
              <CopySection title="What we post there and how often">{channel.what}</CopySection>
              <CopySection title="Who it is for">{channel.who}</CopySection>
              <CopySection title="Our ask">{channel.ask}</CopySection>

              <a
                href={taggedChannelUrl(channel)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full bg-teal-bio px-6 py-3 text-sm font-semibold text-ocean-black hover:bg-teal-glow transition-colors"
              >
                {channel.ask} on {channel.name}
              </a>

              <div className="mt-10 flex items-start gap-4 border-t border-white/10 pt-6">
                <Image
                  src={channel.qr}
                  alt={`QR code for dolphinsintuition.com/channels/${channel.key}`}
                  width={148}
                  height={148}
                  className="rounded-lg bg-white"
                />
                <div className="pt-1">
                  <p className="text-white/60 text-sm">Scan to open this page.</p>
                  <p className="mt-1 text-white/30 text-xs break-all">
                    dolphinsintuition.com/channels/{channel.key}/
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-10 max-w-2xl">
            <CopySection title="What we post there and how often">{channel.what}</CopySection>
            <CopySection title="Who it is for">{channel.who}</CopySection>
            <CopySection title="Our ask">{channel.ask}</CopySection>
          </div>
        )}
      </div>
    </main>
  )
}
