import { useState } from 'react'
import { Check, ChevronDown, Flame, Star, TriangleAlert } from 'lucide-react'
import { categoryById, sourceById, type Question } from '../data'
import { Badge, ExtLink, cx } from './ui'

interface Props {
  q: Question
  done: boolean
  starred: boolean
  onToggleDone: () => void
  onToggleStar: () => void
  showCategory?: boolean
  defaultOpen?: boolean
}

const diffTone = { Easy: 'green', Medium: 'amber', Hard: 'red' } as const

export function QuestionCard({ q, done, starred, onToggleDone, onToggleStar, showCategory, defaultOpen }: Props) {
  const [open, setOpen] = useState(!!defaultOpen)
  const reported = q.evidence === 'reported'

  return (
    <article
      id={q.id}
      className={cx(
        'group rounded-xl border bg-white p-4 transition-colors dark:bg-zinc-900',
        reported ? 'border-zinc-200 dark:border-zinc-800' : 'border-dashed border-zinc-300 dark:border-zinc-700',
        done && 'opacity-60',
      )}
    >
      <div className="flex items-start gap-3">
        <button
          onClick={onToggleDone}
          aria-label={done ? 'Mark as not done' : 'Mark as done'}
          className={cx(
            'mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border transition-colors',
            done
              ? 'border-emerald-600 bg-emerald-600 text-white'
              : 'border-zinc-300 hover:border-emerald-500 dark:border-zinc-600',
          )}
        >
          {done && <Check className="size-3.5" strokeWidth={3} />}
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <h3 className={cx('font-medium leading-snug text-zinc-900 dark:text-zinc-50', done && 'line-through decoration-zinc-400')}>
              {q.title}
            </h3>
            <button
              onClick={onToggleStar}
              aria-label={starred ? 'Unstar' : 'Star'}
              className={cx(
                'shrink-0 rounded p-0.5 transition-colors',
                starred ? 'text-amber-500' : 'text-zinc-300 hover:text-amber-400 dark:text-zinc-600',
              )}
            >
              <Star className="size-4" fill={starred ? 'currentColor' : 'none'} />
            </button>
          </div>

          <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
            {reported ? (
              <Badge tone="indigo" title="This question/topic appears in a TraceLink interview write-up">
                Asked at TraceLink
              </Badge>
            ) : q.evidence === 'jd' ? (
              <Badge tone="violet" title="Not in interview write-ups yet, but explicitly required in a TraceLink job posting">
                In TraceLink AI job posts
              </Badge>
            ) : (
              <Badge tone="gray" title="Not seen verbatim – the standard follow-up to something TraceLink did ask">
                Prep
              </Badge>
            )}
            {q.hot && (
              <Badge tone="red" title="Highest-yield: prepare this first">
                <Flame className="size-3" /> high-yield
              </Badge>
            )}
            {q.difficulty && <Badge tone={diffTone[q.difficulty]}>{q.difficulty}</Badge>}
            {q.round && q.round !== 'Any' && <Badge tone="blue">{q.round}</Badge>}
            {showCategory && <Badge>{categoryById[q.category].short}</Badge>}
          </div>

          {q.prompt !== q.title && <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">{q.prompt}</p>}

          {q.caveat && (
            <p className="mt-2 flex items-start gap-1.5 text-xs text-amber-700 dark:text-amber-400">
              <TriangleAlert className="mt-px size-3.5 shrink-0" /> {q.caveat}
            </p>
          )}

          {q.practice && q.practice.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
              <span className="text-xs font-medium uppercase tracking-wide text-zinc-400">Practice</span>
              {q.practice.map((p) => (
                <ExtLink key={p.url} href={p.url} className="font-medium text-indigo-700 dark:text-indigo-400">
                  {p.label}
                </ExtLink>
              ))}
            </div>
          )}

          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
            <span className="text-xs font-medium uppercase tracking-wide text-zinc-400">
              {reported ? 'Asked in' : q.evidence === 'jd' ? 'From job post' : 'Based on'}
            </span>
            {q.sources.map((id) => {
              const s = sourceById[id]
              if (!s) return null
              return (
                <ExtLink key={id} href={s.url} className="text-zinc-600 dark:text-zinc-400">
                  {s.site} · {s.role.replace(/\s*\(.*\)/, '')} · {s.when.replace('Updated ', '')}
                </ExtLink>
              )
            })}
          </div>

          <button
            onClick={() => setOpen((o) => !o)}
            className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            <ChevronDown className={cx('size-4 transition-transform', open && 'rotate-180')} />
            {open ? 'Hide approach' : 'Show approach / answer'}
          </button>
          {open && (
            <div className="mt-2 whitespace-pre-line rounded-lg bg-zinc-50 p-3 text-sm leading-relaxed text-zinc-800 dark:bg-zinc-800/60 dark:text-zinc-200">
              {q.answer}
              {q.why && <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">Why it's here: {q.why}</p>}
            </div>
          )}
        </div>
      </div>
    </article>
  )
}
