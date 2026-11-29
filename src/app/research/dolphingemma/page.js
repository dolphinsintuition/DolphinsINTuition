import Link from 'next/link'

export const metadata = {
  title: 'DolphinGemma — what it is, the paper, and where the code lives',
  description:
    'A plain-English hub for DolphinGemma, Google DeepMind’s dolphin vocalisation model: what it is, what the published research says, what it is not, and how to follow the updates.',
}

const OFFICIAL = 'https://deepmind.google/models/gemma/dolphingemma/'

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'DolphinGemma — what it is, the paper, and where the code lives',
  description:
    'A plain-English hub for DolphinGemma, Google DeepMind’s dolphin vocalisation model.',
  author: { '@type': 'Organization', name: 'Dolphins Intuition' },
  publisher: {
    '@type': 'Organization',
    name: 'Dolphins Intuition',
    url: 'https://dolphinsintuition.com',
  },
  mainEntityOfPage: 'https://dolphinsintuition.com/research/dolphingemma/',
  dateModified: '2026-11-29',
}

export default function DolphinGemmaPage() {
  return (
    <main className="bg-ocean-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="legal max-w-3xl mx-auto px-6 py-24">
        <p className="text-teal-bio text-sm font-medium tracking-[0.2em] uppercase mb-4">
          Model hub
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight mb-6">
          DolphinGemma: what it is, the paper, and where the code lives
        </h1>
        <p className="text-white/50 leading-relaxed mb-10">
          DolphinGemma is a Google DeepMind model trained on dolphin vocalisations, developed
          with Georgia Tech and the Wild Dolphin Project. This page exists to keep one
          plain-English reference to it — what the published work claims, what it does not,
          and what has changed. Last reviewed 29 November 2026.
        </p>

        <Section title="What it is">
          <ul className="list">
            <li>
              A model for dolphin vocalisations, built by Google DeepMind with academic
              partners who hold long-term recordings — Georgia Tech and the Wild Dolphin
              Project.
            </li>
            <li>
              It works on the acoustic signal itself: whistles, clicks and burst pulses,
              rather than on human-language transcripts.
            </li>
            <li>
              It is research-stage. The official description and any released weights live on{' '}
              <a className="link" href={OFFICIAL} target="_blank" rel="noopener noreferrer">
                DeepMind’s DolphinGemma page
              </a>
              .
            </li>
          </ul>
        </Section>

        <Section title="What it is not">
          <p>
            It is not a translator, and nothing here should be read as one. A model can learn
            structure in animal vocalisations without recovering meaning, and the gap between
            “this sequence recurs in this context” and “this sequence means X” is the whole
            scientific problem. We do not claim to have crossed it, and we do not describe any
            output as a translation.
          </p>
        </Section>

        <Section title="The paper and the code">
          <ul className="list">
            <li>
              <strong className="text-white/80">The published work</strong> — the technical
              description sits alongside DeepMind’s announcement; the official page is the
              stable link and we do not mirror it here.
            </li>
            <li>
              <strong className="text-white/80">Our explainer</strong> —{' '}
              <Link className="link" href="/blog/dolphingemma-what-it-is-and-what-it-isnt/">
                DolphinGemma: what it is and what it isn’t
              </Link>{' '}
              covers the claims that are supported, the ones that are not, and why the
              distinction matters.
            </li>
            <li>
              <strong className="text-white/80">Our code</strong> — the analysis pipeline and
              site are public at{' '}
              <a className="link" href="https://github.com/dolphinsintuition" target="_blank" rel="noopener noreferrer">
                github.com/dolphinsintuition
              </a>
              , with datasets and models at{' '}
              <a className="link" href="https://huggingface.co/dolphinsintuition" target="_blank" rel="noopener noreferrer">
                huggingface.co/dolphinsintuition
              </a>
              .
            </li>
          </ul>
        </Section>

        <Section title="How we use it today">
          <p>
            We do not run DolphinGemma in production yet. The demo transcribes uploaded audio
            with Whisper large-v3 — a human-speech model — which is honest about its own
            limits: it was never trained on dolphins, so its output is not a reading of
            dolphin communication. It is a placeholder that shows the shape of the interaction
            while the cetacean-specific model remains out of reach.
          </p>
          <p>
            When DolphinGemma is usable outside the research partnership, the demo is the first
            thing that changes. Until then, any page that implies the site already “decodes”
            dolphins is wrong, including ours if we ever slip.
          </p>
        </Section>

        <Section title="What would count as progress">
          <ul className="list">
            <li>Released weights or an inference endpoint that independent teams can call.</li>
            <li>
              A published evaluation on held-out recordings — not just training loss — with
              the failure modes stated.
            </li>
            <li>
              A replication by a group that is not the original partnership. That is the test
              that separates a result from a demo.
            </li>
          </ul>
        </Section>

        <p className="text-white/35 text-sm leading-relaxed mt-12">
          See also the{' '}
          <Link className="link" href="/research/">
            research hub
          </Link>{' '}
          and the{' '}
          <Link className="link" href="/science/">
            science overview
          </Link>
          .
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
