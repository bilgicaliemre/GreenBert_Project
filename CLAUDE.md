# GreenBERT Project

Greenwashing detection pipeline for corporate ESG reports. Built in work packages (WPs).

## End goal (north star)
Final deliverable to impress reviewers: a **public website** where a user uploads an ESG report PDF
and gets back a greenwashing assessment **with explanation**. The Google Sheets / TSV step is a
dev-phase convenience only. Implication: build each stage as importable functions (logic separate
from file/CLI I/O) so the website can call them later.

## Check your work (run before saying something is done)
```bash
python3 -m pytest tests -q      # freeze guard for the v4 engine + benchmark sanity (about 3 s)
python3 eval_benchmark.py       # WP4 precision / recall / F1 with 95% intervals
```
- A number goes into the report or paper only if a script in this repo prints it. No hand arithmetic.
- Environment trap: `extract_claims.py` falls back to a cruder sentence splitter, silently, when NLTK
  or its data is missing, and its output also changes between NLTK releases (pinned in
  requirements.txt). If the freeze test fails on an untouched engine, the environment is wrong.
  Cloud sessions install everything through `.claude/hooks/session-start.sh`.

## Current status
- **Rule Engine v4: final and frozen.** Unilever 583 / Dr Pepper 218 claims. Conventions and
  rulings: `.claude/rules/extract-claims.md` (read it before touching `extract_claims.py`,
  `eval_benchmark.py` or anything in `Data/claims/`).
- **Human benchmark (Unilever, stratified, 172 labelled sentences): labelling complete.**
  Precision 73.1% (61.7 to 83.5), recall 82.2% (71.1 to 93.6), F1 77.4% (68.4 to 85.6); one report,
  Ali's labels. Source: `eval_benchmark.py`, decision log #25.
- Earlier figures (dev 26 = 92% in-sample, manual 100 on v3 = 67%, LLM audits 33/39/44%) are
  development history; see the decision log before quoting any of them.
- `pdf_to_chunks.py` (BERT JSON chunker): built, not in use, reserved for WP5.
- Not started: BERT claim classification (WP5), quantitative-metric extraction, discrepancy → score, website.
- Key insight, unchanged: keyword rules hit a semantic ceiling; the residual errors motivate BERT.

## How to run (claim extraction)
```bash
# one report:
python3 extract_claims.py Data/raw_pdfs/<report>.pdf Data/claims/<name>.tsv --company "..."
# every report in raw_pdfs (also what the VS Code ▶ Run button does):
python3 extract_claims.py
```

## Working agreement
- Dependencies: install on-demand (user granted authority). Keep requirements.txt updated.
- Writing: all prose (report, paper, emails, posts) goes through the `anti-ai-writing` skill; `research-paper` rules still win for the paper. Application essays (YYGS, Common App): coach mode only, never ghostwrite.
- Skill development: for every case, log what a plain Claude prompt returns vs the skill vs real human writing, and the difference a human reader would notice (`research/anti-ai-writing/LEDGER.md`; personal cases private). Benchmark against real pre-2022 human writing, not only model judges' preferences.
- Keep this file lean: it loads every turn. Decisions and conventions only. Anything that applies
  to one file or folder goes in `.claude/rules/` with a `paths:` header so it loads only when needed.
- User is a HS student, less CLI-experienced: numbered steps, no jargon, verify before asserting, and
  show concrete examples/drafts rather than asking abstract design questions.
- Learning comes first. For ML concepts Ali has not built before (WP5 onward): explain the idea and
  let him predict or attempt the step before writing the code for him; when he asks for code only,
  give it, then ask him one question that checks he could change it himself. Reason: in controlled
  studies, learners who delegated the writing scored far lower afterwards than those who asked for
  explanations (decision log #25 lists the sources).
- New code that produces a number or a table ships with a test or a check command in the same change.

## Standing reminders (Claude: act on these)
- **Decision log**: append every notable design decision + rationale to `paper/design_decisions.md`
  (via the `research-paper` skill). It feeds the academic paper and survives compaction.
- **Paper sources**: Related Work is already drafted. The canonical manuscript + extensive project notes
  live in the user's Google Drive "GreenBert" project (accessible via the Drive MCP). Read those before
  drafting/writing any paper section; don't assume a section is missing.
- **Live project report = Drive `v3report.docx`, id `18LuN3-anayhhw43s6yasQm4wykSn_msZ`** (owner
  bilgic.aliemre@gmail.com). Ali edits it there continuously. Download and read the current
  version before proposing report edits; never advise from an earlier copy. The older
  `GreenBERT_Project_Report_v2.docx` (id 1GYQ4tb21eoR7lY5TqIiedEhysE0JL9sy) is superseded.
  Drive reads cannot see his comments, so ask for those separately.
- **Skills**: when a workflow repeats, create a skill in `.claude/skills/` instead of re-typing steps.
- **Context hygiene**: I can't run /clear or /compact. Tell the user when to: at a change of topic,
  or after two failed attempts at the same fix (a fresh session with a better prompt beats a third try).
