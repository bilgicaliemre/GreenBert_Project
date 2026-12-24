"""Freeze guard for Rule Engine v4.

The engine is frozen (design_decisions.md #24, NOTE 15): the human benchmark was
sampled from its output, so that output must not move. These tests re-run the
engine on the two evaluation reports and require byte-identical tables.

A failure means one of two things:
  * extract_claims.py was changed, or
  * the environment differs (NLTK version, or NLTK data missing so the engine
    fell back to its crude sentence splitter without saying so).

Run:  python3 -m pytest tests -q
"""
import os
import sys

import pytest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)

import extract_claims as ec  # noqa: E402

REPORTS = [
    ("unilever-sustainability-statement.pdf", "unilever_claims", "Unilever"),
    ("2024-impact-report.pdf", "drpepper_claims", "Keurig Dr Pepper"),
]


def test_nltk_data_present():
    """Without this data the engine silently uses a regex splitter and a fake
    POS tagger, and its output changes (Unilever: 589 claims instead of 583)."""
    import nltk
    missing = []
    for path in ("tokenizers/punkt_tab", "taggers/averaged_perceptron_tagger_eng"):
        try:
            nltk.data.find(path)
        except LookupError:
            missing.append(path)
    assert not missing, (
        f"NLTK data missing: {missing}. Run: python3 -c \"import nltk; "
        "[nltk.download(r) for r in ('punkt','punkt_tab','averaged_perceptron_tagger_eng')]\""
    )


def _first_difference(got: str, want: str) -> str:
    g, w = got.splitlines(), want.splitlines()
    for i, (a, b) in enumerate(zip(g, w), start=1):
        if a != b:
            return f"line {i}:\n  now:    {a[:200]}\n  frozen: {b[:200]}"
    return f"row count differs: now {len(g) - 1}, frozen {len(w) - 1}"


@pytest.mark.parametrize("pdf,name,company", REPORTS)
def test_output_matches_frozen_tables(pdf, name, company, tmp_path):
    pages = ec.get_pages_text(os.path.join(ROOT, "Data", "raw_pdfs", pdf))
    rejected: list[dict] = []
    rows = ec.extract_claims(pages, company, {}, rejected)

    produced = {
        f"{name}.tsv": (rows, None),
        f"{name}_nonclaims.tsv": (rejected, ["Company", "Page", "Sentence", "Drop_Reason"]),
    }
    for filename, (table, fields) in produced.items():
        out = tmp_path / filename
        ec.write_table(table, str(out), fields=fields)
        got = out.read_text(encoding="utf-8")
        with open(os.path.join(ROOT, "Data", "claims", filename), encoding="utf-8") as f:
            want = f.read()
        assert got == want, f"{filename} no longer matches the frozen v4 output; {_first_difference(got, want)}"
