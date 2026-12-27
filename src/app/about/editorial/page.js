import Link from 'next/link'

export const metadata = {
  title: 'Editorial policy — how this site is written and corrected',
  description:
    'Who writes Dolphins Intuition, how claims are labelled, how corrections work, how sources and licences are handled, and how AI is used.',
  alternates: { canonical: 'https://dolphinsintuition.com/about/editorial/' },
}

const sections = [
  {
    title: 'Who writes this',
    body: 'Dolphins Intuition is written and published by its founder, Chris Ransford. Research assistance comes from AI agents. Chris is accountable for every claim on this site.',
  },
  {
    title: 'What we count as a claim',
    body: 'Every claim carries a number, or is labelled a hypothesis rather than a finding. We keep observation and interpretation separate. Where the evidence does not support a statement, we do not make it — including about our own work.',
  },
  {
    title: 'Corrections',
    body: 'Every change to a published claim is recorded in the corrections log, with the date and the reason. We do not silently edit. If a result is withdrawn, it stays in the record as withdrawn.',
  },
  {
    title: 'Sources and licences',
    body: 'We cite public datasets, papers and records with links and licences. We only use audio we can redistribute; a recording whose licence does not allow it is removed from the site and from the counts.',
  },
  {
    title: 'AI use',
    body: 'AI agents are used for research, drafting and checking. They are not credited as authors; the human founder is responsible for what is published.',
  },
  {
    title: 'Review',
    body: 'Pages carry the date they were last reviewed. Corrections can be sent through the contact page at any time.',
  },
]

export default function EditorialPolicyPage() {
  return (
    <main className="bg-ocean-black text-white">
      <div className="legal max-w-3xl mx-auto px-6 py-24">
        <p className="text-teal-bio text-sm font-medium tracking-[0.2em] uppercase mb-4">
          Editorial policy
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight mb-6">
          How this site is written, checked and corrected
        </h1>
        <p className="text-white/50 leading-relaxed mb-10">
          Last reviewed 28 December 2026.
        </p>

        <div className="space-y-8">
          {sections.map((s) => (
            <section key={s.title} className="border-t border-white/10 pt-6">
              <h2 className="font-display text-xl font-semibold text-white mb-3">{s.title}</h2>
              <p className="text-white/55 leading-relaxed text-[15px]">{s.body}</p>
            </section>
          ))}
        </div>

        <p className="text-white/35 text-sm leading-relaxed mt-12">
          <Link className="link" href="/about/">
            About
          </Link>{' '}
          ·{' '}
          <Link className="link" href="/lab/corrections/">
            Corrections
          </Link>{' '}
          ·{' '}
          <Link className="link" href="/contact/">
            Contact
          </Link>
        </p>
      </div>
    </main>
  )
}
