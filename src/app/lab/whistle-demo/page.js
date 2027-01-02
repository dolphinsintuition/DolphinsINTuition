import Link from 'next/link'
import WhistleGallery from './WhistleGallery'
import results from './results.json'

export const metadata = {
  title: 'What kind of whistle is this?',
  description:
    'Pick one of six real OpenWhistle test clips, play it, and see the signature-whistle type a frozen mean-pool probe predicted, with its confidence. Answers are worked out in advance; strong, weak and wrong cases are all shown.',
  alternates: { canonical: 'https://dolphinsintuition.com/lab/whistle-demo/' },
}

const humanResponses = [
  {
    reply: 'I’m curious.',
    why: 'It opens the door to learning about signature whistles without asking the model for meaning.',
  },
  {
    reply: 'I’ll listen again.',
    why: 'It puts attention back on the sound before the label takes over.',
  },
  {
    reply: 'I’m not sure yet.',
    why: 'It makes uncertainty a valid human response, especially when confidence is low.',
  },
  {
    reply: 'That surprised me.',
    why: 'It leaves room for surprise, disagreement, or the model being wrong.',
  },
  {
    reply: 'Show me another clip.',
    why: 'It turns one answer into a comparison and makes the demo a test, not a verdict.',
  },
  {
    reply: 'How sure is the model?',
    why: 'It keeps attention on confidence, not only the top label.',
  },
  {
    reply: 'I need a moment.',
    why: 'It gives the person time to think without being pushed into an interpretation.',
  },
  {
    reply: 'I’ll share the question, not an answer.',
    why: 'It keeps public sharing honest about an early test.',
  },
]

