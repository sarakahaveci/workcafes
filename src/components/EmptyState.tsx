import { SearchX } from 'lucide-react'

interface Props {
  onReset: () => void
  onAddCafe: () => void
}

export default function EmptyState({ onReset, onAddCafe }: Props) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed border-ink/25 px-6 py-16 text-center dark:border-night-line">
      <SearchX size={32} aria-hidden="true" />
      <h3 className="mt-4 font-display text-2xl font-bold">No cafés match these filters</h3>
      <p className="mt-2 max-w-md text-ink-soft dark:text-paper/70">
        Clear a filter to see more spots, or add the place you work from.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={onReset} className="btn-ghost">
          Clear filters
        </button>
        <button type="button" onClick={onAddCafe} className="btn-primary">
          Add a café
        </button>
      </div>
    </div>
  )
}
