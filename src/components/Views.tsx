import { useMemo, useState } from 'react'
import { ArrowRight, Flame, Info } from 'lucide-react'
import {
  categories,
  company,
  excludedFrontend,
  patterns,
  questions,
  sourceById,
  sources,

  type Source,
} from '../data'
import { QuestionCard } from './QuestionCard'
import { Badge, Card, ExtLink, SectionTitle, SourceStatus, cx } from './ui'

interface Progress {
  done: Set<string>
  starred: Set<string>
  toggleDone: (id: string) => void
  toggleStar: (id: string) => void
}

/* ───────────────────────── OVERVIEW ───────────────────────── */

export function Overview({ go, ...p }: Progress & { go: (view: string, param?: string) => void }) {
  const reported = questions.filter((q) => q.evidence === 'reported').length
  const jd = questions.filter((q) => q.evidence === 'jd').length
  const hot = questions.filter((q) => q.hot)
  const hotDone = hot.filter((q) => p.done.has(q.id)).length

  return (
    <div className="flex flex-col gap-8">
      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {[
          { n: reported, l: 'questions actually asked at TraceLink' },
          { n: jd, l: 'required in TraceLink AI job posts' },
          { n: questions.length - reported - jd, l: 'prep questions around them' },
          { n: sources.length, l: 'sources, each linked' },
          { n: `${hotDone}/${hot.length}`, l: 'high-yield done' },
        ].map((s) => (
          <Card key={s.l}>
            <div className="text-2xl font-semibold tabular-nums tracking-tight">{s.n}</div>
            <div className="text-sm text-zinc-500 dark:text-zinc-400">{s.l}</div>
          </Card>
        ))}
      </section>

      <section>
        <SectionTitle sub="Pieced together from every write-up below (2021–2026, mostly Pune campus drives).">
          What the process looks like
        </SectionTitle>
        <ol className="grid gap-3 md:grid-cols-4">
          {patterns.map((s, i) => (
            <li key={s.title}>
              <Card className="h-full">
                <div className="mb-1 flex items-center gap-2">
                  <span className="grid size-6 place-items-center rounded-full bg-indigo-600 text-xs font-semibold text-white">{i + 1}</span>
                  <span className="font-medium">{s.title}</span>
                </div>
                <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{s.text}</p>
              </Card>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <SectionTitle sub="Browse by area. Counts show done / total.">Sections</SectionTitle>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => {
            const qs = questions.filter((q) => q.category === c.id)
            const done = qs.filter((q) => p.done.has(q.id)).length
            const rep = qs.filter((q) => q.evidence === 'reported').length
            const job = qs.filter((q) => q.evidence === 'jd').length
            return (
              <button key={c.id} onClick={() => go('questions', c.id)} className="text-left">
                <Card className="h-full transition-colors hover:border-indigo-300 dark:hover:border-indigo-700">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{c.label}</span>
                    <ArrowRight className="size-4 text-zinc-400" />
                  </div>
                  <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{c.blurb}</p>
                  <div className="mt-3 flex items-center gap-2 text-xs text-zinc-500">
                    {rep > 0 && <Badge tone="indigo">{rep} asked</Badge>}
                    {job > 0 && <Badge tone="violet">{job} job-post</Badge>}
                    {qs.length - rep - job > 0 && <Badge>{qs.length - rep - job} prep</Badge>}
                    <span className="ml-auto tabular-nums">
                      {done}/{qs.length}
                    </span>
                  </div>
                  <div className="mt-2 h-1 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                    <div className="h-full bg-emerald-500" style={{ width: `${(done / qs.length) * 100}%` }} />
                  </div>
                </Card>
              </button>
            )
          })}
        </div>
      </section>

      <section>
        <SectionTitle
          sub={
            <>
              <Flame className="mr-1 inline size-3.5 text-rose-500" />
              If you only have a few days, do these first. Each was asked at TraceLink or sits right next to something that was.
            </>
          }
        >
          High-yield list
        </SectionTitle>
        <div className="flex flex-col gap-3">
          {hot.map((q) => (
            <QuestionCard
              key={q.id}
              q={q}
              showCategory
              done={p.done.has(q.id)}
              starred={p.starred.has(q.id)}
              onToggleDone={() => p.toggleDone(q.id)}
              onToggleStar={() => p.toggleStar(q.id)}
            />
          ))}
        </div>
      </section>

      <section>
        <Card className="border-amber-200 bg-amber-50/60 dark:border-amber-900 dark:bg-amber-950/20">
          <div className="flex gap-3">
            <Info className="mt-0.5 size-4 shrink-0 text-amber-600" />
            <div className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
              <p className="font-medium text-zinc-900 dark:text-zinc-100">How to read this site</p>
              <ul className="mt-1 list-disc space-y-1 pl-4">
                <li>
                  <Badge tone="indigo">Asked at TraceLink</Badge> means the question or topic appears in a real TraceLink interview write-up, linked
                  under "Asked in".
                </li>
                <li>
                  <Badge tone="violet">In TraceLink AI job posts</Badge> means no interview write-up has mentioned it yet, but TraceLink's own
                  Pune AI job postings (Agentic AI Engineer, ML Engineer – Agentic Systems Validation, SDET – Agentic AI) list it as a requirement.
                </li>
                <li>
                  <Badge>Prep</Badge> means it was not seen word for word, but it is the standard follow-up to something TraceLink did ask or require.
                </li>
                <li>
                  LeetCode, Glassdoor, AmbitionBox and Medium block automated readers, so details from them came from search-engine excerpts (
                  <Badge tone="amber">via search excerpts</Badge>). Click through to read the original. GeeksforGeeks pages were read in full.
                </li>
                <li>
                  Frontend-only questions were left out on purpose:{' '}
                  {excludedFrontend.map((e, i) => (
                    <span key={e.what}>
                      {e.what} (<ExtLink href={sourceById[e.source].url}>{sourceById[e.source].site}</ExtLink>){i < excludedFrontend.length - 1 ? '; ' : '.'}
                    </span>
                  ))}
                </li>
              </ul>
            </div>
          </div>
        </Card>
      </section>
    </div>
  )
}

/* ───────────────────────── EXPERIENCES ───────────────────────── */

export function Experiences({ go }: { go: (view: string, param?: string) => void }) {
  const sites = ['All', ...new Set(sources.map((s) => s.site))]
  const [site, setSite] = useState('All')

  const qCount = useMemo(() => {
    const m = new Map<string, number>()
    for (const q of questions) for (const s of q.sources) if (q.evidence !== 'prep') m.set(s, (m.get(s) ?? 0) + 1)
    return m
  }, [])

  const shown = sources.filter((s) => site === 'All' || s.site === site)

  return (
    <div>
      <SectionTitle sub="Every interview experience and question list used to build this site. Click a title to open the original.">
        Interview experiences & sources
      </SectionTitle>
      <div className="mb-4 flex flex-wrap gap-1.5">
        {sites.map((s) => (
          <button
            key={s}
            onClick={() => setSite(s)}
            className={cx(
              'rounded-full px-3 py-1 text-sm ring-1 ring-inset transition-colors',
              site === s
                ? 'bg-zinc-900 text-white ring-zinc-900 dark:bg-zinc-100 dark:text-zinc-900 dark:ring-zinc-100'
                : 'text-zinc-600 ring-zinc-200 hover:bg-zinc-50 dark:text-zinc-400 dark:ring-zinc-700 dark:hover:bg-zinc-800',
            )}
          >
            {s}
          </button>
        ))}
      </div>
      <div className="flex flex-col gap-3">
        {shown.map((s) => (
          <ExperienceCard key={s.id} s={s} count={qCount.get(s.id) ?? 0} go={go} />
        ))}
      </div>
    </div>
  )
}

function ExperienceCard({ s, count, go }: { s: Source; count: number; go: (view: string, param?: string) => void }) {
  return (
    <Card>
      <div className="flex flex-wrap items-center gap-1.5 text-xs">
        <Badge tone="blue">{s.site}</Badge>
        <SourceStatus source={s} />
        {s.outcome && <Badge tone={/not|reject/i.test(s.outcome) ? 'red' : 'gray'}>{s.outcome}</Badge>}
      </div>
      <h3 className="mt-2 font-medium">
        <ExtLink href={s.url} className="text-zinc-900 dark:text-zinc-50">
          {s.title}
        </ExtLink>
      </h3>
      <p className="mt-0.5 text-sm text-zinc-500 dark:text-zinc-400">
        {s.role} · {s.when}
        {s.location ? ` · ${s.location}` : ''}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">{s.summary}</p>
      {s.rounds && (
        <ol className="mt-3 space-y-2 border-l-2 border-indigo-200 pl-4 dark:border-indigo-900">
          {s.rounds.map((r) => (
            <li key={r.name} className="text-sm">
              <span className="font-medium text-zinc-900 dark:text-zinc-100">{r.name}: </span>
              <span className="text-zinc-600 dark:text-zinc-400">{r.detail}</span>
            </li>
          ))}
        </ol>
      )}
      {count > 0 && (
        <button
          onClick={() => go('source', s.id)}
          className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-indigo-700 hover:underline dark:text-indigo-400"
        >
          See the {count} question{count > 1 ? 's' : ''} from this source <ArrowRight className="size-3.5" />
        </button>
      )}
    </Card>
  )
}

export function SourceQuestions({ id, go, ...p }: Progress & { id: string; go: (view: string, param?: string) => void }) {
  const s = sourceById[id]
  if (!s) return <p className="text-sm text-zinc-500">Unknown source.</p>
  const qs = questions.filter((q) => q.evidence !== 'prep' && q.sources.includes(id))
  return (
    <div className="flex flex-col gap-4">
      <button onClick={() => go('experiences')} className="self-start text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100">
        ← All experiences
      </button>
      <ExperienceCard s={s} count={0} go={go} />
      <SectionTitle sub="Rewritten in plain words, with practice links and an approach for each.">Questions from this source</SectionTitle>
      <div className="flex flex-col gap-3">
        {qs.map((q) => (
          <QuestionCard
            key={q.id}
            q={q}
            showCategory
            done={p.done.has(q.id)}
            starred={p.starred.has(q.id)}
            onToggleDone={() => p.toggleDone(q.id)}
            onToggleStar={() => p.toggleStar(q.id)}
          />
        ))}
      </div>
    </div>
  )
}

/* ───────────────────────── COMPANY ───────────────────────── */

export function Company() {
  return (
    <div className="flex flex-col gap-8">
      <section>
        <SectionTitle sub="Enough to answer 'What do you know about TraceLink?' and 'Why TraceLink?' well.">Know the company</SectionTitle>
        <Card>
          <dl className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {company.facts.map((f) => (
              <div key={f.k} className="grid gap-1 py-2.5 sm:grid-cols-[160px_1fr]">
                <dt className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{f.k}</dt>
                <dd className="text-sm text-zinc-800 dark:text-zinc-200">{f.v}</dd>
              </div>
            ))}
          </dl>
        </Card>
      </section>
      <section>
        <SectionTitle>HR lessons from real rejections</SectionTitle>
        <ul className="flex flex-col gap-2">
          {company.tips.map((t) => (
            <li key={t}>
              <Card className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">{t}</Card>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <SectionTitle>Read before the interview</SectionTitle>
        <ul className="flex flex-col gap-1.5 text-sm">
          {company.links.map((l) => (
            <li key={l.url}>
              <ExtLink href={l.url} className="text-indigo-700 dark:text-indigo-400">
                {l.label}
              </ExtLink>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

