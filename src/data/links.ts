import type { PracticeLink } from './types'

/** LeetCode problem link */
export const lc = (num: number, slug: string, premium = false): PracticeLink => ({
  label: `LeetCode ${num}${premium ? ' (premium)' : ''}`,
  url: `https://leetcode.com/problems/${slug}/`,
})

/** GeeksforGeeks practice problem link */
export const gfgp = (label: string, path: string): PracticeLink => ({
  label: `GfG: ${label}`,
  url: `https://www.geeksforgeeks.org/problems/${path}`,
})

/** GeeksforGeeks article link */
export const gfga = (label: string, path: string): PracticeLink => ({
  label: `GfG: ${label}`,
  url: `https://www.geeksforgeeks.org/${path}`,
})

export const link = (label: string, url: string): PracticeLink => ({ label, url })

export const SQL50 = link('LeetCode Top SQL 50', 'https://leetcode.com/studyplan/top-sql-50/')
