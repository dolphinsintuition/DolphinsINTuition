import Link from 'next/link'

export const metadata = {
  title: 'Whisper on dolphin audio — seven recordings, seven failures',
  description:
    'Whisper large-v3 is a human-speech model. We fed it seven dolphin recordings and recorded what came back. The table, the counts, the acoustic explanation, and the limits of both.',
  alternates: { canonical: 'https://dolphinsintuition.com/lab/whisper/' },
}

const rows = [
  {
    file: 'Dolphins underwater',
    source: 'SoundBible · 126 KB',
    kind: 'Bottlenose dolphin, social vocalisations',
    output: '“you”',
  },
  {
    file: 'Dolphin clicks',
    source: 'SoundBible · 69 KB',
    kind: 'Bottlenose dolphin, click burst',
    output: '“Mwah!”',
  },
  {
    file: 'Allied male pops A',
    source: 'Zenodo 4943486 · 965 KB',
    kind: 'Allied male bottlenose, burst-pulse coordination call',
    output: '“Thank you.”',
  },
  {
    file: 'Allied male pops B',
    source: 'Zenodo 4943486 · 1.4 MB',
    kind: 'Allied male bottlenose, burst-pulse coordination call',
    output: '“All right.”',
  },
  {
    file: 'lowfreq-above 48 kHz',
    source: 'Zenodo 5138356 · 419 KB',
    kind: 'Low-frequency channel only; no measurable energy above 8 kHz',
    output: '“you”',
  },
  {
    file: 'lowfreq-above 24 kHz',
    source: 'Zenodo 5138356 · 1.1 MB',
    kind: 'Two channels: loud low-frequency channel plus a high-frequency channel ~66 dB down',
    output: '“Thank you.”',
  },
  {
    file: 'Heaviside’s dolphin',
    source: 'Zenodo 4967891 · 5.9 MB',
    kind: 'Heaviside’s dolphin, relaxed acoustic behaviour',
    output: '“you”',
  },
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Whisper on dolphin audio — seven recordings, seven failures',
  description:
    'Whisper large-v3 on seven dolphin recordings: the outputs, the failure taxonomy, and the limits.',
  author: { '@type': 'Organization', name: 'Dolphins Intuition' },
  publisher: {
    '@type': 'Organization',
    name: 'Dolphins Intuition',
    url: 'https://dolphinsintuition.com',
  },
  mainEntityOfPage: 'https://dolphinsintuition.com/lab/whisper/',
  dateModified: '2026-12-24',
}

