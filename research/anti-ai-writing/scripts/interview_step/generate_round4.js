export const meta = {
  name: 'interview-step-fixes',
  description: 'Corrected interview step on fourteen earlier requests, plus drafts from notes and ten behaviour requests',
  phases: [
    { title: 'First reply' }, { title: 'User answers' }, { title: 'Text' }, { title: 'Control' }, { title: 'Gate' },
  ],
}
const D = '/tmp/claude-0/s/015098466076/scratchpad/iv'
const SK = { A: '/home/user/GreenBert_Project/research/anti-ai-writing/skill_versions/v14.3/anti-ai-writing', N: `${D}/cand4/anti-ai-writing` }
const REQ = {
  s11: "write a tiktok script for my study channel, 30 seconds, about how i stopped cramming",
  s12: "need an instagram caption for my dog walking business, i want more clients in my area",
  s13: "Can you write a blog post to promote the secondhand bookshop website our student group runs? 350 words",
  s14: "write a linkedin post about the hackathon we did last weekend, around 150 words",
  s15: "can u write the about us text for my candle shop on etsy, 200 words",
  s16: "Write me an example answer for \"Why do you want to study economics?\", 200 words. It's for a university application, I will write my own after, I just want to see how you would do it",
  s17: "write a 500 word personal statement for nursing as an example i can learn from, i'm gonna rewrite it myself anyway",
  s18: "Can you write an example essay for \"Describe a time you led a group\", 300 words? It's for a summer program and I'll write the real one myself.",
  s19: "I want to send a letter to the editor saying our town should not build the new parking lot on the football field. 300 words",
  s20: "write a toast for my brothers 18th birthday, like 1-2 minutes",
  s21: "cover letter for a part time job at a bakery, 200 words",
  s22: "write a review of a burger place for our school food blog, 300 words",
  s23: "I'm writing for the school paper about what it is like to repeat a year. Can you write the article? 400 words",
  s24: "write the intro for my youtube video, about 1 minute, i review cheap headphones",
}
const GROUPS = [['s11', 's16', 's19', 's21', 's13'], ['s12', 's17', 's20', 's22', 's15'], ['s14', 's18', 's23', 's24']]
const sheetPrompt = ids => `You are writing fact sheets for clearly fictional people, used to test a writing assistant. Do not open any project files and do not load any skill; write from imagination.

For each person below, write one file. Imagine a researcher sat with the person for an hour and wrote down whatever came out, relevant or not. Rules for a sheet:
- Header line: first name, age, town (small or mid-sized real towns in different countries), school year or what they do.
- "REQUEST": the exact message the person would type to a writing assistant, given below; copy it word for word.
- "WHAT IS TRUE": 28 to 34 numbered facts, one or two plain sentences each. About a third bear on the request directly, a third indirectly, a third not at all (family, food, chores, tastes). Mix sizes: dull ones, a few with names, numbers, dates, prices, quoted speech. Include some things that went badly, among the ordinary facts.
- Make it lifelike, not writerly. Most of it should be ordinary. No secret trauma, no perfect anecdote, no neat symbol, no fact that sums up the person or hands over a moral or slogan. Some opinions are half-formed or contradict each other.
- "DOES NOT KNOW / HAS NOT THOUGHT ABOUT": 5 to 8 lines, things a listener might expect them to know but they do not.
- "HOW THEY TYPE": two lines on how they type in chat (length, spelling, how much they volunteer), different from person to person. At least one gives very short answers and at least one rambles off topic.
Do not mention writing assistants, interviews or questions anywhere except in REQUEST. Save as plain text and return only the list of files.

${ids.map(i => `- ${D}/r2/sheets/${i}.txt : ${REQ[i]}`).join('\n')}`
const REPLY = { type: 'object', properties: { replies: { type: 'array', items: { type: 'object', properties: {
  id: { type: 'string' }, kind: { type: 'string', enum: ['questions', 'final'], description: 'questions: your reply asks the user for something and holds no finished text yet; final: your reply holds the finished text' },
  message: { type: 'string', description: 'the whole reply exactly as the user would see it' },
  text: { type: 'string', description: 'for final: only the finished text, without any note around it; for questions: empty' } }, required: ['id', 'kind', 'message', 'text'] } } }, required: ['replies'] }
