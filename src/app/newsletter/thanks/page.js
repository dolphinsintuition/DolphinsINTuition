import Link from 'next/link'

export const metadata = {
  title: 'Thanks for subscribing',
  description: 'Thanks for signing up to the Dolphins Intuition newsletter.',
  robots: { index: false, follow: true },
}

export default function NewsletterThanks() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-24 text-center min-h-[70vh] flex flex-col items-center justify-center">
      <p className="text-teal-bio text-sm font-medium tracking-[0.2em] uppercase mb-6">
        Cetacean Intelligence Weekly
      </p>
      <h1 className="font-display text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
        You&apos;re on the <span className="gradient-text glow-teal">list</span>
      </h1>
      <p className="text-white/50 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
        Thanks for signing up to the Dolphins Intuition newsletter.
      </p>
      <Link
        href="/"
        className="px-6 py-2.5 border border-teal-bio/50 rounded-full text-teal-bio font-display text-sm tracking-wide hover:bg-teal-bio/10 transition-colors"
      >
        Back to the home page →
      </Link>
    </section>
  )
}
