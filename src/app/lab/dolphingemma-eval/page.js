import Link from 'next/link'

export const metadata = {
  title: 'How you would evaluate DolphinGemma',
  description:
    'DolphinGemma cannot be evaluated by an independent team today. This is what we would measure if it could be: the tasks, the splits, the label audit, the metrics, and what would count as a result.',
  alternates: { canonical: 'https://dolphinsintuition.com/lab/dolphingemma-eval/' },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'How you would evaluate DolphinGemma',
  description:
    'The evaluation design for a dolphin vocalisation model: tasks, splits, label audit, metrics, baselines.',
  author: { '@type': 'Organization', name: 'Dolphins Intuition' },
  publisher: {
    '@type': 'Organization',
    name: 'Dolphins Intuition',
    url: 'https://dolphinsintuition.com',
  },
  mainEntityOfPage: 'https://dolphinsintuition.com/lab/dolphingemma-eval/',
  dateModified: '2026-12-25',
}

const tasks = [
  {
    name: 'Individual identity',
    detail: 'Given a signature whistle, identify the individual.',
    why: 'Answer known. The cleanest test in the space.',
  },
  {
    name: 'Call-type classification',
    detail: 'Given a call, assign the call type.',
    why: 'Conditional on the labels — see our classification attempt.',
  },
  {
    name: 'Context prediction',
    detail: 'Does the call predict the next behaviour or event better than chance?',
    why: 'Harder, but testable with field records.',
  },
  {
    name: 'Translation',
    detail: 'What the call means.',
    why: 'Not a task. There is no ground truth to score against.',
  },
]

export default function DolphinGemmaEvalPage() {
  return (
    <main className="bg-ocean-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="legal max-w-3xl mx-auto px-6 py-24">
        <p className="text-teal-bio text-sm font-medium tracking-[0.2em] uppercase mb-4">
          Evaluation design
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight mb-6">
          How you would evaluate DolphinGemma
        </h1>
        <p className="text-white/50 leading-relaxed mb-10">
          DolphinGemma is not evaluable by an independent team today: there are no public
          weights and no endpoint anyone can call. This is what we would measure if there
          were — stated in advance, so the claim can be checked when it is possible.
          Last reviewed 25 December 2026.
        </p>

        <Section title="The tasks worth measuring">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="text-white/40 uppercase text-[11px] tracking-widest">
                  <th className="py-3 pr-4 font-medium">Task</th>
                  <th className="py-3 pr-4 font-medium">Question</th>
                  <th className="py-3 font-medium">Note</th>
                </tr>
              </thead>
              <tbody className="text-white/55 align-top">
                {tasks.map((t) => (
                  <tr key={t.name} className="border-t border-white/10">
                    <td className="py-4 pr-4 text-white/80 whitespace-nowrap">{t.name}</td>
                    <td className="py-4 pr-4 leading-relaxed">{t.detail}</td>
                    <td className="py-4 leading-relaxed">{t.why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Start with identity. The answer is independently knowable, so a model that cannot
            do it cannot do anything harder.{' '}
            <Link className="link" href="/research/signature-whistles/">
              Why that task
            </Link>
            .
          </p>
        </Section>

        <Section title="How the data has to be split">
          <ul className="list">
            <li>
              <strong className="text-white/80">By recording, not by clip.</strong> Two clips
              from the same recording, or the same animal, must not sit on both sides of the
              split.
            </li>
            <li>
              <strong className="text-white/80">Held-out animals and sites.</strong> Test
              generalisation to animals the model has never heard, not only new clips from
              familiar ones.
            </li>
            <li>
              <strong className="text-white/80">Report the sizes</strong> — how many
              recordings, individuals and clips in train and test.
            </li>
          </ul>
        </Section>

        <Section title="What makes the labels trustworthy">
          <ul className="list">
            <li>
              <strong className="text-white/80">Agreement.</strong> Report how often two
              independent coders agreed. If humans cannot agree on a label, do not score a
              model on it.
            </li>
            <li>
              <strong className="text-white/80">Blinded coders.</strong> The people labelling
              the recordings do not see the model’s output.
            </li>
            <li>
              <strong className="text-white/80">A label scheme fixed in advance</strong>, with
              its disagreements published. Our own{' '}
              <Link className="link" href="/blog/dolphin-call-classification-labels/">
                classification attempt
              </Link>{' '}
              failed on the label scheme before it failed on the model.
            </li>
          </ul>
        </Section>

        <Section title="Metrics">
          <ul className="list">
            <li>
              Balanced accuracy and per-class recall — not one accuracy on an unbalanced set.
              Calibration reported alongside.
            </li>
            <li>
              Bootstrap confidence intervals, and n stated for every number.
            </li>
            <li>
              Baselines, not just scores: majority class, a human coder, and Whisper
              large-v3.
            </li>
          </ul>
        </Section>

        <Section title="What would count as a result">
          <ul className="list">
            <li>Beats those baselines on held-out recordings, with a margin larger than the interval.</li>
            <li>Replicated by a group that was not part of the original team.</li>
            <li>Works on animals or sites the model was not built on.</li>
          </ul>
          <p>
            If it fails those, that is published too — a negative result is still a result.
          </p>
        </Section>

        <p className="text-white/35 text-sm leading-relaxed mt-12">
          <Link className="link" href="/lab/">
            The lab
          </Link>{' '}
          ·{' '}
          <Link className="link" href="/research/dolphingemma/">
            What DolphinGemma is
          </Link>{' '}
          ·{' '}
          <Link className="link" href="/lab/why-not-translation/">
            Why not translation
          </Link>
        </p>
      </article>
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
