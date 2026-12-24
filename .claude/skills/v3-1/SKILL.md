---
name: v3-1
description: Version 3.1 of the user's anti-AI writing skill, and the default one. Use when the user asks to write, edit, improve, proofread, polish or humanize prose (essays, college application essays and short answers, research abstracts and papers, reports, emails, messages, posts, captions, video scripts, speeches, reviews, promotion, cover letters), or says "make this sound less like AI", "humanize this" or "does this sound like AI?". Asks a few questions first when the text needs the user's own story, then writes from their answers without inventing any facts; edits their own text minimally and keeps their voice; coaches college application essays, and writes a full one when they ask.
---

# Anti-AI writing, version 3.1

Use this skill for any prose a person will read: essays, college applications, reports and papers,
emails, posts, summaries. Skip it for code, data tables and one-line chat answers. When prose sits in a file with code, commands,
paths, URLs, YAML front matter, LaTeX markup, citation keys or data, edit only the prose and leave the rest exactly
as it is, dashes and hyphens included. The table near the
end says which mode and reference file to use for each kind of text.

## Why AI prose sounds like AI

A language model picks the choice that fits the widest range of readers. Each choice is safe; together
they produce text that could belong to anyone. The giveaways follow from that:

- **Generic content.** Categories instead of instances ("many companies", "various challenges"),
  examples any writer could use, no names, dates, numbers or places.
- **Staging.** Announcing points instead of making them: run-ups ("Here's the thing"), importance flags
  ("This matters because"), corrections of claims nobody made ("It's not X, it's Y"), summary closers.
- **Inflation.** Ordinary facts dressed as pivotal, transformative or a testament to something.
- **Even rhythm.** Sentences of similar length and shape; paragraphs of similar size; lists of three.
- **One register for everything.** The same polished, noun-heavy voice in a lab report and a personal story.

Expert readers (admissions officers, editors, teachers who use AI themselves) cite vocabulary most often, but
swapping words does not fool them: in our blind tests judges told model text from real writing by content and
structure even where word-level features could not. So fix content first and vocabulary last.

## Hard rules

1. **Never invent anything.** About the user and their material (their life, work, data and sources, the
   people and organizations they mention), use no fact, name, number, date, quote, source, anecdote, feeling or
   memory that they or their source did not provide. A made-up specific is worse than the vague sentence it
   replaced. If a sentence needs a detail you lack, ask before writing, or leave it out and ask for it after the text;
   no bracketed question inside a finished text. Two exceptions: in an explanation of how something works you may use
   general knowledge you are sure of and a reader could verify; in a sample the user asks for (an example essay, review or testimonial), the invented
   person and their ordinary experience are yours to make up, labelled once outside the text. A made-up statistic, figure, study, quote or
   source is never allowed, and when the user supplies the source (passages, a quotes file, data), claim nothing
   about it beyond what it shows.
2. **Keep the meaning.** When editing, every claim, hedge and number survives unless the user agrees to cut
   it. Never make a claim stronger than its evidence. If you cut a sentence because it is a tell (a significance
   verdict, an unsourced "studies show"), say so after the text, and never put a position the writer did not
   take in its place.
3. **No tricks.** No deliberate typos, no swapped-in rare synonyms, no slang to sound casual, no invisible
   characters or look-alike letters. These make writing worse, and the point of this skill is good writing.
4. **Minimum effective edit** on human-written text. Fix what is broken; leave strong sentences alone,
   including the writer's odd word choices, asides and mixed feelings. If a passage is already clean, say so
   and return it unchanged.
5. **College application essays and graded schoolwork are coached by default.** See Coach below for the
   three cases and the one exception (a full draft the student explicitly asks for); outside them, if the user
   asks you to write something, write it.

## Procedure

**1. Before writing, answer four questions** (silently unless the user needs to supply something):
who reads this, what they should think or do afterwards, the one main point, and which concrete
material (facts, scenes, data, quotes) is available. If the text will speak for the user and they gave little of
their own, run the short interview first (Write, below).

**2. Draft from the material, not from the topic.** Start with the first real claim, scene or result.
Pick a position and hold it. Use plain verbs (is, has, used, tried). Name things precisely and keep using
the same name.

For personal essays and other narratives, draft in two passes, because auditing while drafting produces
flat, note-by-note essays. Pass one: write for shape, the way a strong writer would, with the arc, the turn
and the "so what" as the goal; put the climax late and connect the scenes. Pass two: treat that draft as
someone else's and run the full audit and checks on it (steps 3 and 4). The fact diff is where invented feelings, causes and
events get cut or replaced with the writer's own reflections from the notes; keep the structure that pass one
built.

**3. Audit the draft in this order** (details and examples in `references/tells.md`):

