import Link from 'next/link'

export const metadata = {
  title: 'What we got wrong — corrections and retractions',
  description:
    'Every claim this project has had to change, with the date and the reason: mis-described recordings, a withdrawn classification result, overstated wording, a licence removal, and the evaluation that still counted a removed clip.',
  alternates: { canonical: 'https://dolphinsintuition.com/lab/corrections/' },
}

const entries = [
  {
    date: '29 November 2026',
    title: 'Two low-frequency recordings were mis-described',
    body: 'The two Zenodo 5138356 files in the Whisper evaluation were described more loosely than the measurements support. The 48 kHz file has no measurable energy above 8 kHz; the 24 kHz file is a two-channel recording whose high-frequency channel is about 66 dB down. Their Whisper outputs are historical model output, not evidence about what those files contain.',
    link: { href: '/log/', label: 'The measured descriptions in the log' },
  },
  {
    date: 'November 2026',
    title: 'The homepage wording overstated the method',
    body: 'Copy and metadata said “decode” and “translate”. They were changed to “analyse” and “interaction”. The project does not translate dolphin communication, and a verb that says otherwise is a claim the evidence cannot back.',
    link: { href: '/lab/why-not-translation/', label: 'Why not translation' },
  },
  {
    date: '13 December 2026',
    title: 'A classification result was withdrawn',
    body: 'Our first call-type accuracies were an artefact of the split: the recording-group proxy gave only 87 groups for 5,403 clips, and the majority baseline swung from 32% to 87% between splits, so the comparison was measuring the split, not the model. It was replaced with 5-fold stratified group cross-validation. A later species classifier beat its baseline within one dataset (41.1% vs 16.0%) and failed on a different ocean — published as a negative result.',
    link: { href: '/blog/dolphin-call-classification-labels/', label: 'The full write-up' },
  },
  {
    date: '24 December 2026',
    title: 'A recording was removed for its licence',
    body: 'A SoundBible clip was removed from the research log because it was under a Personal-use licence and could not be redistributed. A recording we cannot share cannot be part of a public evaluation either.',
    link: null,
  },
  {
    date: '26 December 2026',
    title: 'The Whisper evaluation still counted the removed clip',
    body: 'After the licence removal the log said six files, but the evaluation page — written earlier — still said seven, still listed the removed SoundBible click clip, and still carried its “Mwah!” result. Corrected: the page now covers six recordings, all counts are out of six (3 “you”, 2 “Thank you.”, 1 “All right.”), the click row and its explanation are gone, and the log text that still said seven files now says six.',
    link: { href: '/lab/whisper/', label: 'The corrected evaluation' },
  },
  {
    date: '1 January 2027',
    title: 'The balanced mean+std result was worded as a gain',
    body: 'The replication note called the balanced mean+std difference “Improved” and the explainer called it a “gain”. A paired test on the same 450 test clips found the difference from mean pooling not statistically distinguishable from zero (accuracy Δ +0.67 pp, paired-bootstrap 95% CI −1.33 to +2.67; macro F1 Δ +0.90 pp, CI −1.15 to +2.99; exact McNemar p = 0.664). The numbers are unchanged; both pages now say so.',
    link: { href: '/lab/signature-whistle-benchmark/replication/', label: 'The corrected replication note' },
  },
  {
    date: '2 January 2027',
    title: 'The lab index still said seven recordings and that the benchmark had not run',
    body: 'The evaluation page had been corrected to six recordings on 26 December, but the lab index — written earlier — still said seven and still described the signature-whistle benchmark as “designed — not run”. Corrected: the index now says six recordings, and the benchmark entry shows what exists — a public design and baselines on the OpenWhistle dataset, a balanced-only positive point estimate that did not replicate broadly, and a paired test finding the difference from mean pooling not distinguishable from zero. Labels are signature-whistle types, not verified individuals. The index and the about page now also link the one-page project brief.',
    link: { href: '/lab/', label: 'The corrected lab index' },
  },
]

export default function CorrectionsPage() {
  return (
    <main className="bg-ocean-black text-white">
      <div className="legal max-w-3xl mx-auto px-6 py-24">
        <p className="text-teal-bio text-sm font-medium tracking-[0.2em] uppercase mb-4">
          Corrections
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight mb-6">
          What we got wrong
        </h1>
        <p className="text-white/50 leading-relaxed mb-10">
          A lab that never corrects is not measuring. Every claim this project has had
          to change is recorded here, with the date and the reason. Last reviewed 2
          January 2027.
        </p>

        <div className="space-y-8">
          {entries.map((entry) => (
            <article key={entry.title} className="border-t border-white/10 pt-6">
              <p className="text-teal-bio text-[11px] uppercase tracking-widest mb-2">
                {entry.date}
              </p>
              <h2 className="font-display text-xl font-semibold text-white mb-3">
                {entry.title}
              </h2>
              <p className="text-white/55 leading-relaxed text-[15px] mb-3">{entry.body}</p>
              {entry.link && (
                <Link className="link text-sm" href={entry.link.href}>
                  {entry.link.label} →
                </Link>
              )}
            </article>
          ))}
        </div>

        <p className="text-white/35 text-sm leading-relaxed mt-12">
          <Link className="link" href="/lab/">
            The lab
          </Link>{' '}
          ·{' '}
          <Link className="link" href="/lab/whisper/">
            Whisper evaluation
          </Link>{' '}
          ·{' '}
          <Link className="link" href="/log/">
            Research log
          </Link>
        </p>
      </div>
    </main>
  )
}
