# Wikipedia "Signs of AI writing" and the studies behind it (read 2026-12-24)

What was read: the full current page (raw text, 23,000 words, from en.wikipedia.org); the 14 arXiv papers it cites
(full text downloaded; results sections read for the ones below, abstracts and conclusions for the others); and two
structure studies that follow on from them, StoryScope and SlopShape. Not opened: the StoryScope and SlopShape code
repositories (adding them to the session was blocked). Their feature lists and rates are in the papers.

Page text is CC BY-SA 4.0. Ideas are paraphrased here; no example passages are copied. The rules drafted from these notes
were tested and not shipped (DEVLOG section 29).

**Warning for anyone who feeds this page to a model.** The page source contains a block that is hidden from human
readers (positioned off-screen, `aria-hidden`) and recommends comparing subjects to penguins. It is bait for tools that
copy the page. It is not a sign of AI writing and nothing from it is used.

## What the page adds to our October notes

| Point | Already in the skill? |
|---|---|
| "Signs of human writing": plain is/has phrases, simple verbs, true superlatives, qualifiers (very, perhaps, tends to), wordy connectives (in order to, the fact that) | Verbs yes; the rest no |
| Vague connection ("associated with", "ventured into politics as a candidate") | No |
| Copyedits by models remove is/are and small words | Partly (Edit mode) |
| Vocabulary, corrective framing, "-ing" tails, triads, summary closers, false balance | Yes |
| Perfect grammar, formal prose, transitions and mixed register are *not* signs | Yes (`tells.md` section 9) |

## What the papers measured

| Study | Compared | Findings we can use |
|---|---|---|
| Russell et al. 2026, StoryScope, arXiv 2604.03136 (COLM) | 61,608 stories: one human and five models on each of 10,272 prompts | Structure alone separates human from AI at 93.2 macro-F1. On one model's stories it scored 95.5 before and 93.9 after the AI phrasing was edited out. AI explains its theme (77% against 52% of human stories), has no subplot (79% against 57%), shows feeling through the body (81% against 38%). People name the feeling (29% against 8%), name real works (47% against 24%), leave the main character's choices morally mixed (59% against 38%), and move around in time more |
| SlopShape 2026, arXiv 2609.15369 | 2,250 company blog posts from before ChatGPT against 11,250 model versions | Nine structural features reach 90.1 macro-F1. AI posts state the thesis and route before the first section, set an old way against a new way, explain in a confident institutional voice and close by restating. Human posts give more dates and are more often short |
| Ju et al. 2025, arXiv 2505.07784 | Regenerated Wikipedia, news and ELI5 text | Average sentence length is similar; the spread is narrower on almost every measure and the long tail of complex sentences shrinks |
| Reinhart et al. 2025, arXiv 2410.16107 (PNAS) | Parallel human and model text, 66 grammar features | Tuned models use "-ing" clauses 2 to 5 times as often and nominalizations 1.5 to 2 times; GPT-4o uses the plain passive about half as often as people |
| Sun et al. 2025, arXiv 2502.12150 | Which model wrote it | 97.8% before and 91.4% after another model paraphrased the text: polishing a draft keeps its fingerprint |
| Galpin et al. 2025, arXiv 2506.21817 | Synonyms in PubMed abstracts | Whole groups of synonyms rose together, so swapping one overused word for its neighbour changes little |

Limits: StoryScope covers fiction of about 5,000 words, SlopShape covers company blogs, and both use models from early
2026 without a writing skill. Neither studied school essays or application essays. Whether a finding applies to this
skill has to be measured (DEVLOG section 29).
