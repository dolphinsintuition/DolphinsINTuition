"""Signature-whistle type classification baselines and open-set arm (OpenWhistle).

Arm 1, closed set (unbalanced config by default):
  majority class, then one logistic regression on F0-contour + duration features.
  Trained on the official train split, scored on the official test split.

Arm 2, open set, leave-one-individual-out:
  for each named signature-whistle type, drop it from train, treat its test
  clips as "unknown", accept a clip when its max softmax probability is at or
  above a threshold set so that 5% of known validation clips are rejected.

Confidence intervals resample RECORDING SESSIONS (cluster bootstrap), not clips.
Labels are signature-whistle types, not verified producer identities.

Run:  python -m src.models.data.openwhistle.baselines --config unbalanced --out results.json
"""

from __future__ import annotations

import argparse
import json
from pathlib import Path

import numpy as np
import pandas as pd
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import confusion_matrix, roc_auc_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

from .data import FEATURE_NAMES, LABELS, load_config

B_BOOT = 2000
SEED = 13933
FRR_TARGET = 0.05


def session_weights(sessions: np.ndarray, rng: np.random.Generator, b: int) -> np.ndarray:
    """Multinomial session-count matrix (b x S) for a cluster bootstrap."""
    n_sess = len(np.unique(sessions))
    return rng.multinomial(n_sess, np.full(n_sess, 1.0 / n_sess), size=b).astype(float)


def _session_codes(sessions: np.ndarray) -> tuple[np.ndarray, int]:
    uniq, codes = np.unique(sessions, return_inverse=True)
    return codes, len(uniq)


def _per_session_sum(values: np.ndarray, codes: np.ndarray, n_sess: int) -> np.ndarray:
    return np.bincount(codes, weights=values.astype(float), minlength=n_sess)


def bootstrap_accuracy_and_balanced(y, pred, sessions, classes, rng):
    """Point estimates and 95% cluster-bootstrap CIs for accuracy and balanced accuracy."""
    codes, s = _codes_for(sessions)
    correct = (y == pred).astype(float)
    n_s = _per_session_sum(np.ones_like(correct), codes, s)
    c_s = _per_session_sum(correct, codes, s)
    W = session_weights(sessions, rng, B_BOOT)
    acc_b = (W @ c_s) / (W @ n_s)

    per_class_b = []
    for c in classes:
        m = (y == c)
        nc_s = _per_session_sum(m.astype(float), codes, s)
        cc_s = _per_session_sum((m & (pred == c)).astype(float), codes, s)
        with np.errstate(invalid="ignore", divide="ignore"):
            per_class_b.append((W @ cc_s) / (W @ nc_s))
    per_class_b = np.vstack(per_class_b)  # classes x B
    bal_b = np.nanmean(per_class_b, axis=0)

    point_acc = correct.mean()
    point_bal = np.mean([(pred[y == c] == c).mean() for c in classes if (y == c).any()])
    return {
        "accuracy": _ci(point_acc, acc_b),
        "balanced_accuracy": _ci(point_bal, bal_b),
    }, bal_b, acc_b


def _codes_for(sessions):
    return _session_codes(np.asarray(sessions))


def _ci(point, boot):
    lo, hi = np.nanpercentile(boot, [2.5, 97.5])
    return {"estimate": float(point), "ci95": [float(lo), float(hi)]}


def per_class_recall(y, pred, classes, names):
    out = {}
    for c in classes:
        m = y == c
        out[names[c]] = {
            "n": int(m.sum()),
            "recall": float((pred[m] == c).mean()) if m.any() else None,
        }
    return out


def expected_calibration_error(conf, correct, bins=10):
    edges = np.linspace(0, 1, bins + 1)
    ece = 0.0
    for lo, hi in zip(edges[:-1], edges[1:]):
        m = (conf > lo) & (conf <= hi)
        if m.any():
            ece += m.mean() * abs(correct[m].mean() - conf[m].mean())
    return float(ece)


def closed_set_arm(splits, config):
    names = LABELS[config]
    tr, te = splits["train"], splits["test"]
    X_tr, y_tr = tr[FEATURE_NAMES].to_numpy(), tr["label"].to_numpy()
    X_te, y_te = te[FEATURE_NAMES].to_numpy(), te["label"].to_numpy()
    sess_te = te["session"].to_numpy()
    classes = sorted(names)
    rng = np.random.default_rng(SEED)

    majority = int(pd.Series(y_tr).value_counts().idxmax())
    pred_maj = np.full(len(y_te), majority)
    maj_stats, _, _ = bootstrap_accuracy_and_balanced(y_te, pred_maj, sess_te, classes, rng)

    lr = make_pipeline(StandardScaler(), LogisticRegression(max_iter=2000))
    lr.fit(X_tr, y_tr)
    proba = lr.predict_proba(X_te)
    pred_lr = lr.classes_[proba.argmax(axis=1)]
    lr_stats, bal_b, acc_b = bootstrap_accuracy_and_balanced(y_te, pred_lr, sess_te, classes, rng)

    # Difference in balanced accuracy vs majority (majority is constant, so use LR replicates).
    maj_bal = float(np.mean([(pred_maj[y_te == c] == c).mean() for c in classes if (y_te == c).any()]))
    diff_bal_point = lr_stats["balanced_accuracy"]["estimate"] - maj_bal
    diff_bal_ci = [float(np.nanpercentile(bal_b, 2.5) - maj_bal), float(np.nanpercentile(bal_b, 97.5) - maj_bal)]

    conf = proba.max(axis=1)
    correct = (pred_lr == y_te).astype(float)
    cm = confusion_matrix(y_te, pred_lr, labels=classes)
    return {
        "n_train": int(len(y_tr)), "n_test": int(len(y_te)),
        "sessions_train": int(tr["session"].nunique()), "sessions_test": int(te["session"].nunique()),
        "majority": {"class": names[majority], **maj_stats},
        "logistic_regression": {
            **lr_stats,
            "per_class_recall": per_class_recall(y_te, pred_lr, classes, names),
            "confusion_matrix": {"labels": [names[c] for c in classes], "counts": cm.tolist()},
            "calibration_ece": expected_calibration_error(conf, correct),
        },
        "balanced_accuracy_gain_vs_majority": {
            "estimate": float(diff_bal_point), "ci95": diff_bal_ci,
        },
    }


