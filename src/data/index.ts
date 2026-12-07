import type { Category, CategoryId, Question } from './types'
import { codingQuestions } from './q-coding'
import { coreQuestions } from './q-core'
import { otherQuestions } from './q-other'
import { aiQuestions } from './q-ai'

export * from './types'
export { sources, sourceById } from './sources'

export const categories: Category[] = [
  { id: 'oa', label: 'Online Assessment', short: 'OA', blurb: 'What the screening test looks like and what was on it.' },
  { id: 'dsa', label: 'DSA / Coding', short: 'DSA', blurb: 'Problems asked in technical rounds, plus the pattern set behind them.' },
  { id: 'oop', label: 'OOP & Java', short: 'OOP', blurb: 'TraceLink is a Java shop and digs deep here.' },
  { id: 'dbms', label: 'SQL & DBMS', short: 'DBMS', blurb: 'Queries, joins, ACID, and a DBMS round that has rejected people.' },
  { id: 'oscn', label: 'OS & Networks', short: 'OS/CN', blurb: 'Core CS fundamentals (prep set).' },
  { id: 'design', label: 'Design (LLD / HLD)', short: 'Design', blurb: 'Notification service, singleton, system and API design.' },
  {
    id: 'ml',
    label: 'ML & Deep Learning',
    short: 'ML/DL',
    blurb: 'Fundamentals behind TraceLink\'s Pune AI roles, and what any AI project on your resume will be probed on.',
  },
  {
    id: 'llm',
    label: 'Transformers & LLMs',
    short: 'LLM',
    blurb: 'Attention, training, fine-tuning (LoRA/SLMs), decoding, hallucinations. Several items are named in TraceLink AI job posts.',
  },
  {
    id: 'agents',
    label: 'RAG & Agentic AI',
    short: 'Agents',
    blurb: 'TraceLink launched OPUS Agents in 2026 and hires entry-level Agentic AI Engineers in Pune. RAG, tool calling, multi-agent, evals, safety.',
  },
  { id: 'devops', label: 'DevOps, Cloud & Git', short: 'DevOps', blurb: 'Asked in 2026 intern round 1; AWS for SDET.' },
  { id: 'projects', label: 'Projects & Resume', short: 'Projects', blurb: 'The deep dive that decides many outcomes.' },
  { id: 'puzzles', label: 'Puzzles & Aptitude', short: 'Puzzles', blurb: 'Puzzles are mentioned in reviews; the classics with answers.' },
  { id: 'hr', label: 'HR & Behavioural', short: 'HR', blurb: 'Retention-focused HR, sometimes with a VP.' },
  { id: 'sdet', label: 'SDET / QA (bonus)', short: 'SDET', blurb: 'From QA/SDET interviews. Skip unless applying for testing roles.' },
]

export const categoryById = Object.fromEntries(categories.map((c) => [c.id, c])) as Record<CategoryId, Category>

export const questions: Question[] = [...codingQuestions, ...coreQuestions, ...otherQuestions, ...aiQuestions]

/** Frontend-only questions found in write-ups and deliberately left out */
export const excludedFrontend = [
  { what: 'Node.js / JavaScript / React basics from resume projects', source: 'lc-2021' },
  { what: 'CodePair: predict the output of a pasted React snippet (Nov 2021, on campus)', source: 'gd-all' },
  { what: 'Node.js / React questions in a Full Stack Developer interview (Jan 2026)', source: 'gd-fullstack' },
]

export const company = {
  facts: [
    { k: 'What it does', v: 'Digital network + SaaS for life-sciences (pharma) supply chains: track-and-trace, serialization, compliance, orchestration.' },
    { k: 'Founded / HQ', v: '2009, North Reading, Massachusetts. Large engineering centre in Pune (Baner).' },
    { k: 'Flagship', v: 'OPUS platform (launched April 2021) – a PaaS for building multi-enterprise supply-chain apps on one network.' },
    { k: 'Regulation', v: 'US DSCSA (Drug Supply Chain Security Act) – unit-level serialization and electronic tracing of every pack. TraceLink built its business on compliance like this.' },
    { k: 'Network', v: '~290,000 life-sciences and network members ("Integrate-Once" network).' },
    { k: 'AI push', v: 'Oct 2025: "Agentic Orchestration" unveiled at FutureLink Barcelona. Apr 2026: OPUS Agents – no-code, governed AI agents working across the supply network as "digital teammates".' },
    { k: 'AI hiring (Pune)', v: 'Entry-level Agentic AI Engineer (0–2 yrs), ML Engineer – Agentic Systems Validation (0–2 yrs), SDET – Agentic AI, Senior ML Engineer (GenAI). Skills: Python/Java, LLMs, tool calling, multi-agent, RAG + hybrid search + reranking, evals, SLM fine-tuning.' },
    { k: 'Stack signals', v: 'Job-post tags: Java, Dropwizard, REST, microservices, AWS, Docker, NoSQL + RDBMS. Interview in Java if you can (Python for AI roles).' },
  ],
  links: [
    { label: 'TraceLink jobs', url: 'https://www.tracelink.com/about/culture-and-careers/jobs' },
    { label: 'About TraceLink', url: 'https://www.tracelink.com/about' },
    { label: 'Fast facts', url: 'https://www.tracelink.com/resources/resource-center/tracelink-fast-facts-a-complete-overview-of-our-mission-and-supply-chain-orchestration-solutions' },
    { label: 'OPUS launch (Contract Pharma, 2021)', url: 'https://www.contractpharma.com/contents/view_breaking-news/2021-04-21/tracelink-introduces-opus-platform' },
    { label: '2025 agentic orchestration news', url: 'https://www.tracelink.com/about/news-room/tracelink-builds-transformative-2025-scale-agentic-orchestration-across-global-life' },
    { label: 'OPUS Agents launch (Apr 2026)', url: 'https://www.tracelink.com/about/news-room/tracelink-launches-opus-agents-and-creates-new-paradigm-supply-chain-management' },
    { label: 'Agentic AI Engineer job post (Pune, 0–2 yrs)', url: 'https://jobs.volitioncapital.com/companies/tracelink/jobs/71815599-agentic-ai-engineer' },
  ],
  tips: [
    'Treat HR as a real round: one write-up describes a 1-hour VP interview that rejected a technically strong candidate over long-term-commitment signals.',
    'Never imply you will leave soon (MS right away, "multiple income streams", job-hopping for salary).',
    'Use TraceLink\'s own products as examples (OPUS, DSCSA). Avoid praising competitors\' case studies – the Walmart blockchain mention backfired.',
    'Read their careers/culture page and map 2 values to your stories.',
    'If you have AI projects, connect them to OPUS Agents / agentic orchestration in "Why TraceLink?" – it is where the company is investing right now.',
  ],
}

export const patterns = [
  { title: 'OA', text: '60 min. Either MCQs (time complexity) + 2 coding, or 2–3 coding (graph/DP, one hard) + 1 SQL. Clearing 2 of 3 has been enough.' },
  { title: 'Technical 1', text: 'Self-intro → resume/project deep dive → OOP (4 pillars, inheritance, polymorphism) → 1–3 easy–medium DSA (arrays, strings, binary search) → SQL/DBMS.' },
  { title: 'Technical 2 / Manager', text: 'Follow-ups on OA and projects, more OOP/DBMS (ACID), one harder coding problem or a design task, situational questions.' },
  { title: 'HR', text: '15 min to 1 hr (sometimes a VP). Why TraceLink, long-term goals, higher studies, salary loyalty, family, hobbies, finances.' },
]
