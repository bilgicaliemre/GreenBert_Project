"""The benchmark script must read every label and reproduce the logged counts."""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

import eval_benchmark as eb  # noqa: E402


def test_label_counts_match_the_decision_log():
    r = eb.evaluate()
    counts = {name: (sum(v), len(v)) for name, v in r["labels"].items()}
    assert counts == {"A": (23, 32), "B": (30, 40), "rejected": (6, 100)}


def test_weighted_counts_add_up():
    p = eb.evaluate()["point"]
    assert abs(p["TP"] + p["FP"] - 583) < 1e-9
    assert abs(p["FN"] + p["TN"] - 1535) < 1e-9
