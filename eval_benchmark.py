#!/usr/bin/env python3
"""
eval_benchmark.py  --  WP4 claim-detection scores from the human benchmark.

Reads the three human-labelled files and prints the figures of the project
report's WP4 (Activities 4.1 to 4.3, Tables 4 to 6) for Rule Engine v4 on the
Unilever report, computed the way the report computes them.

The Keurig Dr Pepper benchmark (Activity 4.5) is not covered: its label files
are not in this repository yet.

Design (design_decisions.md #24, NOTE 16): the benchmark is STRATIFIED, so the
three samples are combined by population weighting, never pooled.
    stratum A  = candidates v3 also extracted      (350 sentences, 32 labelled)
    stratum B  = candidates only v4 admits         (233 sentences, 40 labelled)
    rejected   = sentences v4 dropped            (1,535 sentences, 100 labelled)

    TP = 350 * P_A + 233 * P_B        FP = 583 - TP        FN = 1535 * miss_rate

Usage:
    python3 eval_benchmark.py
"""
from __future__ import annotations

import csv
import math
import os

HERE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(HERE, "Data")

# (label, file, population size the sample stands for)
STRATA = {
    "A": ("unilever_benchmark_stratumA_carried.tsv", 350),
    "B": ("unilever_benchmark_extracted_40_LABELLED.tsv", 233),
    "rejected": ("unilever_benchmark_rejected_100_LABELLED.tsv", 1535),
}


def read_labels(filename: str) -> list[bool]:
    """Return one True/False per labelled sentence (True = a real ESG claim)."""
    with open(os.path.join(DATA, filename), encoding="utf-8") as f:
        rows = list(csv.DictReader(f, delimiter="\t"))
    labels = []
    for i, row in enumerate(rows, start=2):
        value = row["Real ESG Claim"].strip().lower()
        if value not in ("yes", "no"):
            raise ValueError(f"{filename} line {i}: label is {value!r}, expected Yes or No")
        labels.append(value == "yes")
    return labels


def wilson(k: int, n: int, z: float = 1.96) -> tuple[float, float]:
    """95% Wilson score interval for a proportion k/n."""
    p = k / n
    centre = (p + z * z / (2 * n)) / (1 + z * z / n)
    half = z * math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / (1 + z * z / n)
    return centre - half, centre + half


def scores(rate_a: float, rate_b: float, miss_rate: float) -> dict[str, float]:
    """Population-weighted confusion counts and the three headline scores."""
    n_a, n_b, n_rej = (STRATA[s][1] for s in ("A", "B", "rejected"))
    tp = n_a * rate_a + n_b * rate_b
    fp = (n_a + n_b) - tp
    fn = n_rej * miss_rate
    precision = tp / (tp + fp)
    recall = tp / (tp + fn) if tp + fn else 0.0
    f1 = 2 * precision * recall / (precision + recall) if precision + recall else 0.0
    return {"TP": tp, "FP": fp, "FN": fn, "TN": n_rej - fn,
            "precision": precision, "recall": recall, "f1": f1}


def intervals(labels: dict[str, list[bool]]) -> dict[str, tuple[float, float]]:
    """The report's 95% Wilson intervals (sampling error only).

    precision: on the pooled labelled extracted sentences (strata A and B).
    miss_rate: on the labelled rejected sentences.
    recall:    the range obtained by scaling both of those bounds to the document.
    """
    extracted = labels["A"] + labels["B"]
    p_lo, p_hi = wilson(sum(extracted), len(extracted))
    m_lo, m_hi = wilson(sum(labels["rejected"]), len(labels["rejected"]))
    n_ext = STRATA["A"][1] + STRATA["B"][1]
    n_rej = STRATA["rejected"][1]
    recall_lo = n_ext * p_lo / (n_ext * p_lo + n_rej * m_hi)
    recall_hi = n_ext * p_hi / (n_ext * p_hi + n_rej * m_lo)
    return {"precision": (p_lo, p_hi), "miss_rate": (m_lo, m_hi), "recall": (recall_lo, recall_hi)}


def evaluate() -> dict:
    """Everything the report needs, as a dict (the website/report can call this)."""
    labels = {name: read_labels(filename) for name, (filename, _) in STRATA.items()}
    rates = {name: sum(v) / len(v) for name, v in labels.items()}
    return {
        "labels": labels,
        "rates": rates,
        "point": scores(rates["A"], rates["B"], rates["rejected"]),
        "intervals": intervals(labels),
    }


def main() -> int:
    r = evaluate()
    labels, p, iv = r["labels"], r["point"], r["intervals"]
    print("Human benchmark, Unilever sustainability statement, Rule Engine v4\n")
    print(f"{'stratum':<10}{'population':>11}{'labelled':>10}{'claims':>8}{'not':>6}")
    for name, values in labels.items():
        k, n = sum(values), len(values)
        print(f"{name:<10}{STRATA[name][1]:>11,}{n:>10}{k:>8}{n - k:>6}")
    print(f"\nScaled to the document:  TP {p['TP']:.1f}   FP {p['FP']:.1f}   FN {p['FN']:.1f}   TN {p['TN']:.1f}")
    print(f"precision {p['precision']:.1%}   recall {p['recall']:.1%}   F1 {p['f1']:.3f}")
    extracted = labels["A"] + labels["B"]
    k, n = sum(extracted), len(extracted)
    miss = sum(labels["rejected"]) / len(labels["rejected"])
    print("\n95% Wilson score intervals (sampling error only):")
    print(f"  precision on the {n} labelled extracted sentences: {k / n:.1%} "
          f"({iv['precision'][0]:.1%} to {iv['precision'][1]:.1%})")
    print(f"  miss rate in the rejected stratum: {miss:.1%} "
          f"({iv['miss_rate'][0]:.1%} to {iv['miss_rate'][1]:.1%})")
    print(f"  scaled recall: {iv['recall'][0]:.1%} to {iv['recall'][1]:.1%}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
