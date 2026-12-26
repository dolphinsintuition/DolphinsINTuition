import Link from 'next/link'

export const metadata = {
  title: 'Dolphin signature whistles — what the evidence actually shows',
  description:
    'Signature whistles are individually distinctive, learned, and remembered for decades. Here is what that does and does not tell us about dolphin communication, with the studies that carry the claim.',
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Dolphin signature whistles — what the evidence actually shows',
  description:
    'What signature whistles prove about dolphin identity and memory, and what they do not prove about language.',
  author: { '@type': 'Organization', name: 'Dolphins Intuition' },
  publisher: {
    '@type': 'Organization',
    name: 'Dolphins Intuition',
    url: 'https://dolphinsintuition.com',
  },
  mainEntityOfPage: 'https://dolphinsintuition.com/research/signature-whistles/',
  dateModified: '2026-11-29',
}

export default function SignatureWhistlesPage() {
  return (
    <main className="bg-ocean-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="legal max-w-3xl mx-auto px-6 py-24">
        <p className="text-teal-bio text-sm font-medium tracking-[0.2em] uppercase mb-4">
          Explainer
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight mb-6">
          Dolphin signature whistles: what the evidence actually shows
        </h1>
        <p className="text-white/50 leading-relaxed mb-10">
          A signature whistle is the closest thing any non-human animal has to a name. That
          sentence is true and it is easy to over-read. This page separates the parts of it the
          evidence carries from the parts it does not. Last reviewed 29 November 2026.
        </p>

        <Section title="What a signature whistle is">
          <p>
            Each bottlenose dolphin develops a whistle that is individually distinctive — its
            own contour, stable across years and contexts. First described by Caldwell and
            Caldwell in the 1960s, signature whistles are learned rather than innate: a calf
            develops its own during its first year, and the result is not simply a copy of its
            mother’s.
          </p>
          <p>
            Dolphins use them to stay in contact and to address each other, and they copy the
            whistles of individuals they are closely associated with — a behaviour that is
            particularly pronounced among allied males.
          </p>
        </Section>

        <Section title="What the evidence supports">
          <ul className="list">
            <li>
              <strong className="text-white/80">Individual identity is encoded.</strong> A
              signature whistle reliably indicates which dolphin is calling.
            </li>
            <li>
              <strong className="text-white/80">They are learned, not hard-wired.</strong> The
              whistle is shaped during development, which is a different claim from “dolphins
              have names by instinct”.
            </li>
            <li>
              <strong className="text-white/80">Long-term memory.</strong> The Bruck (2013)
              study is the strongest single result: dolphins recognised the signature whistles
              of former companions after more than twenty years apart. Whatever else is true,
              the identity signal is durable.
            </li>
            <li>
              <strong className="text-white/80">Copying is social.</strong> Whistles are copied
              between individuals in ways that track their relationships, which is why the
              signal is interesting beyond mere identification.
            </li>
          </ul>
        </Section>

        <Section title="What it does not show">
          <p>
            A name is a label, not a sentence. Nothing in this evidence establishes grammar,
            displacement, or reference to anything other than the caller. “Dolphins use
            signature whistles to address one another” and “dolphins have language” are
            different claims, and only the first is supported.
          </p>
          <p>
            It also does not follow that the rest of the vocal repertoire is referential. Most
            dolphin sounds are not signature whistles, and their function is contested — which
            is why this project describes interaction and exchange, never translation.
          </p>
        </Section>

        <Section title="Why it matters for this project">
          <p>
            Signature whistles are the best-understood piece of the problem. They give a
            benchmark: if a model cannot recover individual identity from a recording, it is not
            going to recover anything harder. Any future analysis pipeline should be tested on
            this first, because the answer is known.
          </p>
        </Section>

        <p className="text-white/35 text-sm leading-relaxed mt-12">
          Related:{' '}
          <Link className="link" href="/research/">
            the research hub
          </Link>
          ,{' '}
          <Link className="link" href="/science/">
            the science overview
          </Link>
          , and{' '}
          <Link className="link" href="/research/dolphingemma/">
            DolphinGemma
          </Link>
          .
        </p>

        <p className="text-white/35 text-sm leading-relaxed">
          <Link className="link" href="/lab/signature-whistle-benchmark/">
            The signature-whistle identity benchmark — the design →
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
