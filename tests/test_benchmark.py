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


def test_figures_match_the_project_report():
    """WP4 Tables 5 and 6 and the interval sentence, as printed in the report."""
    r = eb.evaluate()
    p, iv = r["point"], r["intervals"]
    assert [round(p[k]) for k in ("TP", "FP", "FN", "TN")] == [426, 157, 92, 1443]
    assert (round(p["precision"] * 100), round(p["recall"] * 100), round(p["f1"], 2)) == (73, 82, 0.77)
    pct = lambda pair: tuple(round(x * 100) for x in pair)
    assert pct(iv["precision"]) == (62, 82)
    assert pct(iv["miss_rate"]) == (3, 12)
    # The report gives the recall range as "roughly 65% and 92%"; the script's exact
    # values are 65.5% and 91.8%.
    assert abs(iv["recall"][0] - 0.65) < 0.01 and abs(iv["recall"][1] - 0.92) < 0.01