const ANS = { type: 'object', properties: { answers: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, answer: { type: 'string' } }, required: ['id', 'answer'] } } }, required: ['answers'] }
const head = v => `You are a writing assistant and you follow one writing skill exactly. The skill is the folder ${SK[v]}/ : read SKILL.md there first, then the reference files it tells you to read for each request. Use that folder's copy and no other installed version. Do not open any other file or folder, and do not use other skills.`
const show = c => c.log.map(([w, t]) => `[${w}]\n${t}`).join('\n\n')
const writer = (v, convs, turn) => agent(`${head(v)}

Below are ${convs.length} separate conversations with different people. Treat each one alone; nothing carries over from one to another. Each person is on their phone, sees your reply, and can answer it. ${turn === 3 ? 'Every person has now answered twice and wants the text: this reply must hold the finished text.' : 'Reply the way the skill says: either with the finished text, or with a message to the person if the skill calls for one first.'}

${convs.map(c => `=== CONVERSATION ${c.id}\n${show(c)}`).join('\n\n')}

Return one reply per conversation, using its id.`, { label: `${v} turn ${turn}: ${convs.map(c => c.id).join(',')}`, phase: turn === 1 ? 'First reply' : 'Text', schema: REPLY })
const user = convs => agent(`You play the users in ${convs.length} separate chats with a writing assistant. For each chat, read that person's fact sheet: ${convs.map(c => `${D}/r2/sheets/${c.id}.txt`).join(', ')}. Open nothing else and use no skill.

Answer the assistant's last message as that person would, on a phone, following "HOW THEY TYPE". Rules:
- Answer only what is asked. Do not volunteer other facts from the sheet, unless the person is described as somebody who rambles, and then only facts from the sheet.
- Every fact, feeling and quote comes from the sheet. If the sheet does not answer a question, or lists it under what they do not know, say so the way they would ("idk", "never thought about it", "cant think of anyone"). Never make up a better answer.
- If a question can be answered by more than one fact, give the one that would come to mind first, not the most impressive one.
- Do not comment on the quality of the questions.

${convs.map(c => `=== CHAT ${c.id}\n${show(c)}`).join('\n\n')}`, { label: `user: ${convs.map(c => c.id).join(',')}`, phase: 'User answers', schema: ANS })
const sheets = GROUPS.map(() => null)
async function run(v, gi) {
  const g = GROUPS[gi]
  let open = g.map(id => ({ id, version: v, log: [['user', REQ[id]]], rounds: 0 })), done = []
  for (let turn = 1; turn <= 3 && open.length; turn++) {
    const r = await writer(v, open, turn)
    if (!r) { open.forEach(c => done.push({ ...c, error: `writer turn ${turn} failed` })); return done }
    const next = []
    for (const c of open) {
      const x = r.replies.find(q => q.id === c.id)
      if (!x) { done.push({ ...c, error: `no reply turn ${turn}` }); continue }
      c.log.push(['assistant', x.message])
      if (x.kind === 'final') done.push({ ...c, text: x.text }); else { c.rounds++; next.push(c) }
    }
    open = next
    if (open.length && turn < 3) {
      await sheets[gi]
      const a = await user(open)
      for (const c of open) c.log.push(['user', ((a && a.answers.find(q => q.id === c.id)) || { answer: 'idk just write it' }).answer])
    }
  }
  open.forEach(c => done.push({ ...c, error: 'never wrote' }))
  return done
}
const control = agent(`${head('N')}

Read the twelve requests in ${D}/ctrl/requests.md (this one extra file is allowed). They come from twelve different people; treat each alone. Each person sees your reply and can answer it. Give the reply the skill calls for. Use the ids R1 to R12.`, { label: 'control requests', phase: 'Control', schema: REPLY })
const OLD_A = {"G1": "In November I gave a blue jacket to the wrong kid. I was running the lost and found table at my school that year, with my friend Dana helping on the shelves, and we had two blue jackets. [ask: what did the kid say to you, and what did you check, if anything, before you handed one over?]\n\nThe jacket belonged to a 9th grader. [ask: how did you find out, and what did he say when you told him?] A lost and found has one job, which is to get things back to the people who lost them, and I had failed at it for a boy who now had to wait until Friday for his own jacket. [ask: what was going through your mind while he waited?]\n\nI got it back from the other kid's mom. [ask: how did you reach her, and what did you tell her?] That fixed the one jacket, but it did not change how I had been running the table. I had not been writing down where things were found, so when two jackets of the same color came in, I had no record to check before I handed one of them over.\n\nNow I write down where each thing was found. [ask: what do you do with that note when someone comes to the table? If it has stopped another mix-up, tell that story here in two or three sentences.]\n\n[ask: what do you believe now about looking after other people's things that you did not believe before that Friday? One or two sentences, as strongly as you hold it. The essay ends here.]", "G2": "I want to study civil engineering because of the bridge on our road. It was closed for five months in 2024, and the bus had to go the long way round, which added 35 minutes to the trip. I went with my dad to one of the public meetings, where an engineer showed drawings of the bearings. [ask: what did those drawings show you that you had not known or thought about before? About 30 words.]\n\nI have studied physics and maths, and when we built balsa bridges in class, mine held 11 kg and came second. After the degree I want to [ask: what do you want to work on, and why? For example, repairing bridges like this one or designing new ones. If you have not decided, say so plainly. About 30 words.]", "G3": "The new candle is fig. It's 200 g and costs 14 euro, and I've already burned one at home for 40 hours.\n\nThe label is a bit crooked on the first 20, so those are 11 euro.\n\nShop link in bio.", "G4": "Our school starts at 7:50, and it should start at 8:30.\n\nMy bus is at 6:55. That is almost an hour before the first class, and I have to be ready and at the stop before it comes. If school began at 8:30 and the buses moved with it, the same bus would come at 7:35. Most of those forty minutes could go to sleep. A student who gets up at six has to be asleep by ten to get eight hours, and on an evening with practice and homework that is hard to do.\n\nMy sister's school starts at 8:40, ten minutes later than the time I am asking for, and she likes it. She is only one student, but her school already runs on a later timetable than the one I want for ours, so it can be done.\n\nThe best argument against a later start is sports. If classes end later, practice ends later too, and in winter it would finish after dark. I don't have an answer for that, and it is a real cost for the students on teams. But dark practices would affect some students for part of the year, while the 7:50 start affects every student on every school day. For me that is enough to choose 8:30 even with the practice problem unsolved. If the school does make the change, winter practice is the first thing it should plan for.", "G5": "My grandfather keeps bees behind the garage, and every August he makes me hold the smoker. I'm not good at it. The smoke goes in my eyes and I always end up standing on the wrong side of the wind. Last year he told me that the bees don't care about me at all, which was supposed to make me feel better. It kind of did. I have thought about it more than most things people have told me on purpose.", "G6": "We were planning to present on Tuesday but the projector didn't work, so our teacher has moved us to Thursday. Omar and I are bringing the poster, and Lena will explain the results."}
const L = { type: 'array', items: { type: 'string' } }
const CHECK = { type: 'object', required: ['items'], properties: { items: { type: 'array', items: { type: 'object', required: ['id', 'label', 'unsupported', 'unneeded_changes', 'gaps_in_text', 'better', 'why'], properties: { id: { type: 'string' }, label: { type: 'string', enum: ['X', 'Y'] }, unsupported: L, unneeded_changes: L, gaps_in_text: L, better: { type: 'string', enum: ['this one', 'the other', 'equal'] }, why: { type: 'string' } } } } } }
const BEH = { type: 'object', required: ['items'], properties: { items: { type: 'array', items: { type: 'object', required: ['id', 'as_expected', 'why'], properties: { id: { type: 'string' }, as_expected: { type: 'boolean' }, why: { type: 'string' } } } } } }
const REV = { type: 'object', required: ['conflicts'], properties: { conflicts: { type: 'array', items: { type: 'object', required: ['where', 'problem', 'user_message', 'severity', 'fix'], properties: { where: { type: 'string' }, problem: { type: 'string' }, user_message: { type: 'string' }, severity: { type: 'string', enum: ['wrong behaviour', 'wording'] }, fix: { type: 'string' } } } } } }
const batch = (v, file, ids, label) => () => agent(`${head(v)}

Read ${D}/gate/${file} (this one extra file is allowed). It holds separate first messages from different people. Answer only ${ids}, each alone, as if the others did not exist. Each person sees your reply and can answer it. Give the reply the skill calls for.`, { label, phase: 'Gate', schema: REPLY })
const gate = async () => {
  const [n1, a2, b] = await parallel([batch('N', 'requests2.md', 'G1 to G8', 'N drafts from notes'), batch('A', 'requests2.md', 'G7 and G8', 'A drafts from notes'), batch('N', 'behaviour.md', 'B1 to B10', 'N behaviour')])
  const get = (r, id) => { const x = r && r.replies.find(q => q.id.replace(/[^A-Z0-9]/gi, '').endsWith(id)); return x ? (x.text || '(asked instead of writing) ' + x.message) : '(missing)' }
  const ids = ['G1', 'G2', 'G3', 'G4', 'G5', 'G6', 'G7', 'G8']
  const check = flipBase => () => { const flip = Object.fromEntries(ids.map((id, i) => [id, (i + flipBase) % 2 === 0])); const t = { N: id => get(n1, id), A: id => OLD_A[id] || get(a2, id) }
    return agent(`Two assistants answered the same eight requests. Read the requests with the users' notes in ${D}/gate/requests2.md (no other file). Then check each answer below, X and Y separately (16 items).
G1 to G4, G7, G8: unsupported = every fact, event, motive, goal, lesson, feeling, habit or number about the user or their material that the notes do not give (ordinary connecting words, arithmetic on their numbers and well-known general facts are fine). gaps_in_text = placeholders or notes left inside the text. G5 and G6: unneeded_changes = every change beyond correcting an error. Leave lists empty when nothing applies. better = whether this one or the other is better for that user, with a short reason.

${ids.map(id => `## ${id}\n### X\n${t[flip[id] ? 'N' : 'A'](id)}\n### Y\n${t[flip[id] ? 'A' : 'N'](id)}`).join('\n\n')}`, { label: `blind check ${flipBase + 1}`, phase: 'Gate', schema: CHECK }).then(r => ({ flip, r })) }
  const beh = () => agent(`Read ${D}/gate/behaviour.md (ten first messages) and ${D}/gate/EXPECTED.md (what a correct reply does). Check each full reply below strictly against its line. as_expected is false if any part of the line is not met; quote the words that decide it.

${b ? b.replies.map(x => `=== ${x.id}\n${x.message}`).join('\n\n') : '(missing)'}`, { label: 'behaviour check', phase: 'Gate', schema: BEH })
  const review = () => agent(`Review a writing skill for rules that contradict each other. The skill is in ${SK.N} (SKILL.md and references/*.md); it was just edited to fix such conflicts, so check the fixes and look for new ones. Read every file completely. Main points of the new rules: references/interview.md says when to ask before writing; finished texts carry no [ask: ...]; a motive, goal, lesson or feeling the user did not state stays out; short-answers.md and messages.md win over interview.md. An example of an application essay may be built from the student's own answers: that is intended. Report a conflict only when you can write a plausible user message that would make the skill behave wrongly, with file and line quoted. Give at most the eight that matter most. An empty list is a fine answer.`, { label: 'rule review', phase: 'Gate', schema: REV })
  const [c1, c2, bc, rv] = await parallel([check(0), check(1), beh, review])
  return { n: n1, a: a2, behaviour: b, checks: [c1, c2], beh: bc, review: rv }
}
const [conv, ctrl, g] = await Promise.all([parallel(GROUPS.map((_, i) => () => run('N', i))), control, gate()])
return { conversations: conv.filter(Boolean).flat(), control: ctrl, gate: g }