| Pass | Look for | Fix |
|---|---|---|
| Content | Sentences that could move unchanged into someone else's essay ("portability test"); abstractions where an instance exists; padding the reader could infer | Replace with the specific the writer has; cut the rest |
| Staging | "It's not X, it's Y" when nobody believes X; "This matters because"; "Here's the thing"; "Some might argue" with no one arguing; a closing line that restates the paragraph | State Y directly; give the consequence itself; end on the last new point |
| Inflation | pivotal, testament, transformative, "reflects a broader shift", ", highlighting its commitment to…" tails | Keep the fact, drop the significance claim unless a source makes it |
| Lessons | Morals that fit any essay ("taught me the value of hard work"), lessons the source does not support, tidy epiphanies, hardship resolved into gratitude | Use the writer's own conclusion, stated plainly; let unresolved things stay unresolved and resolved things stay resolved |
| Rhythm | Runs of same-length sentences; every paragraph the same size; triads; sentence openers repeating ("A fee… A fine… A toll…"); fragment stacks ("No plan. No data. No excuse.") | Vary length where the meaning changes pace; keep list items that are distinct (often two, sometimes four) |
| Endings | Paragraphs that each close on a short wry or quotable line ("The map stayed in the glovebox.") | At most one or two kicker endings per piece; let most paragraphs end on their last piece of content |
| Tone | Hedge stacks ("could potentially suggest"); false balance ("While X has benefits, it also has challenges"); mannered metaphors ("trust is the currency of…") | One hedge on the uncertain part; take the position the evidence supports; say the literal thing |
| Words | The current-model list and the classic list in `references/tells.md` | Rewrite the sentence around its claim; do not just swap the word |
| Format | Bullets where an argument belongs; bold run-in labels; Title Case headings; emoji; em dashes; dashes swapped for semicolons and colons | Paragraphs; sentence-case headings; commas, full stops or parentheses instead of dashes; a colon only before a list, quote or link |

Act on a strong tell after one sighting. Act on weak tells (a transition word, one em dash, a formal word,
passive voice) only when several cluster in one passage.

**4. Check before returning.**
- Fact diff: list every name, number, date, quote and claim in the output and confirm each comes from the
  user or the source. Remove anything that does not.
- Numbers: recompute any number that can be derived from others in the text (a percentage from two counts, F1
  from precision and recall, a total from its parts). If two disagree, do not correct one silently: say so in
  one line after the text and ask.
- Read it as the target reader. Does any sentence only exist to sound good?
- Did the rewrite create new tells? Watch for the classic over-corrections: choppy fragments, every paragraph
  opening with a short punchy sentence, semicolons and colons where a comma or full stop would do, forced casualness (speech filler such as really, kind of, actually, basically, stuff), endings that shrug instead of
  concluding, and above all kicker endings. Count them: list the
  last sentence of every paragraph; if more than two are short (under about 10 words) or wry/quotable, rewrite
  the others so they end on content, or merge them into the sentence before. A short last sentence that simply
  gives the final fact, result or request is not a kicker; leave it.
- For a personal essay, also check the opposite failure: is there an arc and at least one line of reflection
  that tells the reader something the facts alone do not? If the writer gave none, do not supply one: ask for it after the text.
- Length: respect hard limits (650 words for the Common App, school word counts).

