"""Load the OpenWhistle classification dataset and build per-clip features.

Source: Hugging Face dataset dolphinteam/OpenWhistle-Classification-Finetuning
(CC-BY-4.0). Only the non-audio columns are read, so the parquet reader pulls
the small F0 columns and skips the audio bytes.

Labels are signature-whistle TYPES (named after individuals in the dataset),
not independently verified producer identities.

The official `name` column is the recording session. Splits are the official
recording-session splits; this module never splits by clip.
"""

from __future__ import annotations

import numpy as np
import pandas as pd
import pyarrow.parquet as pq
from huggingface_hub import HfFileSystem

REPO = "datasets/dolphinteam/OpenWhistle-Classification-Finetuning"
SPLITS = ("train", "validation", "test")

# Label ids from the dataset card (dataset_info.features.label.class_label.names).
LABELS = {
    "unbalanced": {
        0: "NSW_3", 1: "NSW_2", 2: "NSW_1", 3: "SW_Dana", 4: "SW_Luna",
        5: "SW_Nana", 6: "SW_Neo", 7: "SW_Nikita", 8: "SW_Shy", 9: "SW_Yosefa",
    },
    "balanced": {
        0: "NSW_1", 1: "SW_Luna", 2: "SW_Nana", 3: "SW_Neo", 4: "SW_Nikita", 5: "SW_Yosefa",
    },
}

# Columns read from the parquet. `audio`, `f0_spectrogram`, `snr_db` and
# `recording_duration` are deliberately not used as model inputs (see README).
READ_COLUMNS = ["label", "name", "duration", "f0_hz", "f0_ok"]

FEATURE_NAMES = [
    "duration_s", "log_duration", "voiced_fraction", "n_frames",
    "log2_f0_median", "log2_f0_mean", "log2_f0_std", "log2_f0_min", "log2_f0_max",
    "log2_f0_p10", "log2_f0_p90", "range_octaves", "log2_f0_first", "log2_f0_last",
    "slope_octaves_per_s", "mean_abs_step_octaves",
]


def contour_features(f0_hz, duration: float) -> np.ndarray:
    """Summarise one F0 contour and its duration into a fixed-length vector.

    Unvoiced or invalid frames (NaN, zero, negative) are dropped. A clip with no
    voiced frames gets zeros for the contour statistics and voiced_fraction 0,
    so the model can see that the contour was empty.
    """
    f0 = np.asarray(f0_hz, dtype=float)
    dur = max(float(duration), 1e-3)
    n_frames = f0.size
    voiced = f0[np.isfinite(f0) & (f0 > 0)]
    vf = voiced.size / n_frames if n_frames else 0.0
    if voiced.size == 0:
        stats = np.zeros(len(FEATURE_NAMES) - 4)
        return np.concatenate([[dur, np.log(dur), 0.0, float(n_frames)], stats])
    lf = np.log2(voiced)
    steps = np.abs(np.diff(lf)).mean() if lf.size > 1 else 0.0
    first, last = lf[0], lf[-1]
    stats = np.array([
        np.median(lf), lf.mean(), lf.std(), lf.min(), lf.max(),
        np.percentile(lf, 10), np.percentile(lf, 90), lf.max() - lf.min(),
        first, last, (last - first) / dur, steps,
    ])
    return np.concatenate([[dur, np.log(dur), vf, float(n_frames)], stats])


def _split_files(config: str, split: str) -> list[str]:
    fs = HfFileSystem()
    return sorted(fs.glob(f"{REPO}/{config}/{split}-*.parquet"))


def load_split(config: str, split: str) -> pd.DataFrame:
    """Return one split as a DataFrame with label, session, features and f0_ok."""
    fs = HfFileSystem()
    frames = []
    for path in _split_files(config, split):
        with fs.open(path, "rb") as f:
            table = pq.ParquetFile(f).read(columns=READ_COLUMNS)
        frames.append(table.to_pandas())
    df = pd.concat(frames, ignore_index=True)
    feats = np.vstack([contour_features(h, d) for h, d in zip(df["f0_hz"], df["duration"])])
    out = pd.DataFrame(feats, columns=FEATURE_NAMES)
    out["label"] = df["label"].astype(int).to_numpy()
    out["session"] = df["name"].astype(str).to_numpy()
    out["f0_ok"] = df["f0_ok"].astype(bool).to_numpy()
    out["class_name"] = out["label"].map(LABELS[config])
    return out


def load_config(config: str) -> dict[str, pd.DataFrame]:
    """Load all three official splits of one config and check session isolation."""
    if config not in LABELS:
        raise ValueError(f"unknown config {config!r}")
    splits = {s: load_split(config, s) for s in SPLITS}
    sessions = {s: set(df["session"]) for s, df in splits.items()}
    for a in SPLITS:
        for b in SPLITS:
            if a < b and sessions[a] & sessions[b]:
                raise AssertionError(f"sessions shared between {a} and {b}")
    return splits
