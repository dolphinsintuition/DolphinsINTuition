import Link from 'next/link'
import results from './results.json'

export const metadata = {
  title: 'OpenWhistle signature-whistle type baselines: first numbers',
  description:
    'First baseline results for the signature-whistle benchmark on the OpenWhistle unbalanced config: majority class, one logistic regression on F0 contours, and a leave-one-individual-out open-set arm. Numbers, confidence intervals, limits.',
  alternates: {
    canonical: 'https://dolphinsintuition.com/lab/signature-whistle-benchmark/baseline/',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'OpenWhistle signature-whistle type baselines: first numbers',
  description:
    'Majority, logistic regression and leave-one-individual-out open-set baselines on the OpenWhistle unbalanced config.',
  author: { '@type': 'Organization', name: 'Dolphins Intuition' },
  publisher: {
    '@type': 'Organization',
    name: 'Dolphins Intuition',
    url: 'https://dolphinsintuition.com',
  },
  mainEntityOfPage:
    'https://dolphinsintuition.com/lab/signature-whistle-benchmark/baseline/',
  dateModified: '2026-12-28',
}

const pct = (x) => `${(100 * x).toFixed(1)}%`
const ci = (c) => `${pct(c[0])} to ${pct(c[1])}`

export default function SignatureWhistleBaselinePage() {
  const cs = results.closed_set
  const maj = cs.majority
  const lr = cs.logistic_regression
  const gain = cs.balanced_accuracy_gain_vs_majority
  const classes = lr.confusion_matrix.labels
  const folds = Object.values(results.open_set.folds)

  return (
    <main className="bg-ocean-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="legal max-w-3xl mx-auto px-6 py-24">
        <p className="text-teal-bio text-sm font-medium tracking-[0.2em] uppercase mb-4">
          Benchmark result — baselines
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight mb-6">
          Signature-whistle type baselines: first numbers
        </h1>
        <p className="text-white/50 leading-relaxed mb-10">
          The first run of the{' '}
          <Link className="link" href="/lab/signature-whistle-benchmark/">
            signature-whistle benchmark design
          </Link>{' '}
          on the OpenWhistle unbalanced config (10 classes: 7 named signature-whistle
          types and 3 non-signature whistles). These are baselines, not a model
          claim. Labels are signature-whistle <em>types</em>, not independently verified
          producer identities.
        </p>

        <Section title="Data and splits">
          <ul className="list">
            <li>
              Source: <code>dolphinteam/OpenWhistle-Classification-Finetuning</code>{' '}
              (CC-BY-4.0), unbalanced config, dataset revision 1026daf.
            </li>
            <li>
              Official recording-session splits. Sessions shared between train, validation
              and test: 0 (asserted in code).
            </li>
            <li>
              Train {results.split_counts.train} clips, validation{' '}
              {results.split_counts.validation}, test {results.split_counts.test} (
              {cs.sessions_test} recording sessions in test).
            </li>
            <li>
              Features: F0 contour summary (log2 Hz statistics, range, first and last
              value, slope, step size) plus duration. SNR and recording duration are
              excluded, because they describe the recording setup and could be a shortcut.
            </li>
          </ul>
        </Section>

        <Section title="Closed set: majority class and one logistic regression">
          <p>
            Test n = {cs.n_test}. Intervals are 95% cluster bootstraps over recording
            sessions, 2,000 replicates.
          </p>
          <Table
            head={['Model', 'Accuracy (95% CI)', 'Balanced accuracy (95% CI)']}
            rows={[
              [
                `Majority class (${maj.class})`,
                `${pct(maj.accuracy.estimate)} (${ci(maj.accuracy.ci95)})`,
                `${pct(maj.balanced_accuracy.estimate)} (${ci(maj.balanced_accuracy.ci95)})`,
              ],
              [
                'Logistic regression, F0 + duration',
                `${pct(lr.accuracy.estimate)} (${ci(lr.accuracy.ci95)})`,
                `${pct(lr.balanced_accuracy.estimate)} (${ci(lr.balanced_accuracy.ci95)})`,
              ],
            ]}
          />
          <p>
            Balanced accuracy gain over majority: {(100 * gain.estimate).toFixed(1)} points
            (95% CI {(100 * gain.ci95[0]).toFixed(1)} to {(100 * gain.ci95[1]).toFixed(1)}).
            Calibration error (10-bin ECE): {pct(lr.calibration_ece)}.
          </p>

          <h3 className="text-white/80 font-medium mt-6">Per-class recall (logistic regression)</h3>
          <Table
            head={['Class', 'n in test', 'Recall']}
            rows={Object.entries(lr.per_class_recall).map(([name, v]) => [
              name,
              String(v.n),
              v.recall === null ? '—' : pct(v.recall),
            ])}
          />
          <p className="text-sm">
            Classes with n below 20 (NSW_2, SW_Shy) give unstable recall. Read them as
            indicative only.
          </p>

          <h3 className="text-white/80 font-medium mt-6">Confusion matrix (rows = true, columns = predicted)</h3>
          <div className="overflow-x-auto">
            <table className="text-xs text-white/60 border-collapse">
              <thead>
                <tr>
                  <th className="p-1 text-left">true \ pred</th>
                  {classes.map((c) => (
                    <th key={c} className="p-1 font-normal">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {lr.confusion_matrix.counts.map((row, i) => (
                  <tr key={classes[i]}>
                    <td className="p-1 text-white/80">{classes[i]}</td>
                    {row.map((v, j) => (
                      <td
                        key={j}
                        className={`p-1 text-center ${i === j ? 'text-teal-bio' : ''}`}
                      >
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <Section title="Open set: leave-one-individual-out">
          <p>
            For each named signature-whistle type, that type is removed from training and
            its test clips are treated as “unknown”. A clip is accepted when its top
            class probability is at least a threshold set so that 5% of known validation
            clips are rejected. The table reports how many unknown clips are still
            accepted (false accept), and the AUROC of top probability for known versus
            unknown clips.
          </p>
          <Table
            head={['Held-out type', 'Unknown n (test)', 'False accept (95% CI)', 'AUROC known vs unknown']}
            rows={folds.map((f) => [
              f.held_out_class,
              String(f.n_unknown_test),
              f.false_accept_rate_unknown.ci95
                ? `${pct(f.false_accept_rate_unknown.estimate)} (${ci(f.false_accept_rate_unknown.ci95)})`
                : pct(f.false_accept_rate_unknown.estimate),
              f.auroc_known_vs_unknown.toFixed(2),
            ])}
          />
          <p>
            Mean false-accept rate across the seven folds:{' '}
            {pct(results.open_set.mean_false_accept_rate_unknown)}. Mean AUROC:{' '}
            {results.open_set.mean_auroc_known_vs_unknown.toFixed(2)}. At 0.5 the AUROC is
            chance. The open-set arm fails: the model accepts most unknown types.
          </p>
        </Section>

        <Section title="Limits">
          <ul className="list">
            <li>
              One baseline model and one feature set. No human-coder, Whisper or
              deep-model baseline is run here.
            </li>
            <li>
              Labels are signature-whistle types as annotated in the dataset, not verified
              producer identities. Copying between dolphins is a known confound.
            </li>
            <li>
              The dataset authors grouped contours automatically before expert refinement,
              so an F0-contour model is partly tested on its own labelling method.
            </li>
            <li>
              Small classes (NSW_2 with 4 test clips, SW_Shy with 12) carry wide intervals.
            </li>
            <li>
              One site and one recording pod. Results are not an outside replication.
            </li>
            <li>
              The optimiser logged numerical overflow warnings during fitting; all reported
              features are finite and the results file contains no NaN.
            </li>
          </ul>
        </Section>

        <Section title="Reproduce">
          <p>
            Code: <code>src/models/data/openwhistle/</code> (<code>data.py</code>,{' '}
            <code>baselines.py</code>, <code>test_data.py</code>). Run{' '}
            <code>python -m src.models.data.openwhistle.baselines --config unbalanced --out results.json</code>
            . The results file is <code>results.json</code> in this folder. The run is
            deterministic for a fixed seed ({results.bootstrap.seed}).
          </p>
        </Section>

        <p className="text-white/35 text-sm leading-relaxed mt-12">
          <Link className="link" href="/lab/signature-whistle-benchmark/">
            The benchmark design
          </Link>{' '}
          ·{' '}
          <Link className="link" href="/lab/signature-whistle-benchmark/replication/">
            OpenWhistle replication note
          </Link>{' '}
          ·{' '}
          <Link className="link" href="/lab/">
            The lab
          </Link>
        </p>
      </article>
    </main>
  )
}

function Table({ head, rows }) {
  return (
    <div className="overflow-x-auto my-4">
      <table className="text-sm text-white/60 border-collapse w-full">
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} className="text-left p-2 border-b border-white/10 text-white/80 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((cell, j) => (
                <td key={j} className="p-2 border-b border-white/5">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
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