export default function WhisperEvaluationPage() {
  return (
    <main className="bg-ocean-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="legal max-w-3xl mx-auto px-6 py-24">
        <p className="text-teal-bio text-sm font-medium tracking-[0.2em] uppercase mb-4">
          Evaluation 001
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight mb-6">
          Whisper on dolphin audio: seven recordings, seven failures
        </h1>
        <p className="text-white/50 leading-relaxed mb-10">
          Whisper large-v3 is a human-speech model. We fed it seven dolphin recordings from
          public archives, one at a time, and wrote down exactly what came back. Below is
          the table, the counts, the acoustic explanation for each failure — and the limits
          of both. Last reviewed 24 December 2026.
        </p>

        <Section title="Method">
          <ul className="list">
            <li>
              <strong className="text-white/80">Input</strong> — 7 files from public sources:
              two from SoundBible and five from Zenodo records 4943486, 5138356 and 4967891.
              Species: bottlenose dolphin (including allied males) and Heaviside’s dolphin.
            </li>
            <li>
              <strong className="text-white/80">Model</strong> — Whisper large-v3, called
              through this site’s own <code>/api/transcribe</code> endpoint on Hugging Face
              Inference.
            </li>
            <li>
              <strong className="text-white/80">Procedure</strong> — one pass per file, no
              prompt, no temperature tuning, no manual correction. Output recorded verbatim.
            </li>
          </ul>
        </Section>

        <Section title="What came back">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="text-white/40 uppercase text-[11px] tracking-widest">
                  <th className="py-3 pr-4 font-medium">Recording</th>
                  <th className="py-3 pr-4 font-medium">What it is</th>
                  <th className="py-3 font-medium">Whisper output</th>
                </tr>
              </thead>
              <tbody className="text-white/55 align-top">
                {rows.map((row) => (
                  <tr key={row.file} className="border-t border-white/10">
                    <td className="py-4 pr-4">
                      <span className="text-white/80">{row.file}</span>
                      <span className="block text-[11px] text-white/30 mt-1">
                        {row.source}
                      </span>
                    </td>
                    <td className="py-4 pr-4 leading-relaxed">{row.kind}</td>
                    <td className="py-4 text-white/80 whitespace-nowrap">{row.output}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <Section title="The counts">
          <ul className="list">
            <li>
              <strong className="text-white/80">“you” — 3 of 7.</strong> Whistles and sustained
              vocalisations with strong harmonic energy around 1 kHz.
            </li>
            <li>
              <strong className="text-white/80">“Mwah!” — 1 of 7.</strong> An echolocation click
              burst: brief, broadband transients.
            </li>
            <li>
              <strong className="text-white/80">Two-syllable phrases — 3 of 7.</strong>{' '}
              “Thank you.” twice, “All right.” once, from the two allied-male burst-pulse
              recordings and one low-frequency channel.
            </li>
            <li>
              <strong className="text-white/80">7 of 7</strong> produced plausible-looking
              English. None is a transcript of anything a dolphin said — there is no such
              thing to be right about.
            </li>
          </ul>
        </Section>

        <Section title="Why these mappings are not random">
          <p>
            <strong className="text-white/80">Vowel from harmony — 3 files.</strong> Sustained
            dolphin calls carry harmonic energy near 1 kHz, the range a human vowel like /uː/
            occupies. A human-speech model maps that energy to the closest vowel it knows.
          </p>
          <p>
            <strong className="text-white/80">Labial consonant from a click — 1 file.</strong>{' '}
            Echolocation clicks are brief broadband bursts. In human phoneme space those look
            like bilabial consonants — the sounds made when the lips come together (/m/, /w/,
            /b/). Since both are brief transients, the mapping is not arbitrary.
          </p>
          <p>
            <strong className="text-white/80">Two syllables from a pop — 3 files.</strong>{' '}
            Burst-pulse “pop” calls have a two-beat structure: a short pop, then a longer
            burst. Whisper hears two syllables.
          </p>
          <p className="text-white/40">
            <strong className="text-white/60">Which part is evidence:</strong> the mapping from
            acoustic structure to output is observed (the table). The explanation for why it
            is plausible — and any claim that the two-beat structure carries a social
            function — is interpretation, not a finding.
          </p>
        </Section>

        <Section title="What this is not">
          <ul className="list">
            <li>
              <strong className="text-white/80">Not a translation.</strong> No output here
              recovers meaning from dolphin communication.
            </li>
            <li>
              <strong className="text-white/80">Not a benchmark.</strong> n = 7, one pass per
              file, no ground-truth labels, no blinded coding, no inter-rater agreement. These
              are counts of observed outputs, not an accuracy.
            </li>
            <li>
              <strong className="text-white/80">Not a verdict on Whisper.</strong> The claim is
              narrow: on these seven inputs, this model produced these outputs. Change the
              inputs and you would get different ones.
            </li>
          </ul>
        </Section>

        <Section title="One correction we owe you">
          <p>
            Two of these files — the two from Zenodo 5138356 — were originally described in
            the log more loosely than the measurements support. They are low-frequency
            channels: the 48 kHz file has no measurable energy above 8 kHz, and the 24 kHz
            file is a two-channel recording whose high-frequency channel is roughly 66 dB
            down. The Whisper outputs in the table are historical model output for those
            files, not evidence about what they contain. The full correction is in the{' '}
            <Link className="link" href="/log/">
              research log
            </Link>
            .
          </p>
        </Section>

        <Section title="What would make this an evaluation">
          <p>
            A pre-registered failure taxonomy, clips with labels someone else can check,
            blinded coding, and enough recordings that a percentage means something. Until
            then this page is a first measurement, and it says so.
          </p>
        </Section>

        <p className="text-white/35 text-sm leading-relaxed mt-12">
          <Link className="link" href="/log/">
            The raw log entry
          </Link>{' '}
          ·{' '}
          <Link className="link" href="/lab/">
            All evaluations
          </Link>{' '}
          ·{' '}
          <Link className="link" href="/demo/">
            Run it yourself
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
