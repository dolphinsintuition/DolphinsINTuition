import Link from 'next/link'

export const metadata = {
  title: 'Reproducibility — how to re-run what we publish',
  description:
    'What is public, how to re-run the Whisper evaluation and the classification experiment, what is not pinned, and what a replication should record.',
  alternates: { canonical: 'https://dolphinsintuition.com/lab/reproducibility/' },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Reproducibility — how to re-run what we publish',
  description:
    'What is public, how to re-run the Whisper evaluation, and what is not pinned.',
  author: { '@type': 'Organization', name: 'Dolphins Intuition' },
  publisher: {
    '@type': 'Organization',
    name: 'Dolphins Intuition',
    url: 'https://dolphinsintuition.com',
  },
  mainEntityOfPage: 'https://dolphinsintuition.com/lab/reproducibility/',
  dateModified: '2026-12-27',
}

export default function ReproducibilityPage() {
  return (
    <main className="bg-ocean-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="legal max-w-3xl mx-auto px-6 py-24">
        <p className="text-teal-bio text-sm font-medium tracking-[0.2em] uppercase mb-4">
          Method
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight mb-6">
          Reproducibility: how to re-run what we publish
        </h1>
        <p className="text-white/50 leading-relaxed mb-10">
          Reproducible or it did not happen. This page says what is public, how to re-run
          the evaluations, and — just as important — what is not pinned and therefore
          cannot be reproduced exactly. Last reviewed 27 December 2026.
        </p>

        <Section title="What is public">
          <ul className="list">
            <li>
              <strong className="text-white/80">The site and its source</strong> —{' '}
              <a
                className="link"
                href="https://github.com/dolphinsintuition/DolphinsINTuition"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/dolphinsintuition/DolphinsINTuition
              </a>
              .
            </li>
            <li>
              <strong className="text-white/80">The production endpoint</strong> —{' '}
              <code>functions/api/transcribe.js</code>, a Cloudflare Pages Function. It takes
              a raw audio body with an <code>audio/*</code> content type, caps at 25 MB, and
              calls Hugging Face Inference for <code>openai/whisper-large-v3</code>.
            </li>
            <li>
              <strong className="text-white/80">The classification pipeline</strong> —{' '}
              <code>src/models/data/preprocessing.py</code> and{' '}
              <code>src/models/data/watkins_pipeline.py</code>.
            </li>
            <li>
              <strong className="text-white/80">The build gate</strong> —{' '}
              <code>scripts/verify-export.js</code>, which checks that the static export is
              complete before anything is deployed.
            </li>
          </ul>
        </Section>

        <Section title="Re-running the Whisper evaluation">
          <ul className="list">
            <li>
              <strong className="text-white/80">Inputs</strong> — the six recordings are
              listed with provenance on the{' '}
              <Link className="link" href="/lab/whisper/">
                evaluation page
              </Link>
              : Zenodo 4943486, 5138356 and 4967891, plus one SoundBible file.
            </li>
            <li>
              <strong className="text-white/80">The model</strong> — Whisper large-v3 via
              Hugging Face Inference, one pass per file, no prompt, no temperature setting.
            </li>
            <li>
              <strong className="text-white/80">Locally</strong> —{' '}
              <code>npm ci &amp;&amp; npm run build</code>, then serve the export with{' '}
              <code>wrangler pages dev out</code> and bind <code>HF_TOKEN</code>. Note that{' '}
              <code>npm run dev</code> serves the static site but not the Pages Function, so
              the demo endpoint is not available in plain Next dev.
            </li>
            <li>
              <strong className="text-white/80">Or just use the demo</strong> — the{' '}
              <Link className="link" href="/demo/">
                live page
              </Link>{' '}
              calls the same endpoint.
            </li>
          </ul>
        </Section>

        <Section title="What is not pinned">
          <ul className="list">
            <li>
              A hosted Whisper endpoint may change between runs. We do not record the model
              revision or provider version.
            </li>
            <li>
              No seed and no sampling parameters were set — the output is a single pass.
            </li>
            <li>
              The recordings are linked, not archived with hashes, so a source can change.
            </li>
          </ul>
          <p>
            A replication should therefore record the date, the provider, the model name and
            revision if shown, the clip list, and the exact outputs — and expects the same
            kind of failure, not an identical string.
          </p>
        </Section>

        <Section title="The classification experiment">
          <p>
            The call-type classification was withdrawn when the split turned out to be the
            thing being measured; the species classifier that replaced it beat its baseline
            within one dataset and failed across sites. Both are written up in{' '}
            <Link className="link" href="/blog/dolphin-call-classification-labels/">
              the classification post
            </Link>
            , with the data source (Watkins Marine Mammal Sound Database) and the split
            design.
          </p>
        </Section>

        <Section title="What is missing">
          <ul className="list">
            <li>No dataset of dolphin audio with labels is published yet.</li>
            <li>No automated test runs the transcribe Function against a fixture.</li>
            <li>
              The repo has no README yet — added 27 December, so the entry point is now the
              GitHub root.
            </li>
          </ul>
        </Section>

        <p className="text-white/35 text-sm leading-relaxed mt-12">
          <Link className="link" href="/lab/">
            The lab
          </Link>{' '}
          ·{' '}
          <Link className="link" href="/lab/corrections/">
            Corrections
          </Link>{' '}
          ·{' '}
          <Link className="link" href="/lab/whisper/">
            Whisper evaluation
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
