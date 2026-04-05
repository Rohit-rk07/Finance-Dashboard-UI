import { useEffect, useMemo, useState } from 'react'
import { readJson, writeJson } from '../lib/storage'

const THEME_KEY = 'finance-dashboard:theme'

type Theme = 'light' | 'dark' | 'system'

function applyTheme(theme: Theme) {
  const root = document.documentElement
  root.classList.remove('dark')
  if (theme === 'dark') root.classList.add('dark')
  if (theme === 'system') {
    const isDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches
    if (isDark) root.classList.add('dark')
  }
}

export function useTheme() {
  const initial = useMemo(() => readJson<Theme>(THEME_KEY) ?? 'system', [])
  const [theme, setTheme] = useState<Theme>(initial)

  useEffect(() => {
    applyTheme(theme)
    writeJson(THEME_KEY, theme)
  }, [theme])

  useEffect(() => {
    if (theme !== 'system') return
    const mql = window.matchMedia?.('(prefers-color-scheme: dark)')
    if (!mql) return
    const handler = () => applyTheme('system')
    mql.addEventListener('change', handler)
    return () => mql.removeEventListener('change', handler)
  }, [theme])

  return { theme, setTheme }
}
