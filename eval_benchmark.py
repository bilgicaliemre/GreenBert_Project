#!/usr/bin/env python3
"""
eval_benchmark.py  --  WP4 claim-detection scores from the human benchmark.

Reads the three human-labelled files and prints precision, recall and F1 for
Rule Engine v4 on the Unilever report, with 95% intervals.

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
import random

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


def bootstrap(labels: dict[str, list[bool]], draws: int = 10000, seed: int = 2026) -> dict[str, tuple[float, float]]:
    """95% percentile intervals: resample each stratum with replacement."""
    rng = random.Random(seed)
    results: dict[str, list[float]] = {"precision": [], "recall": [], "f1": []}
    for _ in range(draws):
        rates = {}
        for name, values in labels.items():
            sample = rng.choices(values, k=len(values))
            rates[name] = sum(sample) / len(sample)
        s = scores(rates["A"], rates["B"], rates["rejected"])
        for key in results:
            results[key].append(s[key])
    out = {}
    for key, values in results.items():
        values.sort()
        out[key] = (values[int(0.025 * draws)], values[int(0.975 * draws) - 1])
    return out


def evaluate() -> dict:
    """Everything the report needs, as a dict (the website/report can call this)."""
    labels = {name: read_labels(filename) for name, (filename, _) in STRATA.items()}
    rates = {name: sum(v) / len(v) for name, v in labels.items()}
    return {
        "labels": labels,
        "rates": rates,
        "point": scores(rates["A"], rates["B"], rates["rejected"]),
        "intervals": bootstrap(labels),
    }


def main() -> int:
    r = evaluate()
    print("Human benchmark, Unilever sustainability statement, Rule Engine v4\n")
    print(f"{'stratum':<10}{'labelled':>9}{'real claims':>13}{'rate':>8}   95% interval (Wilson)")
    for name, values in r["labels"].items():
        k, n = sum(values), len(values)
        lo, hi = wilson(k, n)
        print(f"{name:<10}{n:>9}{k:>13}{k / n:>8.1%}   {lo:.1%} to {hi:.1%}")
    p = r["point"]
    print(f"\nWeighted counts:  TP {p['TP']:.1f}   FP {p['FP']:.1f}   FN {p['FN']:.1f}   TN {p['TN']:.1f}\n")
    for key in ("precision", "recall", "f1"):
        lo, hi = r["intervals"][key]
        print(f"{key:<10}{p[key]:>7.1%}   95% interval {lo:.1%} to {hi:.1%}")
    print("\nIntervals: stratified bootstrap, 10,000 draws, seed 2026.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
