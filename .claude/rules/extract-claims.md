---
paths:
  - "extract_claims.py"
  - "eval_benchmark.py"
  - "tests/**"
  - "Data/claims/**"
  - "Data/unilever_*"
---

# Rule engine (extract_claims.py)

The engine is frozen at v4 (design_decisions.md #24, NOTE 15). The human benchmark was sampled from
its output, so a change to that output invalidates the benchmark. `tests/test_engine_frozen.py`
enforces this and a hook runs it after every edit to the file. New detection ideas go to the
learning-based stages (WP5 TF-IDF, WP6 BERT), not into new rules.

## Conventions (decided with Ali; not open for re-discussion)
- Engine is at **v4 final** (v4.3: + header stripping, NOTE 13). Gate = ESG TOPIC word (E ∪ S ∪ G vocab, widened in v4.1) + (ACTION verb incl. first-person/past forms OR hard quantity incl. count units). Noisy bare stems were pruned by audit yield (NOTE 12); do not re-add "purchas"/"process"/"support"/"compl" as bare stems.
  Topic-only sentence = description, dropped. Section headers glued to sentences are STRIPPED, pure headers dropped ("header"). Then non-claim filters (reason recorded): boilerplate,
  reference_dense, navigation, broken_fragment (v4-A, NLTK POS verb check), iro_register (v4-C),
  policy_content (v4-B), governance_role, activity_report (+soft list, v4-E), methodology (+v4-D,
  self-reference positional rule), general_statement, risk_description (+v4-C).
- ESG_Type CLASSIFIED E/S/G by keyword dominance; STRONG_GOV terms win ties; ENV_POLYSEMY ("working
  environment") -> S; "nature of" excluded. Claim_Type: verb/modal future markers -> Future Promise;
  noun markers (target/goal/pledge/plan) only without an achievement verb; hard quantity (not a
  parameter number, v4-F) -> Strong; else Vague. Evidence is INDEPENDENT (achieved perf. quantity ->
  Yes; standard/assurance cite or projected quantity -> Partial; else No). Risk_Signal from RISK_MATRIX.
- Every run also writes `<name>_nonclaims.tsv` (all rejected sentences + Drop_Reason) for recall audits.
- Annotation rulings (guideline): company-performed advocacy = claim (Vague); pure opinion, scenario
  descriptions, method numbers, tool usage, policy bullets = non-claims; PSP/COBP-type governance
  mechanisms = G claims; page context allowed when a sentence is ambiguous alone.
- Benchmarks: dev 26 (in-sample 92%), manual 100 on Unilever v3 = 67%, audits: v3 33% / v4.0 39% / v4 final 44% precision;
  recall (via non-claims file, 1,767 sentences audited) v4.0 48% -> v4 final 73%. All in-sample; teacher's fresh review pending.
- KEY INSIGHT unchanged: keywords hit a semantic ceiling; residual errors motivate the BERT stage.
