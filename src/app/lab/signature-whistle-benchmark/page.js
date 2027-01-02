import Link from 'next/link'

export const metadata = {
  title: 'A signature whistle identity benchmark — the design',
  description:
    'Give a model a dolphin whistle and ask which signature-whistle type it is. OpenWhistle (2026) supplies a public, labelled dataset. The protocol, the splits, the metrics and the traps.',
  alternates: { canonical: 'https://dolphinsintuition.com/lab/signature-whistle-benchmark/' },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'A signature whistle identity benchmark — the design',
  description:
    'The task, the splits, the metrics and the traps of a dolphin signature-whistle identity benchmark.',
  author: { '@type': 'Organization', name: 'Dolphins Intuition' },
  publisher: {
    '@type': 'Organization',
    name: 'Dolphins Intuition',
    url: 'https://dolphinsintuition.com',
  },
  mainEntityOfPage: 'https://dolphinsintuition.com/lab/signature-whistle-benchmark/',
  dateModified: '2026-12-28',
}

export default function SignatureWhistleBenchmarkPage() {
  return (
    <main className="bg-ocean-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="legal max-w-3xl mx-auto px-6 py-24">
        <p className="text-teal-bio text-sm font-medium tracking-[0.2em] uppercase mb-4">
          Benchmark design
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight mb-6">
          A signature whistle identity benchmark — the design
        </h1>
        <p className="text-white/50 leading-relaxed mb-10">
          Give a model a dolphin whistle and ask which signature-whistle type it is.
          OpenWhistle (2026) supplies a public, labelled dataset. Design note — no result
          is claimed on this page. Last reviewed 28 December 2026.
        </p>

        <Section title="The task">
          <p>
            Input: one whistle clip. Output: the identity of the dolphin that produced it.
          </p>
          <ul className="list">
            <li>
              <strong className="text-white/80">Closed set</strong> — choose among N known
              individuals.
            </li>
            <li>
              <strong className="text-white/80">Open set</strong> — the correct answer may
              be “none of the above”.
            </li>
          </ul>
          <p>
            Signature whistles are individually distinctive, learned within the first year,
            retained for decades, and copied between associates.{' '}
            <Link className="link" href="/research/signature-whistles/">
              The evidence for that
            </Link>{' '}
            is the reason this task is well posed.
          </p>
        </Section>

        <Section title="Why this one first">
          <ul className="list">
            <li>
              <strong className="text-white/80">The class is a named signature-whistle type.</strong>{' '}
              It is a reproducible class label, but not an independently observed producer
              identity — report it as whistle-type classification.
            </li>
            <li>
              <strong className="text-white/80">It is a gate.</strong> A model that cannot
              recover individual identity from a whistle will not recover anything harder.
            </li>
            <li>
              <strong className="text-white/80">It has a use.</strong> Passive acoustic
              monitoring wants to know who is present.
            </li>
          </ul>
        </Section>

        <Section title="The data it needs">
          <ul className="list">
            <li>Several whistles per individual, drawn from more than one recording.</li>
            <li>
              Some individuals recorded at different times (and ideally places) so that
              time and site are not confounded with identity.
            </li>
            <li>Licence to redistribute the audio — otherwise there is no benchmark.</li>
          </ul>
          <p>
            <strong className="text-white/80">Update — 28 December 2026:</strong> a public,
            labelled candidate dataset now exists:{' '}
            <a
              className="link"
              href="https://huggingface.co/datasets/dolphinteam/OpenWhistle-Classification-Finetuning"
            >
              OpenWhistle Classification
            </a>{' '}
            (Mustun, Semenzin et al., 2026; 8,354 clips unbalanced / 3,000 balanced; 44.1
            kHz WAV; CC-BY-4.0; a recording-session field). Its signature-whistle classes
            are named after individuals, but a class is a signature-whistle type — not an
            independently verified record of which dolphin produced that clip. Use the
            official recording-session splits, do not mix the balanced and unbalanced
            configs, and report it as whistle-type classification. If you hold other
            recordings you can still{' '}
            <Link className="link" href="/contact/">
              get in touch
            </Link>
            .
          </p>

          <p>
            <strong className="text-white/80">Configuration note (verified 28 December 2026
            on the dataset card):</strong> the balanced config has five named
            signature-whistle classes (Luna, Nana, Neo, Nikita, Yosefa) plus NSW_1 — 6
            classes, 2,100 / 450 / 450 clips. The unbalanced config has seven (adds Dana and
            Shy) plus NSW_1–3 — 10 classes, 5,848 / 1,253 / 1,253 = 8,354 clips. The
            abstract’s “five individuals” is the balanced config; the two counts are not a
            contradiction.
          </p>
        </Section>

        <Section title="The splits — where such a benchmark is usually lost">
          <ul className="list">
            <li>
              <strong className="text-white/80">Split by recording, not by clip.</strong>{' '}
              Two clips from the same recording must never sit on both sides.
            </li>
            <li>
              <strong className="text-white/80">Hold out animals for the open-set test</strong>{' '}
              so the model has to say “unknown” to something it has never heard.
            </li>
            <li>
              Report the counts: recordings, individuals, whistles in train and test.
            </li>
          </ul>
        </Section>

        <Section title="Baselines and metrics">
          <ul className="list">
            <li>
              <strong className="text-white/80">Baselines:</strong> random (1/N), a human
              coder, and Whisper large-v3 as a null — it returns text, not an identity.
            </li>
            <li>
              <strong className="text-white/80">Closed set:</strong> top-1 accuracy,
              balanced across individuals, plus per-individual recall.
            </li>
            <li>
              <strong className="text-white/80">Open set:</strong> false-accept rate at a
              fixed false-reject rate — not a single accuracy.
            </li>
            <li>Calibration reported alongside. Bootstrap confidence intervals. n for every number.</li>
          </ul>
        </Section>

        <Section title="Failure modes worth reporting">
          <ul className="list">
            <li>
              <strong className="text-white/80">Copying.</strong> Allied dolphins copy each
              other’s whistles — errors between familiar individuals are expected and
              interesting.
            </li>
            <li>
              <strong className="text-white/80">Recording shortcuts.</strong> A model that
              only learns hydrophone or session artefacts should score at chance on
              held-out sites.
            </li>
            <li>
              <strong className="text-white/80">Clip length and quality</strong> — reported,
              not hidden.
            </li>
          </ul>
        </Section>

        <Section title="What would count as a result">
          <p>
            Beats the baselines on held-out recordings and individuals with a margin larger
            than the interval, and is replicated by a group that was not involved. A
            negative result gets published too.
          </p>
        </Section>

        <Section title="Status">
          <p>
            <strong className="text-white/80">Data available; no result claimed.</strong>{' '}
            The public OpenWhistle Classification dataset is available under CC-BY-4.0
            (see above). This page remains a design note; no benchmark result is claimed
            here. The recording-session split and an identity hold-out still need to be
            fixed before a result can be reported.
          </p>
          <p>
            Read our{' '}
            <Link className="link" href="/lab/signature-whistle-benchmark/replication/">
              OpenWhistle replication note
            </Link>
            : a balanced-only positive result that did not replicate on the other two
            official tasks.
          </p>
          <p>
            Read the{' '}
            <Link
              className="link"
              href="/lab/signature-whistle-benchmark/unseen-recordings/"
            >
              unseen-recordings note
            </Link>
            : no external signature-whistle corpus passed the eligibility gate, so the
            frozen probe was not run beyond OpenWhistle.
          </p>
          <p>
            <strong className="text-white/80">First baseline numbers (28 December 2026):</strong>{' '}
            <Link className="link" href="/lab/signature-whistle-benchmark/baseline/">
              majority and logistic-regression baselines, and a leave-one-individual-out
              open-set arm
            </Link>
            . The open-set arm fails; the closed-set model beats the majority class on
            balanced accuracy. Labels are whistle types, not verified producer identities.
          </p>
        </Section>

        <p className="text-white/35 text-sm leading-relaxed mt-12">
          <Link className="link" href="/lab/">
            The lab
          </Link>{' '}
          ·{' '}
          <Link className="link" href="/research/signature-whistles/">
            Signature whistles explained
          </Link>{' '}
          ·{' '}
          <Link className="link" href="/lab/whisper/">
            Whisper on dolphin audio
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
