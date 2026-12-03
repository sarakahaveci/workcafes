import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { db } from '../lib/firebase'
import { readJSON, writeJSON } from '../lib/storage'
import { useAuth } from './AuthContext'

const KEY = 'workcafes:bookmarks'

interface BookmarksValue {
  ids: string[]
  isSaved: (id: string) => boolean
  toggle: (id: string) => void
}

const BookmarksContext = createContext<BookmarksValue | null>(null)

export function BookmarksProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const [ids, setIds] = useState<string[]>(() => readJSON<string[]>(KEY, []))

  useEffect(() => {
    if (!db || !user) return
    let active = true
    const ref = doc(db, 'users', user.uid)
    getDoc(ref)
      .then((snap) => {
        if (!active) return
        const remote = (snap.data()?.bookmarks as string[] | undefined) ?? []
        const local = readJSON<string[]>(KEY, [])
        const merged = Array.from(new Set([...local, ...remote]))
        setIds(merged)
        writeJSON(KEY, merged)
        return setDoc(ref, { bookmarks: merged }, { merge: true })
      })
      .catch(() => undefined)
    return () => {
      active = false
    }
  }, [user])

  const toggle = useCallback(
    (id: string) => {
      const next = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]
      setIds(next)
      writeJSON(KEY, next)
      if (db && user) {
        setDoc(doc(db, 'users', user.uid), { bookmarks: next }, { merge: true }).catch(() => undefined)
      }
    },
    [ids, user],
  )

  const isSaved = useCallback((id: string) => ids.includes(id), [ids])
  const value = useMemo(() => ({ ids, isSaved, toggle }), [ids, isSaved, toggle])

  return <BookmarksContext.Provider value={value}>{children}</BookmarksContext.Provider>
}

export function useBookmarks(): BookmarksValue {
  const ctx = useContext(BookmarksContext)
  if (!ctx) throw new Error('useBookmarks must be used inside BookmarksProvider')
  return ctx
}
