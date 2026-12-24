export const meta = {
  name: 'interview-step-judging',
  description: 'Blind judges compare the two versions, guess human or AI, and check facts',
  phases: [{ title: 'Pairs' }, { title: 'Pile' }, { title: 'Facts' }],
}
const D = '/tmp/claude-0/s/015098466076/scratchpad/iv'
const J = args.dir
const str = { type: 'string' }, num = { type: 'integer' }, list = { type: 'array', items: str }
const xy = { type: 'string', enum: ['X', 'Y'] }
const wrap = (k, p) => ({ type: 'object', properties: { [k]: { type: 'array', items: { type: 'object', properties: p, required: Object.keys(p) } } }, required: [k] })
const PAIR = wrap('tasks', { task: str, prefer: xy, margin: num, human: xy, human_margin: num, why: str, staged_X: list, staged_Y: list })
const PILE = wrap('texts', { id: num, p_human: num, quality: num, evidence: str })
const FACT = wrap('texts', { task: str, label: str, unsupported: list, errors: list })
const only = 'Open only the files named here, load no skill, and write no files.'
const jobs = [
  ...[1, 2, 3, 4].map(j => () => agent(`Judge writing samples. Read ${D}/judge/pair_instructions.md and follow it. Your folder is ${J}/pair${j} (pairs.md). ${only} Return one entry for every task.`, { label: `pairs ${j}`, phase: 'Pairs', schema: PAIR, ...(j > 2 ? { model: 'OTHER_MODEL' } : {}) })),
  ...[1, 2].map(j => () => agent(`Judge writing samples. Read ${D}/judge/pile_instructions.md and follow it. Your folder is ${J}/pile${j} (pile1.md and pile2.md). ${only} Return one entry for every text.`, { label: `pile ${j}`, phase: 'Pile', schema: PILE })),
  ...args.facts.map(f => () => agent(`Check facts. Read ${D}/judge/fact_instructions.md, then ${J}/facts/${f}.md, and follow the instructions for every text in it. ${only} Return one entry per text with its task and label.`, { label: `facts ${f}`, phase: 'Facts', schema: FACT })),
]
const r = await parallel(jobs)
return { pairs: r.slice(0, 4), pile: r.slice(4, 6), facts: r.slice(6) }
