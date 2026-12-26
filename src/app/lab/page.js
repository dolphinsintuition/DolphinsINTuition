import Link from 'next/link'

export const metadata = {
  title: 'The lab — evaluations and benchmarks',
  description:
    'We test AI on dolphin audio and publish what breaks. What we have run, what we are designing, what we have not touched, and what a usable dolphin-audio benchmark actually requires.',
  alternates: { canonical: 'https://dolphinsintuition.com/lab/' },
}

const evaluations = [
  {
    name: 'Whisper large-v3 on seven field recordings',
    status: 'Run — evaluated',
    detail:
      'Seven recordings from public scientific archives, fed to a human-speech model one by one. The outputs were coherent but wrong: punctuation over clicks, invented words, no distinction between whistles and burst pulses.',
    link: { href: '/lab/whisper/', label: 'Read the evaluation' },
    tone: 'live',
  },
  {
    name: 'DolphinGemma',
    status: 'Not evaluable yet',
    detail:
      'No public weights or inference endpoint that an independent team can call. Until there is, any claim about its accuracy — including ours — would be untestable. What we would measure is written down; the evaluation is not.',
    link: { href: '/research/dolphingemma/', label: 'What it is' },
    link2: { href: '/lab/dolphingemma-eval/', label: 'How we would evaluate it' },
    tone: 'waiting',
  },
  {
    name: 'Signature whistle identity',
    status: 'Benchmark designed — not run',
    detail:
      'The cleanest task in the space: given a whistle, identify the individual. The answer is known, so a model that cannot do this cannot do anything harder. Design first, numbers later.',
    link: { href: '/research/signature-whistles/', label: 'Why this task' },
    tone: 'design',
  },
]

const requirements = [
  ['Clips', '7 recordings — far too few to claim anything. This is the binding constraint.'],
  ['Labels', 'The hard part. Our classification attempt failed on the label scheme before it failed on the model.'],
  ['Agreement', 'Who labelled it, and how often two people disagreed. Unknown for most public dolphin corpora.'],
  ['Licence', 'Anything we publish has to be redistributable, or it is not a benchmark.'],
  ['Splits', 'Recordings, not clips, must be split — otherwise the same whistle appears in train and test.'],
]

export default function LabPage() {
  return (
    <main className="bg-ocean-black text-white">
      <div className="legal max-w-3xl mx-auto px-6 py-24">
        <p className="text-teal-bio text-sm font-medium tracking-[0.2em] uppercase mb-4">
          The lab
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight mb-6">
          We test AI on dolphin audio and publish what breaks.
        </h1>
        <p className="text-white/50 leading-relaxed mb-10">
          Not a translation project. An evaluation lab with a demo: one recording at a
          time, one model at a time, with the failures kept in the record. This page is the
          index of what has actually been run — and, deliberately, what has not.
        </p>

        <Section title="Evaluations">
          <div className="space-y-6">
            {evaluations.map((item) => (
              <article
                key={item.name}
                className="rounded-xl border border-white/10 bg-ocean-deep/60 p-5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                  <h3 className="font-display text-base font-semibold text-white">
                    {item.name}
                  </h3>
                  <span
                    className={`text-[11px] uppercase tracking-widest ${
                      item.tone === 'live'
                        ? 'text-teal-bio'
                        : item.tone === 'design'
                          ? 'text-white/40'
                          : 'text-white/25'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
                <p className="text-white/55 text-[15px] leading-relaxed mb-3">
                  {item.detail}
                </p>
                <span className="flex flex-wrap gap-x-4 gap-y-1">
                  <Link className="link text-sm" href={item.link.href}>
                    {item.link.label} →
                  </Link>
                  {item.link2 && (
                    <Link className="link text-sm" href={item.link2.href}>
                      {item.link2.label} →
                    </Link>
                  )}
                </span>
              </article>
            ))}
          </div>
        </Section>

        <Section title="What a usable benchmark needs">
          <p>
            Publishing a model's output is easy. Publishing a <em>benchmark</em> is not,
            and the difference is why most dolphin-audio claims are untestable.
          </p>
          <ul className="list">
            {requirements.map(([term, text]) => (
              <li key={term}>
                <strong className="text-white/80">{term}</strong> — {text}
              </li>
            ))}
          </ul>
          <p>
            We have one of these five. That is the honest state of the project, and saying
            so is more useful than another confident summary.
          </p>
        </Section>

        <Section title="How we work">
          <ul className="list">
            <li>
              <strong className="text-white/80">Failures are results.</strong> If a model
              performs badly, that is published with the same care as a success.
            </li>
            <li>
              <strong className="text-white/80">No translation claims.</strong> A model can
              learn structure without recovering meaning, and we do not describe output as
              a translation.{' '}
              <Link className="link" href="/lab/why-not-translation/">
                Why that word matters →
              </Link>
            </li>
            <li>
              <strong className="text-white/80">Every claim carries a number</strong> — or
              is labelled as a hypothesis rather than a finding.
            </li>
            <li>
              <strong className="text-white/80">Reproducible or it did not happen.</strong>{' '}
              Inputs, settings and failure modes go in the record.{' '}
              <Link className="link" href="/lab/reproducibility/">
                How to re-run
              </Link>
            </li>
          </ul>
        </Section>

        <Section title="Contribute a recording">
          <p>
            The bottleneck is data. If you hold dolphin recordings you can share — field
            notes, hydrophone archives, dive footage with usable audio — we would rather
            evaluate on your material than on the seven clips everyone reuses.
          </p>
          <p>
            <Link className="link" href="/contact/">
              Get in touch
            </Link>{' '}
            with what you have and the licence you can offer.
          </p>
        </Section>

        <p className="text-white/35 text-sm leading-relaxed mt-12">
          Start with the{' '}
          <Link className="link" href="/demo/">
            failure-mode explorer
          </Link>
          , or read the{' '}
          <Link className="link" href="/log/">
            research log
          </Link>
          .
        </p>
      </div>
    </main>
  )
}

function Section({ title, children }) {
  return (
    <section className="mb-12">
      <h2 className="font-display text-xl font-semibold text-white mb-4">{title}</h2>
      <div className="space-y-4 text-white/55 leading-relaxed text-[15px]">{children}</div>
    </section>
  )
}
