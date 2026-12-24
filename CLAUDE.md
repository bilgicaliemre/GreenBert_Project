# GreenBERT Project

Greenwashing detection pipeline for corporate ESG reports. Built in work packages (WPs).

## End goal (north star)
Final deliverable to impress reviewers: a **public website** where a user uploads an ESG report PDF
and gets back a greenwashing assessment **with explanation**. The Google Sheets / TSV step is a
dev-phase convenience only. Implication: build each stage as importable functions (logic separate
from file/CLI I/O) so the website can call them later.

## Where the current work lives (checked 2026-12-17)
This repository is BEHIND the real project. GitHub holds the state of about late September 2026
plus the anti-ai-writing research. The Keurig Dr Pepper benchmark, WP5 and WP6 files (label files,
`wp5_tfidf_experiment.py`, `wp6_kdp_comparison.py`, datasets, notebooks, result JSONs) are on Ali's
computer / Colab / Drive, not here. Before stating what is done, planned or missing, read the
current report in Drive, and never infer project status from this repository alone.
- **Live report (confirmed by Ali, 2026-12-17): Drive `MAIN REPORT WP5 DUPLICATE.docx`, id
  `1vrIwSVWqvgMTqVW6cXSV7lZEetIDtaZ1`** (WP1 to WP6). Download and read it before proposing any
  report edit. `*GreenBERT Project Report clean version` (id
  `1Z6gNWIrqClFcE5Z-uw098U7N6lfh6CoJy6Mev7PiJBU`, WP1 to WP4 plus TF-IDF) and `v3report.docx` are
  not the live copy. Drive reads cannot see his comments, so ask for those separately.
- Colab notebooks: Drive, titles starting `WP6_`.

## Check your work (run before saying something is done)
```bash
python3 -m pytest tests -q      # freeze guard for the v4 engine + benchmark figures (about 3 s)
python3 eval_benchmark.py       # WP4 Unilever figures, as in report Tables 4 to 6
```
- Report figures should come from a script's output, not hand arithmetic. Use the report's own
  methods (population weighting, 95% Wilson intervals) so numbers do not drift between copies.
- Environment trap: `extract_claims.py` falls back to a cruder sentence splitter, silently, when NLTK
  or its data is missing, and its output also changes between NLTK releases (pinned in
  requirements.txt). If the freeze test fails on an untouched engine, the environment is wrong.
  Cloud sessions install everything through `.claude/hooks/session-start.sh`.

## Current status (from the Drive report of 2026-12-14; re-check there)
- **Rule Engine v4: final and frozen**; WP4, WP5 and WP6 all evaluate the same engine. Unilever
  583 / Dr Pepper 218 claims. Conventions: `.claude/rules/extract-claims.md`.
- **WP4 done.** Unilever benchmark (172 sentences, stratified): precision 73%, recall 82%, F1 0.77.
  Keurig Dr Pepper held-out benchmark (150 sentences): precision 74%, recall 79%, F1 0.77.
  All benchmark labels by Ali; the second annotator (WP1 task only) labelled 12 headline claims.
- **WP5 done: TF-IDF + logistic regression** (train 172 Unilever, test 150 KDP): claim F1 0.463.
- **WP6 first BERT experiment done** (bert-base-uncased, same split): claim F1 0.595, against the
  engine's 0.771 on the same 150 sentences. Work on the public Environmental Claims dataset is in
  progress in Colab (`WP6_03_*`).
- WP numbering changed: WP5 = TF-IDF/LR, WP6 = BERT. Older log entries that say "WP5 = BERT" predate this.
- Still open per the report: context-window model, a separate sample reserved for independent
  evaluation, the LLM-audit write-up, metric stream, cross-modal comparison and score, website.

## How to run (claim extraction)
```bash
# one report:
python3 extract_claims.py Data/raw_pdfs/<report>.pdf Data/claims/<name>.tsv --company "..."
# every report in raw_pdfs (also what the VS Code ▶ Run button does):
python3 extract_claims.py
```

## Working agreement
- Dependencies: install on-demand (user granted authority). Keep requirements.txt updated.
- Writing: all prose (report, paper, emails, posts) goes through the `anti-ai-writing` skill; `research-paper` rules still win for the paper. Application essays (YYGS, Common App): coach by default; full drafts only when Ali asks (study drafts, he does not submit them). If a program's rules ban AI use in preparing essays, check with the program before drafting or coaching (one current application's committee confirmed by email that examples are fine if he writes every submitted word himself).
- Skill development: for every case, log what a plain Claude prompt returns vs the skill vs real human writing, and the difference a human reader would notice (`research/anti-ai-writing/LEDGER.md`; personal cases private). Benchmark against real pre-2022 human writing, not only model judges' preferences.
- Keep this file lean: it loads every turn. Decisions and conventions only. Anything that applies
  to one file or folder goes in `.claude/rules/` with a `paths:` header so it loads only when needed.
- User is a HS student, less CLI-experienced: numbered steps, no jargon, verify before asserting, and
  show concrete examples/drafts rather than asking abstract design questions.
- Ali decides how he wants help. Asked for code: write the code. Asked for an explanation: explain.
  Do not add teaching steps, quizzes or "try it first" prompts he did not ask for.
- New code that produces a number or a table ships with a test or a check command in the same change.

## Standing reminders (Claude: act on these)
- **Decision log**: append every notable design decision + rationale to `paper/design_decisions.md`
  (via the `research-paper` skill). It feeds the academic paper and survives compaction.
- **Paper sources**: Related Work is already drafted. Manuscripts and project notes live in Ali's
  Google Drive (see "Where the current work lives"). Read the current Drive version before drafting
  or proposing edits to any section; never advise from an earlier copy or assume a section is missing.
- **Skills**: when a workflow repeats, create a skill in `.claude/skills/` instead of re-typing steps.
- **Context hygiene**: I can't run /clear or /compact. Tell the user when to: at a change of topic,
  or after two failed attempts at the same fix (a fresh session with a better prompt beats a third try).
