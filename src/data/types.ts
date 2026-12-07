export type CategoryId =
  | 'oa'
  | 'dsa'
  | 'oop'
  | 'dbms'
  | 'oscn'
  | 'design'
  | 'ml'
  | 'llm'
  | 'agents'
  | 'devops'
  | 'projects'
  | 'puzzles'
  | 'hr'
  | 'sdet'

export interface Category {
  id: CategoryId
  label: string
  short: string
  blurb: string
}

/**
 * reported – this exact question/topic shows up in a TraceLink interview write-up (see sources)
 * jd       – not seen in an interview write-up, but explicitly required in a TraceLink job posting
 * prep     – not seen verbatim, but the standard follow-up to something TraceLink did ask or require
 */
export type Evidence = 'reported' | 'jd' | 'prep'

export type Round = 'OA' | 'Technical' | 'Managerial' | 'HR' | 'Any'

export interface PracticeLink {
  label: string
  url: string
}

export interface Question {
  id: string
  category: CategoryId
  title: string
  /** The question in plain words */
  prompt: string
  evidence: Evidence
  round?: Round
  difficulty?: 'Easy' | 'Medium' | 'Hard'
  /** Source ids (see sources.ts) where this was reported, or where the parent topic was reported */
  sources: string[]
  practice?: PracticeLink[]
  /** Short approach / model answer */
  answer: string
  /** Why a prep item is here */
  why?: string
  /** Shown when the only source is weak (AI-drafted page, experienced-hire role, etc.) */
  caveat?: string
  /** Marked as highest-yield on the overview */
  hot?: boolean
}

/**
 * read    – full page text was read for this site
 * excerpt – the site blocks automated readers; details come from search-engine excerpts of the page
 */
export type ReadStatus = 'read' | 'excerpt'

export interface Source {
  id: string
  site:
    | 'LeetCode'
    | 'GeeksforGeeks'
    | 'Glassdoor'
    | 'AmbitionBox'
    | 'Medium'
    | 'SoftwareTestingo'
    | 'JustCrackInterview'
    | 'TraceLink'
    | 'Job posting'
  title: string
  url: string
  role: string
  when: string
  location?: string
  outcome?: string
  status: ReadStatus
  summary: string
  rounds?: { name: string; detail: string }[]
}
