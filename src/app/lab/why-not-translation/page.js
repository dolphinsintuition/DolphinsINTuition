import Link from 'next/link'

export const metadata = {
  title: 'Why we don’t call it translation',
  description:
    'Translation is a claim about meaning. Detection and classification are claims about signals. Here is the difference, what the evidence supports, and what a genuine translation result would have to show.',
  alternates: { canonical: 'https://dolphinsintuition.com/lab/why-not-translation/' },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Why we don’t call it translation',
  description:
    'Translation is a claim about meaning. Detection and classification are claims about signals.',
  author: { '@type': 'Organization', name: 'Dolphins Intuition' },
  publisher: {
    '@type': 'Organization',
    name: 'Dolphins Intuition',
    url: 'https://dolphinsintuition.com',
  },
  mainEntityOfPage: 'https://dolphinsintuition.com/lab/why-not-translation/',
  dateModified: '2026-12-24',
}

export default function WhyNotTranslationPage() {
  return (
    <main className="bg-ocean-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="legal max-w-3xl mx-auto px-6 py-24">
        <p className="text-teal-bio text-sm font-medium tracking-[0.2em] uppercase mb-4">
          Principle
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight mb-6">
          Why we don’t call it translation
        </h1>
        <p className="text-white/50 leading-relaxed mb-10">
          The word shows up in nearly every headline about dolphin AI. We do not use it, and
          this page is the reason. It is not modesty — it is what the evidence can and
          cannot support. Last reviewed 24 December 2026.
        </p>

        <Section title="What a translation claim requires">
          <p>
            To translate is to say what a signal <em>means</em>. That is a claim about
            meaning, and meaning is testable only against something else: an independent
            account of what the animal was communicating, or a prediction from the signal
            that holds on recordings nobody has seen.
          </p>
          <p>
            Without that, you do not have a translation. You have a guess with a confident
            typography.
          </p>
        </Section>

        <Section title="Three claims that get collapsed into one">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="text-white/40 uppercase text-[11px] tracking-widest">
                  <th className="py-3 pr-4 font-medium">Claim</th>
                  <th className="py-3 pr-4 font-medium">What it says</th>
                  <th className="py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="text-white/55 align-top">
                <tr className="border-t border-white/10">
                  <td className="py-4 pr-4 text-white/80">Detection</td>
                  <td className="py-4 pr-4 leading-relaxed">
                    This recording contains a signature whistle.
                  </td>
                  <td className="py-4">Supported, measurable.</td>
                </tr>
                <tr className="border-t border-white/10">
                  <td className="py-4 pr-4 text-white/80">Classification</td>
                  <td className="py-4 pr-4 leading-relaxed">
                    This call belongs to category X.
                  </td>
                  <td className="py-4">
                    Conditional on the labels. Our own attempt failed on the label scheme
                    before it failed on the model.
                  </td>
                </tr>
                <tr className="border-t border-white/10">
                  <td className="py-4 pr-4 text-white/80">Translation</td>
                  <td className="py-4 pr-4 leading-relaxed">
                    This call means “help”.
                  </td>
                  <td className="py-4">Not established for any dolphin vocalisation.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Evidence for the first does not carry to the third. The jump from “we can tell
            these apart” to “we know what it says” is the whole scientific problem, not a
            formatting choice.
          </p>
        </Section>

        <Section title="The strongest case, and why it still isn’t language">
          <p>
            Signature whistles are the best-understood piece of the puzzle: individually
            distinctive, learned, remembered for decades, copied between associates.{' '}
            <Link className="link" href="/research/signature-whistles/">
              The evidence is real
            </Link>
            . It supports a label — an identity. A name is not a sentence.
          </p>
        </Section>

        <Section title="Why the word matters">
          <ul className="list">
            <li>
              <strong className="text-white/80">It overstates the evidence.</strong> If we
              say “translation” and cannot show it, the work is read alongside the people
              who claim fluent dolphin language — and the careful evidence is discounted
              with it.
            </li>
            <li>
              <strong className="text-white/80">It invites action.</strong> A translation
              implies understanding that someone could act on. That is a responsibility the
              data has not earned.
            </li>
            <li>
              <strong className="text-white/80">It is a claim reviewers check first.</strong>{' '}
              Researchers, journalists and institutional partners treat “translates dolphin”
              as a red flag. Being precise is not a constraint on the work; it is the
              credential.
            </li>
          </ul>
        </Section>

        <Section title="What we say instead">
          <p>
            Interaction, not translation. A model can learn structure in a signal without
            recovering meaning. Where the evidence is strong we say what it shows; where it
            is not, we label it a hypothesis rather than a finding — the convention used
            throughout this site.{' '}
            <Link className="link" href="/lab/">
              The lab
            </Link>{' '}
            applies the same rule to every evaluation.
          </p>
        </Section>

        <Section title="What would change our mind">
          <ul className="list">
            <li>A signal that predicts behaviour on recordings the model has never seen.</li>
            <li>
              An independent group replicating the result on their own recordings, without
              the original team in the loop.
            </li>
            <li>
              A mapping that survives blind testing — where the translation is committed to
              before the answer is known.
            </li>
            <li>
              Ground-truth labels agreed by coders who were not involved in building the
              model.
            </li>
          </ul>
          <p>
            If that evidence appears, this page changes the same day. Until then, the word
            stays out.
          </p>
        </Section>

        <p className="text-white/35 text-sm leading-relaxed mt-12">
          <Link className="link" href="/lab/">
            All evaluations
          </Link>{' '}
          ·{' '}
          <Link className="link" href="/research/signature-whistles/">
            Signature whistles
          </Link>{' '}
          ·{' '}
          <Link className="link" href="/demo/">
            Try the demo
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
