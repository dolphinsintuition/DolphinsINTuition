import Link from 'next/link'

export const metadata = {
  title: 'OpenWhistle: a balanced result that did not replicate',
  description:
    'A frozen OpenWhistle wav2vec2 probe reached 85.56% accuracy / 85.52 macro F1 on the balanced six-class benchmark. The same pooling change did not improve the unbalanced or detection benchmarks. A paired test finds the balanced difference from mean pooling not distinguishable from zero. All three results, limits and method.',
  alternates: {
    canonical:
      'https://dolphinsintuition.com/lab/signature-whistle-benchmark/replication/',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'OpenWhistle: a balanced result that did not replicate',
  description:
    'Three OpenWhistle tests of mean+std wav2vec2 pooling. One nominal gain that a paired test cannot distinguish from zero, and two that did not confirm it.',
  author: { '@type': 'Organization', name: 'Dolphins Intuition' },
  publisher: {
    '@type': 'Organization',
    name: 'Dolphins Intuition',
    url: 'https://dolphinsintuition.com',
  },
  mainEntityOfPage:
    'https://dolphinsintuition.com/lab/signature-whistle-benchmark/replication/',
  dateModified: '2027-01-01',
}

const rows = [
  {
    task: 'Balanced — 6 classes',
    n: '450',
    measure: 'Accuracy / macro F1',
    prior: '84.89% / 0.8462',
    result: '85.56% / 0.8552',
    verdict: 'Not distinguishable from zero: +0.67 accuracy points / +0.90 macro-F1 points (paired 95% CI includes zero)',
  },
  {
    task: 'Unbalanced — 10 classes',
    n: '1,253',
    measure: 'Accuracy / macro F1',
    prior: '83.08% / 0.6248',
    result: '82.36% / 0.6211',
    verdict: 'Did not improve: −0.72 accuracy points / −0.37 macro-F1 points',
  },
  {
    task: 'Detection — 7 labels',
    n: '840',
    measure: 'Macro average precision',
    prior: '80.71%',
    result: '82.24%',
    verdict: 'CI includes zero; worse at the shared C=0.1 setting',
  },
]

export default function OpenWhistleReplicationPage() {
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
          A balanced result that did not replicate
        </h1>
        <p className="text-white/50 leading-relaxed mb-10">
          On the six-class balanced OpenWhistle benchmark, a frozen dolphin-audio
          encoder with mean+std pooling reached 85.56% accuracy and 85.52% macro F1.
          The same pooling change did not improve either of the other two official
          OpenWhistle benchmarks. We publish the three results together, with the
          negative ones first. Last reviewed 1 January 2027.
        </p>

        <Section title="The short version">
          <ul className="list">
            <li>
              <strong className="text-white/80">One positive point estimate.</strong>{' '}
              Balanced six-class task, official session-disjoint split: 85.56% accuracy
              / 0.8552 macro F1 (95% bootstrap CI 82.2–88.6). The same split with
              mean-only pooling gave 84.89% / 0.8462. A paired test on the same 450 test
              clips (1 January 2027) found the difference not statistically
              distinguishable from zero: accuracy +0.67 points (paired-bootstrap 95% CI
              −1.33 to +2.67), macro F1 +0.90 points (CI −1.15 to +2.99), exact McNemar
              p = 0.664.
            </li>
            <li>
              <strong className="text-white/80">It did not replicate.</strong>{' '}
              On the official unbalanced 10-class task the same change scored 82.36% /
              0.6211, slightly below mean pooling (83.08% / 0.6248). On seven-label
              detection, macro average precision was 82.24% versus 80.71%; the paired
              bootstrap CI for the difference was −0.36 to +3.24 points and the result
              reverses at a shared regularization setting.
            </li>
            <li>
              <strong className="text-white/80">What we claim.</strong> This is one
              point estimate on one balanced split — and a paired test cannot
              distinguish its difference from mean pooling from zero. It is not a
              general improvement from pooling, not a new state of the art, and not an
              identification of the dolphin that produced a whistle.
            </li>
          </ul>
        </Section>

        <Section title="The three tests">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="text-white/40 uppercase text-[11px] tracking-widest">
                  <th className="py-3 pr-3 font-medium">Task</th>
                  <th className="py-3 pr-3 font-medium">Test n</th>
                  <th className="py-3 pr-3 font-medium">Measure</th>
                  <th className="py-3 pr-3 font-medium">Mean pooling</th>
                  <th className="py-3 pr-3 font-medium">Mean+std</th>
                </tr>
              </thead>
              <tbody className="text-white/55 align-top">
                {rows.map((row) => (
                  <tr key={row.task} className="border-t border-white/10">
                    <td className="py-4 pr-3 text-white/80">{row.task}</td>
                    <td className="py-4 pr-3">{row.n}</td>
                    <td className="py-4 pr-3">{row.measure}</td>
                    <td className="py-4 pr-3">{row.prior}</td>
                    <td className="py-4 pr-3 text-white/80">{row.result}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="list">
            <li>
              <strong className="text-white/80">Balanced:</strong> the change was +0.67
              accuracy points and +0.90 macro-F1 points. A paired test on the same 450
              test clips (1 January 2027) found the difference not statistically
              distinguishable from zero: paired-bootstrap 95% CI −1.33 to +2.67 points
              for accuracy and −1.15 to +2.99 for macro F1; exact McNemar p = 0.664
              (12 clips gained, 9 lost). A lower C grid down to 1e-6 was checked on
              validation only; C=0.001 stayed best and the test result reproduced
              exactly. The result is effectively tied with the paper’s reported best
              fully fine-tuned number (85.55 macro F1) on this split.
            </li>
            <li>
              <strong className="text-white/80">Unbalanced:</strong> the paired bootstrap
              CI for the macro-F1 difference was −5.93 to +4.86 points (includes zero).
              There is no gain here.
            </li>
            <li>
              <strong className="text-white/80">Detection:</strong> 82.24% vs 80.71%
              macro average precision is a +1.53-point difference with CI −0.36 to +3.24.
              With one shared C=0.1 it is 78.32% vs 80.32% for mean pooling — a 2.00-point
              loss. The apparent gain depends on per-label C selection, so we do not
              claim it.
            </li>
          </ul>
        </Section>

        <Section title="What we did">
          <ul className="list">
            <li>
              <strong className="text-white/80">Data.</strong> OpenWhistle
              (Mustun, Semenzin et al., 2026), using the official
              recording-session-disjoint splits and no resplitting. The balanced task
              has 2,100 train / 450 validation / 450 test clips across six classes.
              The unbalanced task has 5,848 / 1,253 / 1,253 across ten classes. The
              detection task has 3,920 / 840 / 840 windows across seven labels.
            </li>
            <li>
              <strong className="text-white/80">Model.</strong> Frozen OpenWhistle
              wav2vec2 embeddings, then StandardScaler and logistic regression. The
              change under test was to concatenate the mean and standard deviation of
              the last hidden state (1,536 features) instead of the mean alone
              (768 features).
            </li>
            <li>
              <strong className="text-white/80">Protocol.</strong> C was selected on
              validation and the model refit on train+validation; the official test
              split was read once. Means, 95% intervals and per-class numbers follow
              the official split. Code and raw results are in the
              <a
                className="link"
                href="https://github.com/dolphinsintuition/dolphin-intuition"
              >
                {' '}
                dolphin-intuition repository
              </a>
              .
            </li>
          </ul>
        </Section>

        <Section title="What this is not">
          <ul className="list">
            <li>
              <strong className="text-white/80">Not individual identification.</strong>{' '}
              The labels are signature-whistle <em>types</em>, named after individuals.
              A type is not an independently verified record that a particular dolphin
              produced a clip; dolphins copy one another’s whistles. Say
              “signature-whistle type classification”.
            </li>
            <li>
              <strong className="text-white/80">Not a leaderboard submission.</strong>{' '}
              This is our own frozen-feature protocol, not the authors’ evaluation.
              The paper reports a 100%-pretrained wav2vec2 probe at 81.4 ± 1.8 macro F1
              and a best fully fine-tuned result of 85.55 on the balanced task.
            </li>
            <li>
              <strong className="text-white/80">Not broadly replicated.</strong> There
              is one official test split per task, one site and one pod, and the one
              nominal balanced difference has a paired 95% CI that includes zero
              (1 January 2027). Rare classes are very small (NSW_2 has 19 training
              clips). There is no cross-site test. The human-coder and Whisper
              baselines in the <Link className="link" href="/lab/signature-whistle-benchmark/">design</Link>{' '}
              are not measured here, so this is not a completed benchmark result.
            </li>
          </ul>
        </Section>

        <Section title="Data and sources">
          <ul className="list">
            <li>
              <a
                className="link"
                href="https://huggingface.co/datasets/dolphinteam/OpenWhistle-Classification-Finetuning"
              >
                OpenWhistle Classification dataset
              </a>{' '}
              — CC BY 4.0.
            </li>
            <li>
              <a className="link" href="https://arxiv.org/abs/2609.34839">
                OpenWhistle: A Large-Scale Longitudinal Dataset and Benchmark of
                Bottlenose Dolphin Vocalizations
              </a>{' '}
              — Mustun, Semenzin et al., 2026.
            </li>
            <li>
              <Link className="link" href="/lab/signature-whistle-benchmark/">
                The signature-whistle benchmark design
              </Link>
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
