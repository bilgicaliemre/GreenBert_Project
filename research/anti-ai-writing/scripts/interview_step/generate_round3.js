export const meta = {
  name: 'interview-step-round-3',
  description: 'Full-length interview step against v14.3 on fourteen fresh requests with new fictional people',
  phases: [
    { title: 'Sheets', detail: 'three authors write fact sheets, blind to the test' },
    { title: 'First reply' }, { title: 'User answers' }, { title: 'Text' }, { title: 'Control' },
  ],
}
const D = '/tmp/claude-0/s/015098466076/scratchpad/iv'
const SK = { A: '/home/user/GreenBert_Project/research/anti-ai-writing/skill_versions/v14.3/anti-ai-writing', N: `${D}/cand3/anti-ai-writing` }
const REQ = {
 "s31": "tiktok script 45 seconds about how i find and fix up old jeans to resell, for my thrift page",
 "s32": "write a facebook post for our youth theatre show, about 120 words, we need to sell more tickets",
 "s33": "Can you write a blog post announcing the budgeting spreadsheet I made for students? I sell it for a small price. 400 words",
 "s34": "write me an example personal statement for computer science, 450 words. i'll rewrite it myself after, i just want a good example to learn from",
 "s35": "Can you write an example essay for \"Describe a belief you changed your mind about\", 350 words? It's for a college application but I'm only using it to learn, mine will be my own.",
 "s36": "opinion piece for our school site on why we should bring back the printed school newspaper, 400 words",
 "s37": "i'm running for student council president and i need a speech, 2 minutes so like 260 words",
 "s38": "I want to write to the bus company because they are cutting our route. 250 words please",
 "s39": "write an article for the town newsletter about the running group i started, 350 words",
 "s40": "youtube script, about 90 seconds (220 words), on growing chillies on my balcony",
 "s41": "need a cover letter for a summer job at an animal shelter, 250 words",
 "s42": "write a book review of Holes for our class blog, 300 words",
 "s43": "linkedin post about finishing my first internship, 150 words",
 "s44": "i need a motivation letter for an exchange year in japan, 400 words. can you write me an example first so i see how it's done"
}
const GROUPS = [['s31', 's34', 's38', 's41', 's33'], ['s32', 's35', 's37', 's42', 's39'], ['s36', 's40', 's43', 's44']]
const sheetPrompt = ids => `You are writing fact sheets for clearly fictional people, used to test a writing assistant. Do not open any project files and do not load any skill; write from imagination.

For each person below, write one file. Imagine a researcher sat with the person for an hour and wrote down whatever came out, relevant or not. Rules for a sheet:
- Header line: first name, age, town (small or mid-sized real towns in different countries), school year or what they do.
- "REQUEST": the exact message the person would type to a writing assistant, given below; copy it word for word.
- "WHAT IS TRUE": 28 to 34 numbered facts, one or two plain sentences each. About a third bear on the request directly, a third indirectly, a third not at all (family, food, chores, tastes). Mix sizes: dull ones, a few with names, numbers, dates, prices, quoted speech. Include some things that went badly, among the ordinary facts.
- Make it lifelike, not writerly. Most of it should be ordinary. No secret trauma, no perfect anecdote, no neat symbol, no fact that sums up the person or hands over a moral or slogan. Some opinions are half-formed or contradict each other.
- "DOES NOT KNOW / HAS NOT THOUGHT ABOUT": 5 to 8 lines, things a listener might expect them to know but they do not.
- "HOW THEY TYPE": two lines on how they type in chat (length, spelling, how much they volunteer), different from person to person. At least one gives very short answers and at least one rambles off topic.
Do not mention writing assistants, interviews or questions anywhere except in REQUEST. Save as plain text and return only the list of files.

${ids.map(i => `- ${D}/r3/sheets/${i}.txt : ${REQ[i]}`).join('\n')}`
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
const user = convs => agent(`You play the users in ${convs.length} separate chats with a writing assistant. For each chat, read that person's fact sheet: ${convs.map(c => `${D}/r3/sheets/${c.id}.txt`).join(', ')}. Open nothing else and use no skill.

Answer the assistant's last message as that person would, on a phone, following "HOW THEY TYPE". Rules:
- Answer only what is asked. Do not volunteer other facts from the sheet, unless the person is described as somebody who rambles, and then only facts from the sheet.
- Every fact, feeling and quote comes from the sheet. If the sheet does not answer a question, or lists it under what they do not know, say so the way they would ("idk", "never thought about it", "cant think of anyone"). Never make up a better answer.
- If a question can be answered by more than one fact, give the one that would come to mind first, not the most impressive one.
- Do not comment on the quality of the questions.

${convs.map(c => `=== CHAT ${c.id}\n${show(c)}`).join('\n\n')}`, { label: `user: ${convs.map(c => c.id).join(',')}`, phase: 'User answers', schema: ANS })
const sheets = GROUPS.map((g, i) => agent(sheetPrompt(g), { label: `sheets ${i + 1}`, phase: 'Sheets' }))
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
const [conv, ctrl] = await Promise.all([parallel(['A', 'N'].flatMap(v => GROUPS.map((_, i) => () => run(v, i)))), control])
return { conversations: conv.filter(Boolean).flat(), control: ctrl }