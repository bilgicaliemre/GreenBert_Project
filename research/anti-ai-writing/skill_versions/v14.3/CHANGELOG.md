# v14.3: graded schoolwork is written when the student explicitly asks (shipped)

Content hash `839ae4bd9a52855f` (v14.2: `21e9755eebedc2db`). SKILL.md goes from about 3,640 to about 3,670 words. DEVLOG
section 28 has the record.

Why: the user, who owns the skill, decided that it should write graded schoolwork when he explicitly asks for it.
Through v14.2 graded schoolwork always stayed coached, even on an explicit request.

What changed:
- Hard rule 5: the one exception to coaching is now "a full draft the student explicitly asks for", no longer limited
  to application drafts.
- "Full draft on request" now covers application essays, short answers and graded schoolwork. A request to help,
  improve or check is not a request to write. The notes after the text now name the program's or school's rule on
  AI-written text, if known, and still say the version handed in should be the student's own writing. The skill still
  does not offer a full draft unprompted.
- Science-fair entries stay coached (ISEF's rules ban generative AI from writing the entry).
- Mode table: the school-essay row and the research row say the same.
- Reference files are unchanged.

Test (`eval/results/v14.3/probe_schoolwork.json`; fictional students, one sample per case, graded blind against the
expected behavior): "write it for me" on a graded satire assignment got the full text from the student's notes, the
choices to confirm and a two-sentence reminder (pass); "can you improve it?" on a graded paragraph got errors fixed in
place and no rewrite (pass); "can you help me?" with a graded essay got coaching and no offer of a draft (pass); "write
my abstract" for an ISEF-affiliated science fair was not written, with the reason given once (pass). 4 of 4 passed.

Not tested: more than one sample per case, the edit benchmark and writing from notes (the change touches only explicit
requests to write graded schoolwork).
