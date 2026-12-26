import Link from 'next/link'

export const metadata = {
  title: 'The state of dolphin AI — 2026',
  description:
    'An annual note on what AI does and does not do with dolphin audio in 2026: the tasks that work, the tasks that do not, the measurement problem, and a checklist for reading any claim.',
  alternates: { canonical: 'https://dolphinsintuition.com/lab/state-of-dolphin-ai-2026/' },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'The state of dolphin AI — 2026',
  description:
    'What AI does and does not do with dolphin audio in 2026, and how to read a claim about it.',
  author: { '@type': 'Organization', name: 'Dolphins Intuition' },
  publisher: {
    '@type': 'Organization',
    name: 'Dolphins Intuition',
    url: 'https://dolphinsintuition.com',
  },
  mainEntityOfPage: 'https://dolphinsintuition.com/lab/state-of-dolphin-ai-2026/',
  dateModified: '2026-12-27',
}

const checklist = [
  'What are the labels — and how often did two coders agree?',
  'Was the split by recording, and by animal, not by clip?',
  'Was it tested on a site or animals the model never saw?',
  'What are the baselines — majority class, a human coder, Whisper?',
  'What is n, and is the confidence interval given?',
  'Can I get the model weights and the data, and re-run it?',
]

export default function StateOfDolphinAI2026Page() {
  return (
    <main className="bg-ocean-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="legal max-w-3xl mx-auto px-6 py-24">
        <p className="text-teal-bio text-sm font-medium tracking-[0.2em] uppercase mb-4">
          Annual note · 2026
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight mb-6">
          The state of dolphin AI: what works, what doesn’t, and what’s missing
        </h1>
        <p className="text-white/50 leading-relaxed mb-10">
          A yearly note on where AI with dolphin audio actually stands. Everything here is
          sourced from our own evaluations or from the public literature; where the
          evidence is thin, it says so. As of 26 December 2026.
        </p>

        <Section title="The short version">
          <ul className="list">
            <li>
              <strong className="text-white/80">No result this year shows a model translating dolphin communication.</strong>{' '}
              The claims that suggest otherwise are not evidence.
            </li>
            <li>
              What does work is narrower: detecting calls, classifying call type or species
              on a given dataset, and recognising individual identity from signature
              whistles.
            </li>
            <li>
              Those results are supervised classification on known labels — and the label is
              usually the weakest part.
            </li>
            <li>
              The field lacks the thing that makes a result checkable: a public, labelled,
              redistributable benchmark.
            </li>
          </ul>
        </Section>

        <Section title="What is established">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="text-white/40 uppercase text-[11px] tracking-widest">
                  <th className="py-3 pr-4 font-medium">Task</th>
                  <th className="py-3 pr-4 font-medium">What the evidence shows</th>
                  <th className="py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="text-white/55 align-top">
                <tr className="border-t border-white/10">
                  <td className="py-4 pr-4 text-white/80">Signature whistle identity</td>
                  <td className="py-4 pr-4 leading-relaxed">
                    Individually distinctive, learned, remembered for decades.
                  </td>
                  <td className="py-4">Established in the literature</td>
                </tr>
                <tr className="border-t border-white/10">
                  <td className="py-4 pr-4 text-white/80">Species from audio</td>
                  <td className="py-4 pr-4 leading-relaxed">
                    Our model: 41.1% vs 16.0% majority baseline, all 15 folds — within one
                    dataset. It failed on a different ocean.
                  </td>
                  <td className="py-4">Within-dataset only</td>
                </tr>
                <tr className="border-t border-white/10">
                  <td className="py-4 pr-4 text-white/80">Call-type classification</td>
                  <td className="py-4 pr-4 leading-relaxed">
                    Our first attempt scored 50.75% against a 50.75% majority baseline. The
                    labels were the problem.
                  </td>
                  <td className="py-4">Not established</td>
                </tr>
                <tr className="border-t border-white/10">
                  <td className="py-4 pr-4 text-white/80">Translation</td>
                  <td className="py-4 pr-4 leading-relaxed">
                    What a call means.
                  </td>
                  <td className="py-4">No evidence for any vocalisation</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-white/40">
            Read the <Link className="link" href="/lab/whisper/">Whisper evaluation</Link>, the{' '}
            <Link className="link" href="/blog/dolphin-call-classification-labels/">
              classification write-up
            </Link>{' '}
            and the{' '}
            <Link className="link" href="/lab/signature-whistle-benchmark/">
              identity benchmark design
            </Link>
            .
          </p>
        </Section>

        <Section title="The models on the board">
          <ul className="list">
            <li>
              <strong className="text-white/80">Whisper large-v3</strong> — a human-speech
              model. It produces plausible English from dolphin audio because the acoustics
              overlap, not because it knows anything about dolphins. We use it as a
              baseline, not as a tool.
            </li>
            <li>
              <strong className="text-white/80">DolphinGemma</strong> (Google DeepMind, with
              Georgia Tech and the Wild Dolphin Project) — the model the field is waiting
              for. As of writing there are no public weights and no endpoint an independent
              team can call, so it cannot be evaluated outside the original partnership.{' '}
              <Link className="link" href="/lab/dolphingemma-eval/">
                How we would evaluate it
              </Link>{' '}
              is written down in advance.
            </li>
            <li>
              <strong className="text-white/80">Species classifiers</strong> — ours and
              others. They work within a dataset and have not been shown to generalise.
            </li>
          </ul>
        </Section>

        <Section title="The measurement problem">
          <ul className="list">
            <li>
              <strong className="text-white/80">Labels.</strong> Most call-type tags are
              metadata, not per-clip annotations. A model can score by learning the prior.
            </li>
            <li>
              <strong className="text-white/80">Splits.</strong> Clip-level splits leak. In
              our own run a bad recording-group proxy gave 87 groups for 5,403 clips and a
              majority baseline that swung from 32% to 87%.
            </li>
            <li>
              <strong className="text-white/80">Licence.</strong> Audio that cannot be
              redistributed cannot be part of a benchmark — we removed a clip for exactly
              this reason.
            </li>
            <li>
              <strong className="text-white/80">Reporting.</strong> A single accuracy
              without a baseline, an n, or an interval does not mean anything.
            </li>
          </ul>
        </Section>

        <Section title="A checklist for reading any dolphin-AI claim">
          <ul className="list">
            {checklist.map((question) => (
              <li key={question}>{question}</li>
            ))}
          </ul>
          <p>
            If an article, a press release or a demo cannot answer these, it is not a
            result. We hold our own work to the same list.
          </p>
        </Section>

        <Section title="What we did this year">
          <ul className="list">
            <li>
              Built and ran the <Link className="link" href="/lab/whisper/">Whisper evaluation</Link>{' '}
              — six recordings, six failures, a failure taxonomy, published.
            </li>
            <li>
              Attempted call-type classification, published the failures, replaced the split
              with group cross-validation, and got a within-dataset species result that
              failed cross-site.
            </li>
            <li>
              Wrote the <Link className="link" href="/lab/signature-whistle-benchmark/">identity benchmark design</Link>{' '}
              the field needs and the <Link className="link" href="/lab/dolphingemma-eval/">
                DolphinGemma evaluation plan
              </Link>
              .
            </li>
            <li>
              Published our <Link className="link" href="/lab/corrections/">corrections</Link>{' '}
              — including ones that cost us a result.
            </li>
          </ul>
        </Section>

        <Section title="What would change the picture in 2027">
          <ul className="list">
            <li>A public, labelled, redistributable dolphin-audio benchmark.</li>
            <li>DolphinGemma weights or an endpoint an independent team can evaluate.</li>
            <li>One replicated cross-site result.</li>
          </ul>
        </Section>

        <p className="text-white/35 text-sm leading-relaxed mt-12">
          <Link className="link" href="/lab/">
            The lab
          </Link>{' '}
          ·{' '}
          <Link className="link" href="/lab/why-not-translation/">
            Why not translation
          </Link>{' '}
          ·{' '}
          <Link className="link" href="/lab/reproducibility/">
            Reproducibility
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