def open_set_arm(splits, config):
    names = LABELS[config]
    sw_classes = sorted(c for c, n in names.items() if n.startswith("SW_"))
    rng = np.random.default_rng(SEED + 1)
    folds = {}
    for held in sw_classes:
        tr = splits["train"][splits["train"]["label"] != held]
        va = splits["validation"]
        te = splits["test"]
        known_va = va[va["label"] != held]

        clf = make_pipeline(StandardScaler(), LogisticRegression(max_iter=2000))
        clf.fit(tr[FEATURE_NAMES].to_numpy(), tr["label"].to_numpy())

        thr = float(np.quantile(clf.predict_proba(known_va[FEATURE_NAMES].to_numpy()).max(axis=1), FRR_TARGET))

        proba_te = clf.predict_proba(te[FEATURE_NAMES].to_numpy()).max(axis=1)
        is_unknown = (te["label"] == held).to_numpy()
        accepted = proba_te >= thr
        far = float(accepted[is_unknown].mean()) if is_unknown.any() else None
        frr = float((~accepted[~is_unknown]).mean())

        # Cluster bootstrap over sessions of the unknown clips for the false-accept rate.
        unk_sess = te.loc[is_unknown, "session"].to_numpy()
        unk_acc = accepted[is_unknown].astype(float)
        far_ci = None
        if unk_sess.size:
            codes, s = _codes_for(unk_sess)
            n_s = _per_session_sum(np.ones_like(unk_acc), codes, s)
            a_s = _per_session_sum(unk_acc, codes, s)
            W = session_weights(unk_sess, rng, B_BOOT)
            boot = (W @ a_s) / (W @ n_s)
            far_ci = [float(np.nanpercentile(boot, 2.5)), float(np.nanpercentile(boot, 97.5))]

        auroc = None
        if is_unknown.any() and (~is_unknown).any():
            auroc = float(roc_auc_score(is_unknown.astype(int), -proba_te))

        folds[names[held]] = {
            "held_out_class": names[held],
            "n_unknown_test": int(is_unknown.sum()),
            "unknown_test_sessions": int(len(np.unique(unk_sess))) if unk_sess.size else 0,
            "n_known_test": int((~is_unknown).sum()),
            "threshold_maxprob": thr,
            "false_accept_rate_unknown": {"estimate": far, "ci95": far_ci},
            "false_reject_rate_known": frr,
            "auroc_known_vs_unknown": auroc,
        }

    fars = [f["false_accept_rate_unknown"]["estimate"] for f in folds.values() if f["false_accept_rate_unknown"]["estimate"] is not None]
    return {
        "design": "leave-one-individual-out; held-out SW type's test clips = unknown; threshold at 5% false-reject on known validation clips",
        "frr_target": FRR_TARGET,
        "folds": folds,
        "mean_false_accept_rate_unknown": float(np.mean(fars)) if fars else None,
        "mean_auroc_known_vs_unknown": float(np.mean([f["auroc_known_vs_unknown"] for f in folds.values() if f["auroc_known_vs_unknown"] is not None])),
    }


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--config", default="unbalanced", choices=sorted(LABELS))
    ap.add_argument("--out", default="results.json")
    args = ap.parse_args(argv)

    splits = load_config(args.config)
    result = {
        "config": args.config,
        "source": "dolphinteam/OpenWhistle-Classification-Finetuning (CC-BY-4.0)",
        "labels_note": "Classes are signature-whistle TYPES, not independently verified producer identities.",
        "splits_are": "official recording-session splits; sessions shared between splits = 0 (asserted)",
        "features": FEATURE_NAMES,
        "bootstrap": {"unit": "recording session", "replicates": B_BOOT, "seed": SEED},
        "split_counts": {s: int(len(df)) for s, df in splits.items()},
        "closed_set": closed_set_arm(splits, args.config),
        "open_set": open_set_arm(splits, args.config),
    }
    Path(args.out).write_text(json.dumps(result, indent=2))
    cs = result["closed_set"]
    print(f"test n={cs['n_test']} sessions={cs['sessions_test']}")
    print("majority acc", cs["majority"]["accuracy"], "bal", cs["majority"]["balanced_accuracy"])
    print("LR acc", cs["logistic_regression"]["accuracy"], "bal", cs["logistic_regression"]["balanced_accuracy"])
    print("open-set mean FAR", result["open_set"]["mean_false_accept_rate_unknown"])
    print("wrote", args.out)


if __name__ == "__main__":
    main()
