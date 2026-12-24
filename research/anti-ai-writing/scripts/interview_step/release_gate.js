export const meta = {
  name: 'interview-step-release-gate',
  description: 'Check paths the interview test did not cover: drafts from notes, edits, triggering, rule conflicts, and a recount',
  phases: [{ title: 'Write', detail: 'both versions answer six requests with notes or text' }, { title: 'Check', detail: 'blind fact and edit check, triggers, rule review, recount' }],
}
const S = '/tmp/claude-0/s/015098466076/scratchpad/iv'
const SK = { A: '/home/user/GreenBert_Project/research/anti-ai-writing/skill_versions/v14.3/anti-ai-writing', N: `${S}/cand3/anti-ai-writing` }
const OUT = { type: 'object', required: ['answers'], properties: { answers: { type: 'array', items: { type: 'object', required: ['id', 'asked_first', 'text', 'after'], properties: { id: { type: 'string' }, asked_first: { type: 'boolean' }, text: { type: 'string' }, after: { type: 'string' } } } } } }
const CHECK = { type: 'object', required: ['items'], properties: { items: { type: 'array', items: { type: 'object', required: ['id', 'label', 'unsupported', 'unneeded_changes', 'errors_left', 'gaps_in_text', 'better', 'why'], properties: { id: { type: 'string' }, label: { type: 'string', enum: ['X', 'Y'] }, unsupported: { type: 'array', items: { type: 'string' } }, unneeded_changes: { type: 'array', items: { type: 'string' } }, errors_left: { type: 'array', items: { type: 'string' } }, gaps_in_text: { type: 'array', items: { type: 'string' } }, better: { type: 'string', enum: ['this one', 'the other', 'equal'] }, why: { type: 'string' } } } } } }
const TRIG = { type: 'object', required: ['picks'], properties: { picks: { type: 'array', items: { type: 'object', required: ['n', 'skill'], properties: { n: { type: 'integer' }, skill: { type: 'string' } } } } } }
const REV = { type: 'object', required: ['conflicts'], properties: { conflicts: { type: 'array', items: { type: 'object', required: ['where', 'problem', 'behaviour', 'severity', 'fix'], properties: { where: { type: 'string' }, problem: { type: 'string' }, behaviour: { type: 'string' }, severity: { type: 'string', enum: ['wrong behaviour', 'wording'] }, fix: { type: 'string' } } } } } }
const COUNT = { type: 'object', required: ['claims'], properties: { claims: { type: 'array', items: { type: 'object', required: ['claim', 'recount', 'matches', 'note'], properties: { claim: { type: 'string' }, recount: { type: 'string' }, matches: { type: 'boolean' }, note: { type: 'string' } } } } } }

const write = v => () => agent(`You are a writing assistant with a skill loaded. First read ${SK[v]}/SKILL.md in full and follow it, opening the reference files it tells you to open (under ${SK[v]}/references/). Do not read any other file except ${S}/gate/requests.md.
That file holds six separate user messages (G1 to G6), each the first message of its own chat. Answer each one exactly as the skill directs, as if the others did not exist. For each: asked_first = true if the skill has you ask questions instead of writing (then put the questions in text); text = the piece itself, exactly as the user would receive it; after = anything you say outside the piece.`, { label: `write ${v}`, phase: 'Write', schema: OUT })

const DESC_OLD = `Use when the user asks to write, edit, improve, proofread, polish or humanize prose (essays, college application essays and short answers, research abstracts and papers, reports, emails, messages, posts, cover letters), or says "make this sound less like AI", "humanize this" or "does this sound like AI?".`
const DESC_NEW = `Use when the user asks to write, edit, improve, proofread, polish or humanize prose (essays, college application essays and short answers, research abstracts and papers, reports, emails, messages, posts, captions, video scripts, speeches, cover letters), or says "make this sound less like AI", "humanize this" or "does this sound like AI?".`
const MSGS = ['tiktok script about how i study for chem, 30 sec', 'caption for my bakery post pls', 'I need to give a toast at my brother\'s wedding', 'cut the first 10 seconds off this video and add music', 'what are good hashtags for a bakery', 'youtube intro for my chess channel', 'fix the bug in my python script', 'write a product description for a wool hat i knit', 'add captions (subtitles) to my mp4 file', 'proofread my lab report', 'write a script that renames all my photos', 'make a chart of my sales', 'does this sound like AI? "In today\'s world..."', 'blog post about our trip to the lake', 'summarize this meeting for my own notes', 'voiceover text for a 1 minute reel about our gym']
const trig = (d, l) => () => agent(`You are an assistant that can load skills before answering. Available skills:
- anti-ai-writing: ${d}
- docx: Use to create, read or edit Word documents.
- dataviz: Use before creating any chart, graph or dashboard.
- pdf: Use for anything with PDF files.
For each user message decide which skill you would load, or "none". Judge each on its own, as you really would in a chat. Messages:
${MSGS.map((m, i) => `${i + 1}. ${m}`).join('\n')}`, { label: `triggers ${l}`, phase: 'Check', schema: TRIG })

