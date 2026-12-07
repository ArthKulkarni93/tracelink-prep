import { useMemo, useState } from 'react'
import { Flame, Search, X } from 'lucide-react'
import { categories, categoryById, questions, type CategoryId, type Question } from '../data'
import { QuestionCard } from './QuestionCard'
import { cx } from './ui'

type Evidence = 'all' | 'reported' | 'jd' | 'prep'

const evidenceRank = { reported: 0, jd: 1, prep: 2 } as const
type Status = 'all' | 'todo' | 'done' | 'starred'

interface Props {
  category: CategoryId | 'all'
  onCategory: (c: CategoryId | 'all') => void
  done: Set<string>
  starred: Set<string>
  toggleDone: (id: string) => void
  toggleStar: (id: string) => void
}

function matches(q: Question, term: string) {
  if (!term) return true
  const hay = `${q.title} ${q.prompt} ${q.answer} ${q.practice?.map((p) => p.label).join(' ') ?? ''}`.toLowerCase()
  return term
    .toLowerCase()
    .split(/\s+/)
    .every((t) => hay.includes(t))
}

function Seg<T extends string>({ value, options, onChange }: { value: T; options: [T, string][]; onChange: (v: T) => void }) {
  return (
    <div className="inline-flex rounded-lg bg-zinc-100 p-0.5 text-sm dark:bg-zinc-800">
      {options.map(([v, label]) => (
        <button
          key={v}
          onClick={() => onChange(v)}
          className={cx(
            'rounded-md px-2.5 py-1 font-medium transition-colors',
            value === v
              ? 'bg-white text-zinc-900 shadow-sm dark:bg-zinc-950 dark:text-zinc-50'
              : 'text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200',
          )}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

export function QuestionsView({ category, onCategory, done, starred, toggleDone, toggleStar }: Props) {
  const [term, setTerm] = useState('')
  const [evidence, setEvidence] = useState<Evidence>('all')
  const [status, setStatus] = useState<Status>('all')
  const [hotOnly, setHotOnly] = useState(false)

  const filtered = useMemo(
    () =>
      questions.filter(
        (q) =>
          (category === 'all' || q.category === category) &&
          (evidence === 'all' || q.evidence === evidence) &&
          (!hotOnly || q.hot) &&
          (status === 'all' ||
            (status === 'done' && done.has(q.id)) ||
            (status === 'todo' && !done.has(q.id)) ||
            (status === 'starred' && starred.has(q.id))) &&
          matches(q, term),
      ),
    [category, evidence, status, hotOnly, term, done, starred],
  )

  // reported first, then job-post requirements, then prep – keeps the strongest evidence on top
  const sorted = useMemo(
    () => [...filtered].sort((a, b) => evidenceRank[a.evidence] - evidenceRank[b.evidence]),
    [filtered],
  )

  const counts = useMemo(() => {
    const m = new Map<string, { total: number; done: number }>()
    for (const q of questions) {
      const c = m.get(q.category) ?? { total: 0, done: 0 }
      c.total++
      if (done.has(q.id)) c.done++
      m.set(q.category, c)
    }
    return m
  }, [done])

  const cat = category === 'all' ? null : categoryById[category]

  return (
    <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
      {/* Category nav */}
      <nav className="lg:sticky lg:top-20 lg:self-start">
        <ul className="flex gap-1 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
          {[{ id: 'all' as const, label: 'All questions' }, ...categories].map((c) => {
            const n =
              c.id === 'all'
                ? { total: questions.length, done: questions.filter((q) => done.has(q.id)).length }
                : (counts.get(c.id) ?? { total: 0, done: 0 })
            const active = category === c.id
            return (
              <li key={c.id} className="shrink-0">
                <button
                  onClick={() => onCategory(c.id)}
                  className={cx(
                    'flex w-full items-center justify-between gap-3 rounded-lg px-3 py-1.5 text-left text-sm transition-colors',
                    active
                      ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                      : 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800',
                  )}
                >
                  <span className="whitespace-nowrap">{c.label}</span>
                  <span className={cx('text-xs tabular-nums', active ? 'opacity-80' : 'text-zinc-400')}>
                    {n.done}/{n.total}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="min-w-0">
        {cat && (
          <div className="mb-4">
            <h2 className="text-xl font-semibold tracking-tight">{cat.label}</h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">{cat.blurb}</p>
          </div>
        )}

        {/* Filters */}
        <div className="mb-4 flex flex-col gap-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-400" />
            <input
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              placeholder="Search questions, answers, LeetCode numbers…"
              className="w-full rounded-lg border border-zinc-200 bg-white py-2 pl-9 pr-9 text-sm outline-none ring-indigo-500/30 focus:border-indigo-400 focus:ring-4 dark:border-zinc-800 dark:bg-zinc-900"
            />
            {term && (
              <button
                onClick={() => setTerm('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-zinc-400 hover:text-zinc-700"
                aria-label="Clear search"
              >
                <X className="size-4" />
              </button>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Seg
              value={evidence}
              onChange={setEvidence}
              options={[
                ['all', 'All'],
                ['reported', 'Asked at TraceLink'],
                ['jd', 'In AI job posts'],
                ['prep', 'Prep'],
              ]}
            />
            <Seg
              value={status}
              onChange={setStatus}
              options={[
                ['all', 'Any status'],
                ['todo', 'To do'],
                ['done', 'Done'],
                ['starred', '★ Starred'],
              ]}
            />
            <button
              onClick={() => setHotOnly((h) => !h)}
              className={cx(
                'inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-sm font-medium ring-1 ring-inset transition-colors',
                hotOnly
                  ? 'bg-rose-600 text-white ring-rose-600'
                  : 'text-zinc-600 ring-zinc-200 hover:bg-zinc-50 dark:text-zinc-300 dark:ring-zinc-700 dark:hover:bg-zinc-800',
              )}
            >
              <Flame className="size-3.5" /> High-yield only
            </button>
            <span className="ml-auto text-sm tabular-nums text-zinc-500">{sorted.length} shown</span>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {sorted.map((q) => (
            <QuestionCard
              key={q.id}
              q={q}
              done={done.has(q.id)}
              starred={starred.has(q.id)}
              onToggleDone={() => toggleDone(q.id)}
              onToggleStar={() => toggleStar(q.id)}
              showCategory={category === 'all'}
            />
          ))}
          {sorted.length === 0 && (
            <p className="rounded-xl border border-dashed border-zinc-300 p-8 text-center text-sm text-zinc-500 dark:border-zinc-700">
              Nothing matches these filters.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
