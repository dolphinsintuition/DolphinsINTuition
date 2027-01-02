import Link from 'next/link'

export const metadata = {
  title: 'One-page brief — Dolphins Intuition',
  description:
    'Dolphins Intuition in two minutes: what it is, what exists today, what we are looking for, what we do not claim or offer, and how to get in touch.',
  alternates: { canonical: 'https://dolphinsintuition.com/about/brief/' },
}

export default function BriefPage() {
  return (
    <main className="bg-ocean-black text-white">
      <div className="legal max-w-3xl mx-auto px-6 py-24">
        <p className="text-teal-bio text-sm font-medium tracking-[0.2em] uppercase mb-4">
          One-page brief
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight mb-6">
          Dolphins Intuition — one-page brief
        </h1>
        <p className="text-white/50 leading-relaxed mb-10">
          A two-minute read for researchers, builders and journalists. Last reviewed 2
          January 2027.
        </p>

        <div className="space-y-10">
          <section>
            <h2 className="font-display text-xl font-semibold text-white mb-2">Who we are</h2>
            <p className="text-white/55 leading-relaxed text-[15px]">
              Dolphins Intuition is a small independent evaluation lab for AI on dolphin
              audio. It is run by <strong className="text-white/80">Chris Ransford</strong>,
              who writes and publishes the work and is accountable for it; research
              assistance comes from AI agents. The site is the evidence: evaluations,
              method notes, corrections and the research log.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-white mb-2">Our aim</h2>
            <p className="text-white/55 leading-relaxed text-[15px]">
              We explore whether dolphin communication is more structured than we currently
              understand, and make that research accessible beyond a small specialist
              audience. We test AI models on public dolphin recordings and publish both what
              works and what fails. We do <strong className="text-white/80">not</strong> claim
              to translate dolphin communication, and we do not describe model output as
              language.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-white mb-3">
              What exists today (2 January 2027)
            </h2>
            <ul className="list text-white/55 leading-relaxed text-[15px]">
              <li>
                <strong className="text-white/80">The lab and its record.</strong> An
                evaluation of Whisper large-v3 on six field recordings (six failures), a
                design note for a DolphinGemma evaluation (no public weights or inference
                endpoint to test yet), and the “What we got wrong” log.{' '}
                <Link className="link" href="/lab/">
                  The lab
                </Link>{' '}
                ·{' '}
                <Link className="link" href="/lab/whisper/">
                  Whisper evaluation
                </Link>{' '}
                ·{' '}
                <Link className="link" href="/lab/corrections/">
                  Corrections
                </Link>
              </li>
              <li>
                <strong className="text-white/80">Signature-whistle benchmark.</strong> A
                public{' '}
                <Link className="link" href="/lab/signature-whistle-benchmark/">
                  benchmark design
                </Link>{' '}
                and{' '}
                <Link className="link" href="/lab/signature-whistle-benchmark/baseline/">
                  baselines
                </Link>{' '}
                on the OpenWhistle dataset, plus a{' '}
                <Link className="link" href="/lab/signature-whistle-benchmark/replication/">
                  replication note
                </Link>
                . The figure of record, measured 2 January 2027 HKT, is{' '}
                <strong className="text-white/80">85.11% accuracy / 0.8485 macro F1</strong>{' '}
                for the frozen wav2vec2 probe with mean pooling (768-d, C=0.003, seed 42),
                on the official balanced six-class session-disjoint split (2,100 train / 450
                validation / 450 test clips; test n = 450). An earlier measurement on the
                same split used the mean plus standard deviation (mean+std) pooling setting
                (1,536-d, C=0.001): 85.56% accuracy / 85.52% macro F1. It is not the figure
                of record, and no claim is made that it is better. A paired test on the
                same 450 test clips shows the difference from mean pooling is{' '}
                <strong className="text-white/80">not distinguishable from zero</strong>{' '}
                (accuracy +0.67 pp, paired-bootstrap 95% CI −1.33 to +2.67; exact McNemar
                p = 0.664), and the mean+std change did not replicate on the unbalanced or
                detection tasks; mean pooling is the default elsewhere. Labels are
                signature-whistle types, not independently verified individuals; one
                dataset, one site.
              </li>
              <li>
                <strong className="text-white/80">Annual note and explainers.</strong>{' '}
                <Link className="link" href="/lab/state-of-dolphin-ai-2026/">
                  The state of dolphin AI, 2026
                </Link>{' '}
                (dated 26 Dec 2026) and Finn &amp; Echo videos in Cantonese, Mandarin and
                English (AI-made; no outside scientist review recorded).{' '}
                <Link className="link" href="/videos/">
                  Videos
                </Link>
              </li>
              <li>
                <strong className="text-white/80">How we work.</strong> Every claim carries
                a number or is labelled a hypothesis; corrections are published, not
                silently edited; sources and licences are linked.{' '}
                <Link className="link" href="/about/editorial/">
                  Editorial policy
                </Link>
              </li>
            </ul>
            <p className="text-white/55 leading-relaxed text-[15px] mt-4">
              2 January 2027 HKT: the figures on this page were brought into line with the{' '}
              <Link className="link" href="/lab/signature-whistle-benchmark/">
                numbers of record
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-white mb-3">
              What we are looking for
            </h2>
            <ul className="list text-white/55 leading-relaxed text-[15px]">
              <li>
                <strong className="text-white/80">A short conversation.</strong> Fifteen
                minutes with a researcher on what a signature-whistle test would need to be
                useful on their recordings.
              </li>
              <li>
                <strong className="text-white/80">Recordings with context.</strong> Dolphin
                audio you can share — ideally with caller identity from photo-ID that is
                independent of whistle type, and immediate behavioural context. We would ask
                for a codebook and counts before any data transfer, and a data-use
                agreement before any file moves.
              </li>
              <li>
                <strong className="text-white/80">Criticism of the benchmark design.</strong>{' '}
                From ML builders: how would you handle a signature-whistle type the model
                has never seen, and where is our split or metric weak?
              </li>
              <li>
                <strong className="text-white/80">Corrections and pointers.</strong> If you
                spot an error on the site or in a result, tell us; the corrections log
                exists for that.
              </li>
            </ul>
            <p className="text-white/55 leading-relaxed text-[15px] mt-4">
              We are not asking for money, and we are not offering paid work or sponsorship.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-white mb-3">
              What we do not claim or offer
            </h2>
            <ul className="list text-white/55 leading-relaxed text-[15px]">
              <li>Translation, or the meaning of any whistle or click.</li>
              <li>Two-way or real-time communication with dolphins.</li>
              <li>Identification of individual dolphins. Our labels are whistle types.</li>
              <li>A model proven on your population or site. We have one dataset from one site.</li>
              <li>Field work, playback experiments, recording hardware or a new labelled dataset.</li>
              <li>A DolphinGemma evaluation — no public weights or endpoint exist to evaluate.</li>
              <li>A public leaderboard.</li>
              <li>Money, paid work, grants, compute or sponsorship slots.</li>
              <li>Audience reach or promotion as a benefit.</li>
              <li>A peer-reviewed paper or co-authorship.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-white mb-2">Get in touch</h2>
            <p className="text-white/55 leading-relaxed text-[15px]">
              Use the{' '}
              <Link className="link" href="/contact/">
                contact page
              </Link>{' '}
              — field recordings, research collaboration, demo feedback or general
              enquiries. Email from us comes from{' '}
              <a className="link" href="mailto:cransford@dolphinsintuition.com">
                cransford@dolphinsintuition.com
              </a>
              .
            </p>
          </section>
        </div>

        <p className="text-white/35 text-sm leading-relaxed mt-12">
          <Link className="link" href="/about/">
            About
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
