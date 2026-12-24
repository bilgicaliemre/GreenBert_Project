# Structure check against real writing (DEVLOG section 29)

- `feats.py`: rates per 1,000 words (softening words, questions, "-ing" clauses, "and" pairs, passives and others),
  sentence and paragraph lengths. Regular expressions, no parser.
- `m2.py`: loads the human texts. Student essays: independent-task essays in the validation split of PERSUADE 2.0
  (Hugging Face `nlpatunt/D_persuade_2`). Admitted essays: a college's published examples, classes of 2018 and 2022.
  Neither is stored here.
- `boot.py`: how often random human samples of the same size fall as low as the skill.
- `pack.py`, `unblind.py`: blind pairs with the order swapped between judges, and a pile that mixes in human texts.
- `editcheck.py`: share of a writer's words, questions and small words that survive an edit.

Paths point to the session that ran them; change them to rerun. Generated test texts: `eval/out/v14.4_test/` (P plain,
A v14.3, B and C candidates), briefs in `eval/briefs_v14.4/`, scores in `eval/results/v14.4_not_shipped/`.
