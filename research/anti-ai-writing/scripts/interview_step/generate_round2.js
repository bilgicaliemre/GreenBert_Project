export const meta = {
  name: 'interview-step-round-2',
  description: 'Revised interview step against v14.3 on fourteen fresh requests with new fictional people',
  phases: [
    { title: 'Sheets', detail: 'three authors write fact sheets, blind to the test' },
    { title: 'First reply' }, { title: 'User answers' }, { title: 'Text' }, { title: 'Control' },
  ],
}
const D = '/tmp/claude-0/s/015098466076/scratchpad/iv'
const SK = { A: '/home/user/GreenBert_Project/research/anti-ai-writing/skill_versions/v14.3/anti-ai-writing', N: `${D}/cand2/anti-ai-writing` }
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