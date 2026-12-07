import { Moon, Sun } from 'lucide-react'
import { categories, questions, type CategoryId } from './data'
import { useHashRoute, useStoredSet, useTheme } from './hooks'
import { QuestionsView } from './components/QuestionsView'
import { Company, Experiences, Overview, SourceQuestions } from './components/Views'
import { cx } from './components/ui'

const tabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'questions', label: 'Questions' },
  { id: 'experiences', label: 'Experiences & sources' },
  { id: 'company', label: 'Company' },
]

export default function App() {
  const [theme, toggleTheme] = useTheme()
  const [route, go] = useHashRoute()
  const [done, toggleDone] = useStoredSet('tl-done')
  const [starred, toggleStar] = useStoredSet('tl-star')

  const progress = { done, starred, toggleDone, toggleStar }
  const doneCount = questions.filter((q) => done.has(q.id)).length
  const pct = Math.round((doneCount / questions.length) * 100)

  const activeTab = route.view === 'source' ? 'experiences' : route.view
  const cat: CategoryId | 'all' = categories.some((c) => c.id === route.param) ? (route.param as CategoryId) : 'all'

  return (
    <div className="min-h-dvh bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <header className="sticky top-0 z-10 border-b border-zinc-200 bg-white/85 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/85">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
          <button onClick={() => go('overview')} className="text-left">
            <div className="text-[15px] font-semibold tracking-tight">TraceLink Interview Prep</div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400">SDE &amp; AI internship · OA, DSA, OOP, DBMS, AI/LLM/agents, HR</div>
          </button>
          <div className="ml-auto hidden items-center gap-2 sm:flex" title={`${doneCount} of ${questions.length} done`}>
            <div className="h-1.5 w-32 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
              <div className="h-full bg-emerald-500 transition-all" style={{ width: `${pct}%` }} />
            </div>
            <span className="text-xs tabular-nums text-zinc-500">
              {doneCount}/{questions.length}
            </span>
          </div>
          <button
            onClick={toggleTheme}
            className="ml-auto rounded-lg p-2 text-zinc-500 hover:bg-zinc-100 sm:ml-0 dark:hover:bg-zinc-800"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
        </div>
        <nav className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => go(t.id)}
              className={cx(
                'whitespace-nowrap border-b-2 px-3 py-2 text-sm font-medium transition-colors',
                activeTab === t.id
                  ? 'border-indigo-600 text-zinc-900 dark:text-zinc-50'
                  : 'border-transparent text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200',
              )}
            >
              {t.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        {activeTab === 'questions' ? (
          <QuestionsView category={cat} onCategory={(c) => go('questions', c === 'all' ? '' : c)} {...progress} />
        ) : route.view === 'source' ? (
          <SourceQuestions id={route.param} go={go} {...progress} />
        ) : activeTab === 'experiences' ? (
          <Experiences go={go} />
        ) : activeTab === 'company' ? (
          <Company />
        ) : (
          <Overview go={go} {...progress} />
        )}
      </main>

      <footer className="mx-auto max-w-6xl px-4 pb-10 pt-4 text-xs text-zinc-400">
        Compiled from public interview write-ups (LeetCode, GeeksforGeeks, Glassdoor, AmbitionBox, Medium and others). Progress is saved in this
        browser.
      </footer>
    </div>
  )
}
