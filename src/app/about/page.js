import Link from 'next/link'

export const metadata = {
  title: 'About — Dolphins Intuition',
  description:
    'Dolphins Intuition is an independent evaluation lab for AI on dolphin audio. We run what exists on real recordings, write down where it fails, and keep the failures in the record.',
  alternates: { canonical: 'https://dolphinsintuition.com/about/' },
}

const sections = [
  {
    title: 'What this is',
    body: 'Dolphins Intuition is an independent evaluation lab for AI on dolphin audio. We test what exists on real recordings, write down where it fails, and keep the failures in the record. The site is the evidence: evaluations, method notes, corrections, and the research log.',
  },
  {
    title: 'What we do not claim',
    body: 'We do not claim to translate dolphin communication, and we do not describe model output as language. Detection and classification are claims about signals; translation is a claim about meaning. We keep that line where the evidence puts it.',
  },
  {
    title: 'How we work',
    body: 'Every claim carries a number or is labelled a hypothesis. We publish the failures and the corrections — including the ones that cost us a result. Where we cannot reproduce something, we say so.',
  },
  {
    title: 'What is here',
    body: 'The lab holds the evaluations: Whisper on dolphin audio, the DolphinGemma evaluation design, the signature-whistle identity benchmark, and the annual state-of-dolphin-AI note. The demo lets you run Whisper on your own clip. The corrections log is public.',
  },
]

export default function About() {
  return (
    <main className="bg-ocean-black text-white">
      <div className="max-w-3xl mx-auto px-6 py-20">
        <p className="text-teal-bio text-sm tracking-widest uppercase mb-4">About</p>
        <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
          We test AI on dolphin audio. Then we publish what breaks.
        </h1>
        <p className="text-white/50 text-lg leading-relaxed mb-12">
          An independent evaluation lab for AI on dolphin audio — run on real recordings,
          written down honestly, failures kept in the record.
        </p>

        <div className="space-y-10">
          {sections.map((s, i) => (
            <div key={i} className="border-l-2 border-teal-bio/30 pl-6">
              <h2 className="font-display text-xl font-semibold text-white mb-2">{s.title}</h2>
              <p className="text-white/50 leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>

        <div className="border-l-2 border-teal-bio/30 pl-6 mt-10">
          <h2 className="font-display text-xl font-semibold text-white mb-2">
            What we are looking for
          </h2>
          <p className="text-white/50 leading-relaxed">
            A 15-minute conversation with researchers about what a signature-whistle test
            would need to do to be useful; dolphin recordings you can share, ideally with
            caller identity from photo-ID independent of whistle type and immediate
            behavioural context; and criticism from ML builders of our benchmark design.
            We are not asking for money.{' '}
            <Link className="link" href="/about/brief/">
              Read the one-page brief →
            </Link>
          </p>
        </div>

        <div className="border-l-2 border-teal-bio/30 pl-6 mt-10">
          <h2 className="font-display text-xl font-semibold text-white mb-2">Who makes this</h2>
          <p className="text-white/50 leading-relaxed">
            <strong className="text-white/80">Chris Ransford</strong> — founder, Dolphins
            Intuition. He writes and publishes the evaluations and is accountable for them.
            Research assistance comes from AI agents; the editorial standards are in the{' '}
            <Link className="link" href="/about/editorial/">
              editorial policy
            </Link>
            .
          </p>
        </div>

        <p className="text-white/35 text-sm leading-relaxed mt-12">
          <Link className="link" href="/lab/">
            The lab
          </Link>{' '}
          ·{' '}
          <Link className="link" href="/about/editorial/">
            Editorial policy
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
