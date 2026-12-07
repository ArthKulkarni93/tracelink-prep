import type { ReactNode } from 'react'
import { ExternalLink } from 'lucide-react'
import type { Source } from '../data'

export function cx(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(' ')
}

type Tone = 'green' | 'gray' | 'amber' | 'red' | 'indigo' | 'blue' | 'violet'

const tones: Record<Tone, string> = {
  green: 'bg-emerald-50 text-emerald-800 ring-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:ring-emerald-900',
  gray: 'bg-zinc-100 text-zinc-700 ring-zinc-200 dark:bg-zinc-800/70 dark:text-zinc-300 dark:ring-zinc-700',
  amber: 'bg-amber-50 text-amber-800 ring-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:ring-amber-900',
  red: 'bg-rose-50 text-rose-800 ring-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:ring-rose-900',
  indigo: 'bg-indigo-50 text-indigo-800 ring-indigo-200 dark:bg-indigo-950/50 dark:text-indigo-300 dark:ring-indigo-900',
  blue: 'bg-sky-50 text-sky-800 ring-sky-200 dark:bg-sky-950/50 dark:text-sky-300 dark:ring-sky-900',
  violet: 'bg-violet-50 text-violet-800 ring-violet-200 dark:bg-violet-950/50 dark:text-violet-300 dark:ring-violet-900',
}

export function Badge({ tone = 'gray', children, title }: { tone?: Tone; children: ReactNode; title?: string }) {
  return (
    <span
      title={title}
      className={cx('inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-medium ring-1 ring-inset', tones[tone])}
    >
      {children}
    </span>
  )
}

export function ExtLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className={cx('inline-flex items-center gap-1 underline-offset-2 hover:underline', className)}
    >
      {children}
      <ExternalLink className="size-3 shrink-0 opacity-60" aria-hidden />
    </a>
  )
}

export function SourceStatus({ source }: { source: Source }) {
  return source.status === 'read' ? (
    <Badge tone="green" title="The full page text was read while building this site">
      read in full
    </Badge>
  ) : (
    <Badge tone="amber" title="This site blocks automated readers – details came from search-engine excerpts of the page. Open the link to read the original.">
      via search excerpts
    </Badge>
  )
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cx('rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900', className)}>
      {children}
    </div>
  )
}

export function SectionTitle({ children, sub }: { children: ReactNode; sub?: ReactNode }) {
  return (
    <div className="mb-3">
      <h2 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">{children}</h2>
      {sub && <p className="mt-0.5 text-sm text-zinc-500 dark:text-zinc-400">{sub}</p>}
    </div>
  )
}