export default function WhistleDemoPage() {
  return (
    <main className="bg-ocean-black text-white">
      <article className="legal max-w-5xl mx-auto px-6 py-24">
        <p className="text-teal-bio text-sm font-medium tracking-[0.2em] uppercase mb-4">
          Dolphins Intuition · Lab
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight mb-6">
          What kind of whistle is this?
        </h1>
        <p className="text-white/55 leading-relaxed text-lg mb-8">
          Dolphins Intuition is exploring whether AI can help us understand dolphin
          communication. In this demo, a model analyses a short clip and predicts which
          signature-whistle type it most resembles, and how confident it is in that
          prediction.
        </p>

        <aside
          aria-label="Introduction from Finn, an AI character"
          className="rounded-2xl border border-teal-bio/30 bg-ocean-deep/70 p-6 mb-12"
        >
          <p className="text-teal-bio text-xs font-semibold tracking-[0.18em] uppercase mb-3">
            AI-MADE · Finn is an AI character, not a real dolphin.
          </p>
          <p className="text-white/75 leading-relaxed mb-3">
            Wait, wait, wait — you can press play on a real whistle clip from the test set
            and it will guess the signature-whistle type!
          </p>
          <p className="text-white/75 leading-relaxed mb-3">
            It gets lots of them right and some wrong, and we are showing you both.
            Honestly, the wrong ones are kind of my favourite.
          </p>
          <p className="text-white/75 leading-relaxed mb-3">
            It does not know who made the whistle or what the whistle meant. I am an AI
            character, not a real dolphin — I am not going to tell you what the animals
            think!
          </p>
          <p className="text-white/75 leading-relaxed">
            The ocean is full of questions. What’s yours?
          </p>
        </aside>

        <Section title="Choosing a clip">
          <ol className="list-decimal pl-5 space-y-3">
            <li>
              <strong className="text-white/80">Choose a test clip.</strong> Pick one of
              the six real whistles from the public OpenWhistle test set. Each has a known
              true type, including a weak case and a wrong case. Press{' '}
              <strong className="text-white/80">Play</strong> to hear it, then press{' '}
              <strong className="text-white/80">Show prediction</strong>.
            </li>
            <li>
              <strong className="text-white/80">Compare with the true type.</strong> See
              the model’s answer first, then reveal the known true type to check whether
              it got it right.
            </li>
            <li>
              This first version is a gallery only: there is no upload box yet.{' '}
              <strong className="text-white/80">Have dolphin recordings?</strong> We would
              like to hear from you —{' '}
              <Link className="link" href="/contact/">
                get in touch
              </Link>
              .
            </li>
          </ol>
        </Section>

        <Section title="The six test clips">
          <p className="mb-5">
            Six real whistles from the public OpenWhistle test set (split “test”,
            zero-based indices). They are selected teaching examples, not a random
            sample: two strong, two weak and two wrong. The predicted type and confidence
            for each clip were worked out in advance. Nothing runs on this page.
          </p>
          <WhistleGallery clips={results.clips} />
        </Section>

        <Section title="What this does and does not do">
          <div className="rounded-2xl border border-amber-300/25 bg-amber-300/[0.04] p-6 space-y-4">
            <p>
              <strong className="text-white/85">Does:</strong> Predicts one of six
              whistle-type classes from a short clip and reports the model’s confidence
              in that label. The scope is signature-whistle type only: five
              signature-whistle types (SW_Luna, SW_Nana, SW_Neo, SW_Nikita, SW_Yosefa)
              and one shared non-signature class, NSW_1.
            </p>
            <p>
              <strong className="text-white/85">Data and score:</strong> One dataset,
              OpenWhistle (CC BY 4.0), and one site. For the frozen mean-pool probe
              (768-d, C=0.003), overall accuracy is 85.11% and macro F1 is 0.8485 on the
              official balanced test split (450 clips). Current at 2 January 2027 HKT.
              The weakest class is SW_Yosefa.
            </p>
            <p>
              <strong className="text-white/85">Does not:</strong> No individual
              identification. No meaning. No translation. The labels are whistle-type
              names, not proof of who made a clip. The model always returns one of its
              six classes; there is no “none of these” option.
            </p>
            <p>
              <strong className="text-white/85">Not tested elsewhere:</strong> It has not
              been tested on recordings from any other site. (CK-14321)
            </p>
            <p>
              <strong className="text-white/85">Aim vs result:</strong> “Decode” is
              Dolphins Intuition’s long-term aim. Nothing shown here has been decoded.
            </p>
          </div>
        </Section>

        <Section title="The human side">
          <div className="rounded-2xl border border-purple-300/25 bg-purple-300/[0.04] p-6">
            <p className="text-white/85 font-semibold mb-2">
              The human side — a menu for you, not a reply from or about the dolphins.
            </p>
            <p className="mb-5">
              These are responses for the person using the demo. They are not messages
              from the dolphins, messages to the dolphins, or claims about what a whistle
              means.
            </p>
            <ul className="space-y-3">
              {humanResponses.map((item) => (
                <li key={item.reply} className="flex gap-3">
                  <span aria-hidden="true" className="text-teal-bio shrink-0">
                    •
                  </span>
                  <span>
                    <strong className="text-white/85">{item.reply}</strong> — {item.why}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <section className="rounded-2xl border border-teal-bio/30 bg-ocean-deep/60 p-6 mb-12">
          <p className="text-white/80 mb-4">
            <strong className="text-white">Have dolphin recordings?</strong> We would like
            to hear from you — get in touch.
          </p>
          <Link
            href="/contact/"
            className="inline-block px-6 py-2.5 border border-teal-bio/50 rounded-full text-teal-bio font-display text-sm tracking-wide hover:bg-teal-bio/10 transition-colors"
          >
            Get in touch →
          </Link>
        </section>

        <Section title="OpenWhistle attribution and licence">
          <p>
            OpenWhistle Classification dataset — Mustun, Semenzin et al. (2026),{' '}
            <a
              className="link"
              href="https://arxiv.org/abs/2609.34839"
              target="_blank"
              rel="noopener noreferrer"
            >
              “OpenWhistle: A Large-Scale Longitudinal Dataset and Benchmark of Bottlenose
              Dolphin Vocalizations”
            </a>{' '}
            —{' '}
            <a
              className="link"
              href="https://creativecommons.org/licenses/by/4.0/"
              target="_blank"
              rel="noopener noreferrer"
            >
              CC BY 4.0
            </a>
            . Dataset:{' '}
            <a
              className="link break-all"
              href="https://huggingface.co/datasets/dolphinteam/OpenWhistle-Classification-Finetuning"
              target="_blank"
              rel="noopener noreferrer"
            >
              https://huggingface.co/datasets/dolphinteam/OpenWhistle-Classification-Finetuning
            </a>{' '}
            · Paper:{' '}
            <a
              className="link"
              href="https://arxiv.org/abs/2609.34839"
              target="_blank"
              rel="noopener noreferrer"
            >
              https://arxiv.org/abs/2609.34839
            </a>{' '}
            · Licence:{' '}
            <a
              className="link"
              href="https://creativecommons.org/licenses/by/4.0/"
              target="_blank"
              rel="noopener noreferrer"
            >
              https://creativecommons.org/licenses/by/4.0/
            </a>
          </p>
          <p className="text-white/40 text-sm">
            The six clips on this page are reproduced unmodified from the public
            OpenWhistle balanced test split (indices 5, 340, 3, 80, 447, 25) under CC BY
            4.0.
          </p>
        </Section>

        <Section title="How these answers were worked out">
          <p className="text-white/40 text-sm">
            Each clip was run through the frozen DIC-14149 mean-pool probe: OpenWhistle
            Wav2Vec2.0 → mean pooling (768-d) → StandardScaler + LogisticRegression
            (C=0.003), using the existing openwhistle-infer GitHub Actions workflow on 2
            January 2027 HKT. The predictions, confidences and true labels are stored in
            advance as a JSON file. No model runs on this page, no clip is uploaded, and
            nothing is sent anywhere.
          </p>
        </Section>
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
