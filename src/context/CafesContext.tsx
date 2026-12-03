import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { addDoc, collection, getDocs, orderBy, query } from 'firebase/firestore'
import { seedCafes } from '../data/cafes'
import { db } from '../lib/firebase'
import { readJSON, writeJSON } from '../lib/storage'
import type { Cafe, NewCafeInput } from '../types'
import { useAuth } from './AuthContext'

const LOCAL_KEY = 'workcafes:submitted'

interface CafesValue {
  cafes: Cafe[]
  loading: boolean
  addCafe: (input: NewCafeInput) => Promise<Cafe>
}

const CafesContext = createContext<CafesValue | null>(null)

export function CafesProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const [local, setLocal] = useState<Cafe[]>(() => readJSON<Cafe[]>(LOCAL_KEY, []))
  const [remote, setRemote] = useState<Cafe[]>([])
  const [loading, setLoading] = useState(Boolean(db))

  useEffect(() => {
    if (!db) return
    let active = true
    getDocs(query(collection(db, 'cafes'), orderBy('createdAt', 'desc')))
      .then((snap) => {
        if (!active) return
        setRemote(snap.docs.map((d) => ({ ...(d.data() as Omit<Cafe, 'id'>), id: d.id })))
      })
      .catch(() => undefined)
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const addCafe = useCallback(
    async (input: NewCafeInput): Promise<Cafe> => {
      const base = {
        ...input,
        submittedBy: user?.displayName ?? 'Community',
        createdAt: Date.now(),
      }
      if (db && user) {
        try {
          const ref = await addDoc(collection(db, 'cafes'), { ...base, uid: user.uid })
          const saved: Cafe = { ...base, id: ref.id }
          setRemote((prev) => [saved, ...prev])
          return saved
        } catch {
          void 0
        }
      }
      const saved: Cafe = { ...base, id: `local-${Date.now()}` }
      setLocal((prev) => {
        const next = [saved, ...prev]
        writeJSON(LOCAL_KEY, next)
        return next
      })
      return saved
    },
    [user],
  )

  const cafes = useMemo(() => [...local, ...remote, ...seedCafes], [local, remote])
  const value = useMemo(() => ({ cafes, loading, addCafe }), [cafes, loading, addCafe])

  return <CafesContext.Provider value={value}>{children}</CafesContext.Provider>
}

export function useCafes(): CafesValue {
  const ctx = useContext(CafesContext)
  if (!ctx) throw new Error('useCafes must be used inside CafesProvider')
  return ctx
}
