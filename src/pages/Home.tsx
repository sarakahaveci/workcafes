import { useMemo, useState } from 'react'
import { Bookmark, Moon, Plug, Search, VolumeX, Wifi } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import CafeCard from '../components/CafeCard'
import EmptyState from '../components/EmptyState'
import { useBookmarks } from '../context/BookmarksContext'
import { useCafes } from '../context/CafesContext'
import { applyFilters, categoryLabel } from '../lib/score'
import type { Category, Filters, SortKey } from '../types'

const initialFilters: Filters = {
  query: '',
  neighborhood: '',
  category: '',
  fastWifi: false,
  outlets: false,
  quiet: false,
  lateNight: false,
  savedOnly: false,
}

type ToggleKey = 'fastWifi' | 'outlets' | 'quiet' | 'lateNight' | 'savedOnly'

const toggles: { key: ToggleKey; label: string; icon: LucideIcon }[] = [
  { key: 'fastWifi', label: 'Fast Wi-Fi', icon: Wifi },
  { key: 'outlets', label: 'Power outlets', icon: Plug },
  { key: 'quiet', label: 'Quiet', icon: VolumeX },
  { key: 'lateNight', label: 'Open late', icon: Moon },
  { key: 'savedOnly', label: 'Saved', icon: Bookmark },
]

export default function Home({ onAddCafe }: { onAddCafe: () => void }) {
  const { cafes, loading } = useCafes()
  const { ids } = useBookmarks()
  const [filters, setFilters] = useState<Filters>(initialFilters)
  const [sort, setSort] = useState<SortKey>('score')

  const neighborhoods = useMemo(
    () => Array.from(new Set(cafes.map((c) => c.neighborhood))).sort((a, b) => a.localeCompare(b)),
    [cafes],
  )
  const results = useMemo(() => applyFilters(cafes, filters, ids, sort), [cafes, filters, ids, sort])

  const activeCount =
    toggles.filter((t) => filters[t.key]).length + (filters.neighborhood ? 1 : 0) + (filters.category ? 1 : 0) + (filters.query ? 1 : 0)

  return (
    <>
      <section className="pb-8 pt-12 sm:pt-16">
        <h1 className="max-w-3xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
          Find a table where the work gets done.
        </h1>
        <p className="mt-5 max-w-xl text-lg text-ink-soft dark:text-paper/75">
          Cafés and coworking spaces rated on what matters to remote workers: Wi-Fi speed, power outlets, noise and closing time.
        </p>

        <div className="relative mt-8 max-w-2xl">
          <label htmlFor="search" className="sr-only">
            Search by name, address or neighborhood
          </label>
          <Search
            size={20}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/50 dark:text-paper/50"
            aria-hidden="true"
          />
          <input
            id="search"
            type="search"
            value={filters.query}
            onChange={(e) => setFilters((f) => ({ ...f, query: e.target.value }))}
            placeholder="Search by name, address or neighborhood"
            className="field py-4 pl-12 text-base"
          />
        </div>
      </section>

      <section aria-label="Filters" className="flex flex-wrap items-center gap-2 border-y border-ink/10 py-4 dark:border-night-line">
        {toggles.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            type="button"
            className="chip-toggle"
            aria-pressed={filters[key]}
            onClick={() => setFilters((f) => ({ ...f, [key]: !f[key] }))}
          >
            <Icon size={14} aria-hidden="true" />
            {label}
          </button>
        ))}
        <label htmlFor="category" className="sr-only">
          Type of place
        </label>
        <select
          id="category"
          value={filters.category}
          onChange={(e) => setFilters((f) => ({ ...f, category: e.target.value as '' | Category }))}
          className="field w-auto py-1.5"
        >
          <option value="">All types</option>
          {(Object.keys(categoryLabel) as Category[]).map((key) => (
            <option key={key} value={key}>
              {categoryLabel[key]}
            </option>
          ))}
        </select>
        <label htmlFor="neighborhood" className="sr-only">
          Neighborhood
        </label>
        <select
          id="neighborhood"
          value={filters.neighborhood}
          onChange={(e) => setFilters((f) => ({ ...f, neighborhood: e.target.value }))}
          className="field w-auto py-1.5"
        >
          <option value="">All neighborhoods</option>
          {neighborhoods.map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
        {activeCount > 0 && (
          <button type="button" className="text-sm font-semibold underline underline-offset-4" onClick={() => setFilters(initialFilters)}>
            Clear filters
          </button>
        )}
      </section>

      <div className="flex items-center justify-between gap-4 py-5">
        <p className="text-sm text-ink-soft dark:text-paper/70" aria-live="polite">
          {loading ? 'Loading cafés' : `${results.length} ${results.length === 1 ? 'café' : 'cafés'}`}
        </p>
        <div className="flex items-center gap-2">
          <label htmlFor="sort" className="text-sm text-ink-soft dark:text-paper/70">
            Sort by
          </label>
          <select id="sort" value={sort} onChange={(e) => setSort(e.target.value as SortKey)} className="field w-auto py-1.5">
            <option value="score">Best for work</option>
            <option value="wifi">Fastest Wi-Fi</option>
            <option value="name">Name</option>
          </select>
        </div>
      </div>

      {results.length === 0 ? (
        <EmptyState onReset={() => setFilters(initialFilters)} onAddCafe={onAddCafe} />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((cafe) => (
            <CafeCard key={cafe.id} cafe={cafe} />
          ))}
        </div>
      )}
    </>
  )
}
