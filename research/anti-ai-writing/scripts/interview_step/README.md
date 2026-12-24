# Interview step test (DEVLOG section 30)

- `generate_round2.js`: workflow that writes the fact sheets, runs both skill versions, and lets a simulated person answer.
- `pack.py`, `packfacts.py` (round 1), `pack2.py`, `packfacts2.py` (round 2): blind pairs with the order swapped between judges, a pile with
  real texts, and the fact-check files. `judge.js`: the judging workflow. `unblind.py`: scores.

Paths point to the session that ran them. Requests and fact sheets (fictional people): `eval/briefs_interview/`. Texts and chats:
`eval/out/interview_step/` (A v14.3, N candidate, P plain). Scores: `eval/results/interview_step/`. The real texts are not stored here.
