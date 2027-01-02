import Link from 'next/link'

export const metadata = {
  title: 'The lab — evaluations and benchmarks',
  description:
    'We test AI on dolphin audio and publish what breaks. What we have run, what we are designing, what we have not touched, and what a usable dolphin-audio benchmark actually requires.',
  alternates: { canonical: 'https://dolphinsintuition.com/lab/' },
}

const whistleDemo = {
  name: 'What kind of whistle is this?',
  status: 'Demo — six test clips',
  detail:
    'Pick one of six real OpenWhistle test clips, play it, and see the frozen mean-pool probe’s predicted signature-whistle type and confidence. Answers were worked out in advance; strong, weak and wrong cases are all shown. No upload box in this version.',
  link: { href: '/lab/whistle-demo/', label: 'Try the demo' },
  tone: 'live',
}

const evaluations = [
  {
    name: 'Whisper large-v3 on six field recordings',
    status: 'Run — evaluated',
    detail:
      'Six recordings from public scientific archives, fed to a human-speech model one by one. The outputs were coherent but wrong: punctuation over clicks, invented words, no distinction between whistles and burst pulses.',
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
    name: 'Signature-whistle benchmark',
    status: 'Run — baselines and replication note',
    detail:
      'A public benchmark design and baselines on the OpenWhistle dataset. The figure of record is 85.11% accuracy / 0.8485 macro F1 for the frozen wav2vec2 probe with mean pooling (768-d, C=0.003, seed 42), on the official balanced six-class session-disjoint split (2,100 train / 450 validation / 450 test clips; test n = 450), measured 2 January 2027 HKT. An earlier measurement on the same split used the mean plus standard deviation (mean+std) pooling setting (1,536-d, C=0.001): 85.56% accuracy / 85.52% macro F1. It is not the figure of record, and no claim is made that it is better. A paired test on the same 450 test clips finds the difference from mean pooling not distinguishable from zero (accuracy +0.67 pp, paired-bootstrap 95% CI −1.33 to +2.67; exact McNemar p = 0.664), and the mean+std change did not replicate on the unbalanced or detection tasks; mean pooling is the default elsewhere. Labels are signature-whistle types, not independently verified individuals; one dataset, one site.',
    link: { href: '/lab/signature-whistle-benchmark/', label: 'Benchmark design' },
    link2: { href: '/lab/signature-whistle-benchmark/baseline/', label: 'Baselines' },
    link3: { href: '/lab/signature-whistle-benchmark/replication/', label: 'Replication note' },
    tone: 'live',
  },
]

const requirements = [
  ['Clips', 'Whisper evaluation: six recordings. The signature-whistle benchmark uses the public OpenWhistle dataset (8,354 unbalanced / 3,000 balanced clips, CC-BY-4.0).'],
  ['Labels', 'The hard part for the call-type work, where our classification attempt failed on the label scheme before it failed on the model. OpenWhistle supplies named signature-whistle types: a reproducible class label, not an independent record of the producer.'],
  ['Agreement', 'Who labelled it, and how often two people disagreed. Unknown for most public dolphin corpora.'],
  ['Licence', 'Anything we publish has to be redistributable, or it is not a benchmark.'],
  ['Splits', 'Recordings, not clips, must be split — the OpenWhistle official split is by recording session. An individual hold-out for the open-set test still has to be fixed.'],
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

        <Section title="Demo">
          <article className="rounded-xl border border-white/10 bg-ocean-deep/60 p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
              <h3 className="font-display text-base font-semibold text-white">
                {whistleDemo.name}
              </h3>
              <span className="text-[11px] uppercase tracking-widest text-teal-bio">
                {whistleDemo.status}
              </span>
            </div>
            <p className="text-white/55 text-[15px] leading-relaxed mb-3">
              {whistleDemo.detail}
            </p>
            <Link className="link text-sm" href={whistleDemo.link.href}>
              {whistleDemo.link.label} →
            </Link>
          </article>
        </Section>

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
                  {item.link3 && (
                    <Link className="link text-sm" href={item.link3.href}>
                      {item.link3.label} →
                    </Link>
                  )}
                </span>
              </article>
            ))}
          </div>
        </Section>

        <p className="text-white/40 text-sm leading-relaxed mb-8">
          2 January 2027 HKT: the figures on this page were brought into line with the{' '}
          <Link className="link" href="/lab/signature-whistle-benchmark/">
            numbers of record
          </Link>
          .
        </p>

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
            We now have a public candidate dataset that addresses clips, labels, licence
            and splits: OpenWhistle, CC-BY-4.0, with a recording-session field. Agreement
            is still unknown for most public corpora, and an individual hold-out for the
            open-set test still has to be fixed. That is the honest state of the project,
            and saying so is more useful than another confident summary.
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
            evaluate on your material than on the six recordings everyone reuses.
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
