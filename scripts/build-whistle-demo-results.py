#!/usr/bin/env python3
"""DIC-14260 Stage 3 — consolidate the six openwhistle-infer artifacts into one JSON.

This script never runs the model and never changes the probe. It copies the
outputs of the existing `openwhistle-infer` GitHub Actions workflow (research
repo dolphinsintuition/dolphin-intuition) for the six selected test clips into
the results file used by /lab/whistle-demo/.

Expected inputs (produced by `gh run download <run-id> --name openwhistle-infer-result`):
  <raw-dir>/raw-test-<index>/infer.json    for index in 5, 340, 3, 80, 447, 25
  --runs        JSON mapping "<index>" -> {"run_id": ...}
  --clips-meta  JSON mapping "<index>" -> {"true_label": ...} from the dataset
  --clips-dir   directory containing test-<index>.wav (for SHA-256 only)

Example:
  python3 scripts/build-whistle-demo-results.py \
    --raw-dir work/dic14260-stage3/results \
    --runs work/dic14260-stage3/results/runs.json \
    --clips-meta work/dic14260-stage3/results/clips-meta.json \
    --clips-dir work/dic14260-stage3/clips \
    --out-site src/app/lab/whistle-demo/results.json \
    --out-work work/dic14260-stage3/results.json
"""
import argparse
import hashlib
import json
from datetime import datetime, timedelta, timezone

ORDER = [5, 340, 3, 80, 447, 25]
EXAMPLE = {
    5: ("strong", "Strong: correct with very high confidence."),
    340: ("strong", "Strong: correct with very high confidence."),
    3: ("weak", "Weak: correct, but only just ahead of the runner-up; this is the known weakest class."),
    80: ("weak", "Weak: correct, but confidence is low."),
    447: ("wrong", "Wrong: confidently wrong."),
    25: ("wrong", "Wrong: low-confidence miss."),
}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--raw-dir", required=True)
    ap.add_argument("--runs", required=True)
    ap.add_argument("--clips-meta", required=True)
    ap.add_argument("--clips-dir", required=True)
    ap.add_argument("--out-site", required=True)
    ap.add_argument("--out-work", default=None)
    args = ap.parse_args()

    runs = json.load(open(args.runs))
    meta = json.load(open(args.clips_meta))
    hkt = timezone(timedelta(hours=8))
    now = datetime.now(hkt).replace(microsecond=0)
    clips = []
    probe = None
    for pos, idx in enumerate(ORDER, start=1):
        d = json.load(open(f"{args.raw_dir}/raw-test-{idx}/infer.json"))
        assert d["split"] == "test" and d["index"] == idx
        assert d["true_label"] == meta[str(idx)]["true_label"]
        if probe is None:
            probe = d["probe"]
        assert d["probe"] == probe, "probe metadata differs between runs"
        run_id = runs[str(idx)]["run_id"]
        et, note = EXAMPLE[idx]
        wav = f"{args.clips_dir}/test-{idx}.wav"
        clips.append({
            "position": pos,
            "split": d["split"],
            "index": idx,
            "name": d["name"],
            "duration_seconds": round(float(d["duration"]), 4),
            "true_label": d["true_label"],
            "predicted_class": d["predicted_class"],
            "confidence": d["confidence"],
            "confidence_percent": f"{d['confidence'] * 100:.2f}%",
            "correct": d["predicted_class"] == d["true_label"],
            "probabilities": d["probabilities"],
            "example_type": et,
            "example_note": note,
            "audio_file": f"/lab/whistle-demo/test-{idx}.wav",
            "audio_sha256": hashlib.sha256(open(wav, "rb").read()).hexdigest(),
            "run_id": run_id,
            "run_url": f"https://github.com/dolphinsintuition/dolphin-intuition/actions/runs/{run_id}",
            "artifact": "openwhistle-infer-result/infer.json",
        })
    out = {
        "schema": "dolphins-intuition.openwhistle-gallery.v1",
        "generated_at_hkt": now.isoformat(),
        "dataset": {
            "name": "OpenWhistle Classification dataset",
            "repo": "dolphinteam/OpenWhistle-Classification-Finetuning",
            "config": "balanced",
            "split": "test",
            "url": "https://huggingface.co/datasets/dolphinteam/OpenWhistle-Classification-Finetuning",
            "paper": "https://arxiv.org/abs/2609.34839",
            "license": "CC BY 4.0",
            "license_url": "https://creativecommons.org/licenses/by/4.0/",
        },
        "probe": {
            "task": "DIC-14149",
            "name": "frozen OpenWhistle mean-pool probe",
            "encoder": "dolphinteam/OpenWhistle-Wav2Vec2.0",
            "pooling": "mean",
            "embedding_dim": 768,
            "classifier": "StandardScaler + LogisticRegression",
            "C": probe["C"],
            "seed": probe["seed"],
            "artifact": "analysis/artifacts/openwhistle_meanpool_probe.npz",
            "file": probe["file"],
            "note": "Frozen; not retrained or changed for this demo.",
        },
        "workflow": {
            "name": "openwhistle-infer",
            "file": ".github/workflows/openwhistle-infer.yml",
            "repo": "dolphinsintuition/dolphin-intuition",
            "triggered_at_hkt": "2027-01-02T19:44:00+08:00",
        },
        "class_names": ["NSW_1", "SW_Luna", "SW_Nana", "SW_Neo", "SW_Nikita", "SW_Yosefa"],
        "claim_boundary": "Signature-whistle type and model confidence only. No individual identification, no meaning, no translation.",
        "clips": clips,
    }
    paths = [args.out_site] + ([args.out_work] if args.out_work else [])
    for path in paths:
        with open(path, "w") as f:
            json.dump(out, f, indent=2)
            f.write("\n")
    print("wrote", len(clips), "clips; generated", out["generated_at_hkt"])
    for c in clips:
        print(c["position"], c["index"], c["true_label"], "->", c["predicted_class"],
              c["confidence_percent"], "correct" if c["correct"] else "WRONG")


if __name__ == "__main__":
    main()
