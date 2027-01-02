import Link from 'next/link'

export const metadata = {
  title: 'OpenWhistle: no external signature-whistle test set passed the gate',
  description:
    'We searched for public dolphin signature-whistle recordings outside OpenWhistle to test transfer and a none-of-these answer. No corpus passed the licence, audio and label gate, so the frozen probe was not run and no accuracy, macro F1 or wrong-confident rate is reported.',
  alternates: {
    canonical:
      'https://dolphinsintuition.com/lab/signature-whistle-benchmark/unseen-recordings/',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'A cross-site test we could not run',
  description:
    'No public external signature-whistle corpus passed the eligibility gate for CK-14321. No model result is claimed.',
  author: { '@type': 'Organization', name: 'Dolphins Intuition' },
  publisher: {
    '@type': 'Organization',
    name: 'Dolphins Intuition',
    url: 'https://dolphinsintuition.com',
  },
  mainEntityOfPage:
    'https://dolphinsintuition.com/lab/signature-whistle-benchmark/unseen-recordings/',
  dateModified: '2027-01-02',
}

export default function UnseenRecordingsNotePage() {
  return (
    <main className="bg-ocean-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="legal max-w-3xl mx-auto px-6 py-24">
        <p className="text-teal-bio text-sm font-medium tracking-[0.2em] uppercase mb-4">
          Replication note · OpenWhistle
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight mb-6">
          A cross-site test we could not run
        </h1>
        <p className="text-white/50 leading-relaxed mb-10">
          We looked for public signature-whistle recordings from outside OpenWhistle
          to test whether the frozen six-type probe travels and can answer “none of
          these”. No external corpus passed the gate. The probe was not run. Last
          reviewed 2 January 2027.
        </p>

        <Section title="The short version">
          <ul className="list">
            <li>
              <strong className="text-white/80">No usable external corpus.</strong>{' '}
              We found three nearby public records that concern signature whistles.
              One contains a signature-whistle playback-stimulus archive but states
              no dataset-level reuse licence. The other two deposit extracted
              measurements or PDF supplements, not audio. None passes the gate for
              an evaluation of this probe.
            </li>
            <li>
              <strong className="text-white/80">Generic whistle audio is not enough.</strong>{' '}
              Other open corpora do contain dolphin whistle WAV files. Their labels
              describe the species, a generic whistle, whistle duration, quality or
              activity context. They do not identify a signature-whistle type or
              establish that a clip is none of the six OpenWhistle types. Treating
              every clip as “none” would invent the ground truth and leave no
              validation-only data for choosing the confidence threshold.
            </li>
            <li>
              <strong className="text-white/80">No score is reported.</strong> The
              frozen probe made no predictions on an external corpus, so there is no
              accuracy, macro F1 or wrong-confident-answer rate to publish. This is
              a data-availability result, not evidence that the classifier works or
              fails beyond OpenWhistle.
            </li>
          </ul>
        </Section>

        <Section title="What we checked">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="text-white/40 uppercase text-[11px] tracking-widest">
                  <th className="py-3 pr-3 font-medium">Candidate</th>
                  <th className="py-3 pr-3 font-medium">What is deposited</th>
                  <th className="py-3 pr-3 font-medium">Licence and use</th>
                </tr>
              </thead>
              <tbody className="text-white/55 align-top">
                <tr className="border-t border-white/10">
                  <td className="py-4 pr-3 text-white/80">WHOAS 1912/69819</td>
                  <td className="py-4 pr-3">
                    <code>SW PB stimuli.tar</code> and <code>NSW.tar</code>; the
                    first is a signature-whistle playback-stimulus archive.
                  </td>
                  <td className="py-4 pr-3">
                    No dataset-level reuse licence in the DOI or repository
                    metadata. The article’s Creative Commons notice is not a
                    dataset grant. Not used without permission.
                  </td>
                </tr>
                <tr className="border-t border-white/10">
                  <td className="py-4 pr-3 text-white/80">Figshare 33696637</td>
                  <td className="py-4 pr-3">
                    224 signature whistles, represented only by two Excel
                    measurement tables.
                  </td>
                  <td className="py-4 pr-3">
                    CC BY 4.0 in DOI metadata; no audio deposited.
                  </td>
                </tr>
                <tr className="border-t border-white/10">
                  <td className="py-4 pr-3 text-white/80">Figshare 14893322</td>
                  <td className="py-4 pr-3">
                    469 signature whistles identified in the study; the deposit
                    contains three PDF supplements, not recordings.
                  </td>
                  <td className="py-4 pr-3">CC BY 4.0; no audio deposited.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            We also checked open audio from the Azores (Zenodo 23927414), Fremantle
            Inner Harbour (Figshare 5011637) and the Oltremare marine park (IEEE
            DataPort 10.21227/nnma-nb70). They are legally reusable with attribution,
            but they label generic dolphin whistles, not signature-whistle types or
            “none of the six”. The Eastern Mediterranean clip set (Zenodo 22649833)
            was excluded as well: its README says the proposed CC BY 4.0 licence
            still needs confirmation from the originating laboratory.
          </p>
        </Section>

        <Section title="The design we fixed first">
          <ul className="list">
            <li>
              <strong className="text-white/80">Frozen probe.</strong> The DIC-14149
              artifact, seed 42, C = 0.003, six classes and mean pooling stay fixed.
              There is no refitting or retraining and no new Watkins experiment.
            </li>
            <li>
              <strong className="text-white/80">Unseen.</strong> A clip would count
              only if its external recording and session/site were never used to
              fit, tune or select anything, with whole recordings kept in one
              partition.
            </li>
            <li>
              <strong className="text-white/80">“None of these”.</strong> The model
              answers a named class when its largest class probability is at least
              a threshold, and “none” otherwise. The threshold would be chosen on
              separately labelled validation recordings only, then frozen before
              test. The result would report accuracy, seven-label macro F1 and the
              rate of wrong confident answers, with counts.
            </li>
            <li>
              <strong className="text-white/80">Stop rule.</strong> An external
              corpus had to supply audio, clear reuse terms, independent labels
              mappable to the six types or a verified “none”, and validation
              recordings. If no corpus did, the test would not run. We committed
              that protocol before making any prediction.
            </li>
          </ul>
        </Section>

        <Section title="What was not tested">
          <ul className="list">
            <li>
              <strong className="text-white/80">No cross-site or cross-population test.</strong>{' '}
              There is no measurement of whether the six whistle types travel to
              another recorder, site, population or species.
            </li>
            <li>
              <strong className="text-white/80">No external scores.</strong>{' '}
              Accuracy, macro F1 and the rate of wrong confident answers are not
              measured. No value is reported as zero: no predictions were made.
            </li>
            <li>
              <strong className="text-white/80">No “none of these” result.</strong>{' '}
              The confidence threshold was not selected and rejection of unseen
              signature-whistle types was not measured.
            </li>
            <li>
              <strong className="text-white/80">No wider claim.</strong> Nothing
              here identifies an individual, tests meaning or translates a whistle.
              We make no claim that mean+std pooling beats mean pooling. The public
              demo row and its files were not changed.
            </li>
          </ul>
        </Section>

        <Section title="What would unblock it">
          <p>
            A partner corpus of signature-whistle recordings with clear permission
            to evaluate the model, independent whistle-level type labels or a
            verified “none” class, and a separate validation partition. Until that
            exists, the recommendation is to hold this cross-site test rather than
            relax the gate or relabel generic whistle clips as unknown.
          </p>
        </Section>

        <Section title="Data and sources">
          <ul className="list">
            <li>
              <a className="link" href="https://doi.org/10.26025/1912/69819">
                WHOAS 1912/69819
              </a>{' '}
              — signature-whistle playback stimuli listed; dataset-level reuse
              licence not stated.
            </li>
            <li>
              <a className="link" href="https://doi.org/10.6084/m9.figshare.33696637">
                Figshare 33696637
              </a>{' '}
              and{' '}
              <a className="link" href="https://doi.org/10.6084/m9.figshare.14893322">
                Figshare 14893322
              </a>{' '}
              — signature-whistle measurements and supplements, no audio.
            </li>
            <li>
              <a className="link" href="https://doi.org/10.5281/zenodo.23927414">
                Azores whistle clips
              </a>
              ,{' '}
              <a className="link" href="https://doi.org/10.6084/m9.figshare.5011637">
                Fremantle whistles
              </a>{' '}
              and{' '}
              <a className="link" href="https://doi.org/10.21227/nnma-nb70">
                Oltremare labelled whistles
              </a>{' '}
              — open whistle audio without signature-type or verified “none” labels.
            </li>
            <li>
              <a className="link" href="https://doi.org/10.5281/zenodo.22649833">
                Eastern Mediterranean whistle clips
              </a>{' '}
              — README says the proposed licence still needs confirmation.
            </li>
            <li>
              <Link className="link" href="/lab/signature-whistle-benchmark/">
                The signature-whistle benchmark design
              </Link>{' '}
              and the{' '}
              <Link
                className="link"
                href="/lab/signature-whistle-benchmark/replication/"
              >
                OpenWhistle replication note
              </Link>
              .
            </li>
          </ul>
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