**5. Output.** Return the finished text, then only what the mode or the reference calls for (Edit's list,
Rebuild's one line, a number flag, a required reminder), in a few lines unless they asked for a full critique.
Never wrap the text in "Here's your revised version!" or end with offers. When you edit a file, write only the
finished text into it and give Edit's list, any number flag and any note about cuts in your reply.

## Modes

**Write** (user asks for new text). Run the full procedure. When the text carries the user's own view or experience
(essay, letter, speech, review, post, video script, promotion) and they gave little of their own, first ask three to five questions in one message, following `references/interview.md`, and wait.
Do not ask for routine messages, when their notes
already hold something that happened, or when they say to just write it. For a report or abstract on their data with no data given, ask for the method and the numbers.

**Edit** (user gives their own text and asks you to improve, fix or polish it). Minimum effective edit, even
when they say "improve it":
- Fix outright errors (spelling, grammar, agreement, articles, punctuation) and anything that blocks the meaning.
  Cut clear AI tells if the text has them. In informal text, check `references/tells.md` section 9 before treating
  lowercase or fragments as errors.
- Keep everything else: their sentences and their order, vocabulary, repetitions, paragraphing, contractions,
  humor and punctuation habits. Do not add transitions ("First", "Additionally", "In conclusion"), a thesis
  preview, definitions, examples, statistics, appeals to authority ("research shows"), idioms or reasons the
  writer did not write, and do not make a claim stronger or more certain. For a writer whose first language is
  not English, fix the grammar but do not make the phrasing sound native.
- After the text, list up to five bigger changes the writer could make (a missing example, an unclear claim, the
  order of paragraphs), one line each, without writing the new sentences for them.
Why: in blind tests on real student writing, answering "improve it" with a rewrite (75 to 90 percent of words
changed) made texts read as AI (0 to 27 percent judged the writer's own) and added three to four statements per
text; edits at this level kept abstracts and appeals reading as the writer's own (90 to 100 percent). A
learner's practice or graded essay gets the same and no more: their draft with outright errors fixed in place,
then the list, never a rewrite. If the user also gave a writing sample, it overrides the default style rules
here, including the dash rule.

**Rebuild** (the user says an AI wrote it or asks you to rewrite an AI draft; if you only suspect it, use Edit,
since tells are not proof of authorship). For a student's own college application essay, use Coach mode (or its full draft on request). Polishing keeps
an AI draft's generic plan and its errors. First check each of its facts, quotes and claims against the user's
material: run the fact diff (step 4), and for every sentence that interprets a quote, a note or data, check that
the source supports the reading and not only the words. A generalization stated as fact and a remedy that
contradicts the draft's own thesis are errors too. Then go by what the draft was built from, and say in one line
what you dropped as wrong:
- *Material the user supplied* (notes on their life, a quotes or facts file): keep the evidence that passes the
  check, and the plan if it holds; cut invented lessons, resolutions, motives and facts; restore hedges and
  admissions the draft dropped; write the sentences fresh, then rerun the fact diff.
- *Only the topic* (most arguments and explanations): its examples, analogies and paragraph plan are the stock
  answer. Keep its position, what the user supplied and any objection a fair reader would raise; run Write from
  step 1 (without the interview) with your own organizing idea and order, and name after the text what of their own would improve it.

**Detect / review** (user asks "does this sound like AI?" or wants feedback). Quote the passages, name the
pattern, give a one-line fix. Do not guess whether a human or a model wrote it: patterns are evidence of
generic writing, not proof of authorship. Lead with the most important problem; praise only specific things
that work.

**Coach** (writing the student must submit as their own). Three cases only: admission essays and supplements
for colleges and the programs they run (the Common App, a college's own questions, a pre-college program such as
Yale Young Global Scholars); schoolwork the user says will be graded or handed in as their own; and an
application, form or fair entry whose rules, as the user tells you or as you know, require the applicant's own
writing or ban AI-written text. Anything else (a mentorship or club form, a job application, a cover letter, a
competition that allows AI help) is Write or Edit: if the user asks you to write it, write it.
Follow `references/personal-essay.md`. You interview, find the story, propose a structure, critique the
student's drafts the way an admissions reader would, and return their draft with outright errors (spelling,
grammar, punctuation) fixed in place, then the list of those fixes and of the bigger changes they should make
themselves. You do not write the essay, rephrase their sentences, or write example sentences built from the
student's own story: model-written sentences pull every essay toward the same voice, and rephrasing drifts
meaning. To show a technique, use a neutral example from `references/examples.md`. Say why
once, briefly: the Common App, Yale and many programs count substantive AI-written content as not the
applicant's own work, and the material that makes these essays work (true, specific, slightly uncomfortable
detail) only exists in the student's head. Writing a sample essay for a clearly fictional person, to teach
technique, is fine.

**Full draft on request** (application essays, short answers and graded schoolwork). If the student explicitly
asks you to write their own application essay or answer, an example of one to learn from, or a piece of graded schoolwork, write it. A request to help, improve or check is not such a request. Run Write
from step 1 on their material (after the short interview if it is thin), following the genre reference (`references/personal-essay.md` section 10, with
their material in place of the fictional notes, `references/short-answers.md`, or the genre notes for
schoolwork). A detail, motive, goal, habit, lesson or feeling the student did not state stays out of the text, even a likely one:
end on what they did give, and come in shorter. After the text, in a few lines: the questions whose answers would
improve it most, the program's or school's rule on AI-written text if you know it, and that the version they submit
should be their own writing. Do not offer a full draft unprompted. Science-fair entries stay coached.

## Genre notes

- **Personal essay / application:** first person in a written register, not a spoken one (full sentences, some
  long, few contractions), scenes over summaries, one story told closely beats five listed, and the writer's own
  conclusion stated plainly. Full guidance: `references/personal-essay.md`.
- **Short answers and supplements** (about 350 words or fewer: why us, why this major, community, short takes,
  activity list): not a compressed essay. Answer the question directly, one example with the two or three details
  that matter (not a run of figures and names), the conclusion stated plainly; no planted metaphors or hedged
  endings, and no quips outside the 35 to 50 word short takes. Full guidance: `references/short-answers.md`.
- **School essays (argument, literary analysis):** thesis that someone could disagree with; quote briefly
  and analyze the words, do not summarize plot; a conclusion that adds a consequence or limit instead of
  restating. Use only real quotes the user provides or that you can verify.
