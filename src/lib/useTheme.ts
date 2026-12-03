import { useCallback, useState } from 'react'
import { readJSON, writeJSON } from './storage'

const KEY = 'workcafes:theme'

export function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))

  const toggle = useCallback(() => {
    const next = !dark
    document.documentElement.classList.toggle('dark', next)
    writeJSON(KEY, next ? 'dark' : 'light')
    setDark(next)
  }, [dark])

  return { dark, toggle, stored: readJSON<string | null>(KEY, null) }
}
