import { useCallback, useEffect, useState } from 'react'

/** A Set<string> persisted to localStorage */
export function useStoredSet(key: string) {
  const [set, setSet] = useState<Set<string>>(() => {
    try {
      return new Set(JSON.parse(localStorage.getItem(key) ?? '[]') as string[])
    } catch {
      return new Set()
    }
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify([...set]))
  }, [key, set])

  const toggle = useCallback((id: string) => {
    setSet((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  return [set, toggle] as const
}

export type Theme = 'light' | 'dark'

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('tl-theme') as Theme | null
    if (saved) return saved
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('tl-theme', theme)
  }, [theme])

  return [theme, () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))] as const
}

/** Tiny hash router: #/<view>/<param> */
export function useHashRoute() {
  const read = () => {
    const [view = 'overview', param = ''] = window.location.hash.replace(/^#\/?/, '').split('/')
    return { view, param: decodeURIComponent(param) }
  }
  const [route, setRoute] = useState(read)

  useEffect(() => {
    const onHash = () => setRoute(read())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const go = useCallback((view: string, param = '') => {
    window.location.hash = `/${view}${param ? `/${encodeURIComponent(param)}` : ''}`
    window.scrollTo({ top: 0 })
  }, [])

  return [route, go] as const
}