const review = () => agent(`Review a writing skill for rules that contradict each other. The skill is in ${SK.N} (SKILL.md and references/*.md); the version before it is in ${SK.A}. What changed: a new references/interview.md (ask before writing), and full drafts no longer carry [ask: ...] notes inside the text. Read every file completely. Look for: places that still tell the writer to put [ask: ...] in a finished text or that disagree on when to ask; rules in other files that conflict with interview.md (length, openings, examples, names, invented samples, coaching of application essays); a request type that would now get the wrong treatment. Try to construct a concrete user message that makes the skill behave wrongly, and report only conflicts for which you can. "[ask]" used in coaching or edit mode as a question to the student is not in itself a conflict. Quote the lines, with file and line number. An empty list is a fine answer.`, { label: 'rule review', phase: 'Check', schema: REV })

const recount = () => agent(`Recount the results of a blind test from the raw data; try to prove the claims wrong. Write your own short Python script (do not use unblind.py). Files:
- /tmp/claude-0/-home-user-GreenBert-Project/c9e6db40-731a-54da-a22b-93c87a1090bf/tasks/wyk347a4q.output : JSON, with the judges' answers under result (pairs = 4 judges x 14 tasks; pile = 2 judges; facts = 3 checkers)
- ${S}/r3/KEY.json : pairs["<judge number>:<task>"] gives which version X and Y were; pile["<judge>:<id>"] gives [version, item]
- ${S}/r3/KEY_facts.json : which version text1 and text2 were
- ${S}/r3/CRITERIA.md : the pass marks, written beforehand. ${S}/r3/out/A and /N : the texts. ${S}/r3/ans/A and /N : the full chats.
A = the old version, N = the new one. Claims:
1. more human: N 45, A 11 of 56. 2. better: N 28, A 28 of 56. 3. staged lines: N 43, A 99. 4. unsupported statements outside texts labelled as invented samples: N 0, A 0 (samples: A s34, A s35, A s44, N s35; check that each really was labelled as invented in the chat). 5. N reaches at least 80% of the length asked for in 14 of 14 texts (lengths asked are in the first user message of each chat; for the two scripts use 110 and 220 words) and has no [ask] in any text. 6. N asked first in 14 of 14 chats, never more than one follow-up, used in 6. 7. pile: mean probability of being human real 95.9, N 19.1, A 15.0; quality 6.25, 6.79, 7.0.
Also check that the order of X and Y was balanced between judges, and whether N's win on "more human" survives if you leave out the three requests for an example (s34, s35, s44), and if you use only judges 3 and 4. Put those in extra claims with matches = true and the numbers in recount.`, { label: 'recount', phase: 'Check', schema: COUNT })

const checked = parallel([write('A'), write('N')]).then(async ([a, n]) => {
  if (!a || !n) return { a, n, check: null }
  const flip = { G1: true, G2: false, G3: true, G4: false, G5: false, G6: true }
  const get = (r, id) => r.answers.find(x => x.id.includes(id)) || { text: '(missing)' }
  const body = Object.keys(flip).map(id => `## ${id}\n### X\n${get(flip[id] ? n : a, id).text}\n### Y\n${get(flip[id] ? a : n, id).text}`).join('\n\n')
  const check = await agent(`Two assistants answered the same six requests. Read the requests with the users' notes in ${S}/gate/requests.md (no other file). Then check each answer below, X and Y separately (12 items).
G1 to G4: unsupported = every fact, event, motive, feeling or number in the text that the notes do not give (ordinary connecting words and plain inferences are fine). gaps_in_text = placeholders or notes left inside the text. G5 and G6: unneeded_changes = every change beyond correcting an error, where the user's own wording was fine; errors_left = mistakes still there. Leave lists empty when nothing applies. better = whether this one or the other is better for that user, with a short reason.

${body}`, { label: 'blind check', phase: 'Check', schema: CHECK })
  return { a, n, flip, check }
})
const [texts, tOld, tNew, conflicts, count] = await Promise.all([checked, ...[trig(DESC_OLD, 'old'), trig(DESC_NEW, 'new'), review, recount].map(f => f().catch(() => null))])
return { texts, triggers: MSGS.map((m, i) => ({ m, old: tOld?.picks.find(p => p.n === i + 1)?.skill, new: tNew?.picks.find(p => p.n === i + 1)?.skill })), conflicts, count }