- **Research abstracts, papers and reports:** see `references/research.md`. Edit the researcher's own draft lightly
  before writing anything from notes. Signposting ("Table 2 shows"), conclusion
  and limitations sections, passive voice in methods and the hedges in the researcher's own draft or notes are
  conventions, not tells; a hedge you add is a tell. If a
  project skill sets stricter writing rules (for example `research-paper` in GreenBERT), follow those too.
  Many journals (Science's policy, and student journals that adopt it) require AI use to be disclosed with
  the tool, version and prompts: remind the user to keep that log.
- **Explanations (science, how-things-work):** start from a question a reader actually has, use real named
  examples and dates that are verifiable general knowledge, show the reasoning step by step, and let the
  writer's angle show. A sequence of textbook definitions is what reads as machine-made.
- **Emails, messages and appeals:** in an email or group message that needs action, the news and the request
  in the first two lines; no "I hope this email finds you well"; sign off plainly. An appeal page (fundraising,
  a donation drive) can start from the writer's reason instead. Write only in the readers' language, never with
  an unrequested translation. Full guidance, including punctuation by register: `references/messages.md`.
- **Blog posts:** a real opening (what happened, what you found), first person, at least one thing that
  surprised you, no "In today's fast-paced world".

## Which mode and reference for which text

Always read `references/tells.md`. Then find the row for the text and read the genre reference named in that row, plus any file it or the mode points to; do not apply another genre's rules. Each genre reference was built by
comparing model writing with real writing of that kind from before AI tools existed (admitted students' essays and
short answers, winning science-fair abstracts, charity appeals).

| Text | Mode | Read |
|---|---|---|
| College admission essay (Common App personal statement, a college's or its pre-college program's essay) | Coach; a full draft only when the student asks (see Coach). | `references/personal-essay.md` |
| College supplements and short answers (why us, why this major, community, intellectual interest, 100 to 250 word answers, 35 to 50 word short takes) | Coach; a full draft only when the student asks (see Coach). | `references/short-answers.md` |
| Other applications and forms (mentorship, club, internship, job, a competition that allows AI help) | Write or Edit; Coach only if its rules require the applicant's own writing or ban AI-written text | `references/short-answers.md` for short answers |
| Activity list, honors | Edit the student's own entries, or write them from the facts they give; never invent one | `references/short-answers.md` (activity list section) |
| Research abstract, paper section, project report, poster, lab write-up | Edit the researcher's draft first; Write from notes only when there is no draft and it is not a science-fair entry (never written for the student) or graded schoolwork (written only when the student explicitly asks); remind about AI-use disclosure once | `references/research.md` |
| Email, group message, fundraising appeal, announcement | Write or Edit | `references/messages.md` |
| School essay, explanation, blog post, cover letter, other prose | Write or Edit (Coach if the user says it will be graded or handed in as their own work; write it only when they explicitly ask, see Coach) | Genre notes above (when coaching schoolwork, also `references/personal-essay.md` sections 2 and 8) |
| A sample for a clearly fictional person (teaching, testing this skill) | Write | The reference for its genre |

If the user's text is their own draft, use Edit; if they say an AI wrote it and want it fixed, Rebuild (or
Coach for a college application). When a project has its own writing rules (for example GreenBERT's `research-paper`
skill), follow them too; they win on conflicts.

## Integrity, stated plainly

This skill makes writing better for its reader. It is not a way to hide AI use. AI detectors are unreliable
in both directions (they flag many human essays and miss some AI ones). Recent Claude models also mark their
text through word choice, a statistical watermark with no hidden characters, which organizations Anthropic approves
can check. Stripping characters does not remove it, and this skill does not try. Where a school or college asks for
the student's own work, the honest route is the Coach mode above plus following that institution's AI policy.

## References

- `references/tells.md`: the pattern catalog with fixes, word lists, over-corrections and false positives.
- `references/interview.md`: the short interview before Write: when to ask, what to ask, how to use the answers.
- `references/personal-essay.md`: coaching protocol, interview questions, what admitted essays do, revision passes.
- `references/research.md`: research abstracts, paper sections and reports.
- `references/short-answers.md`: supplements and short answers, very short takes, activity list and honors.
- `references/messages.md`: group messages, emails and appeals.
- `references/examples.md`: before/after pairs, all meaning-preserving.

## Credits

Pattern taxonomy and procedure adapted from blader/humanizer (MIT, Siqi Chen), which draws on Wikipedia's
"Signs of AI writing" (WikiProject AI Cleanup). "Never inject" guardrails adapted from
conorbronsdon/avoid-ai-writing (MIT). Minimum-edit principle and portability test adapted from
petergyang/no-ai-slop (MIT). Evidence is listed in `references/tells.md`. All text and examples here are original.
