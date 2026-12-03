import { Bookmark, Moon, Plug, Volume1, Volume2, VolumeX, Wifi } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useBookmarks } from '../context/BookmarksContext'
import { noiseLabel, outletLabel, workScore } from '../lib/score'
import type { Cafe } from '../types'
import WorkMeter from './WorkMeter'

const noiseIcon = { quiet: VolumeX, moderate: Volume1, loud: Volume2 }

export default function CafeCard({ cafe }: { cafe: Cafe }) {
  const { isSaved, toggle } = useBookmarks()
  const saved = isSaved(cafe.id)
  const NoiseIcon = cafe.noise ? noiseIcon[cafe.noise] : null
  const place = [cafe.neighborhood, cafe.address?.split(',')[0]].filter(Boolean).join(', ')

  return (
    <article className="relative flex flex-col gap-4 rounded-2xl border border-ink/10 bg-white p-5 transition-shadow hover:shadow-lg dark:border-night-line dark:bg-night-raised">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-display text-xl font-bold leading-tight">
            <Link to={`/cafe/${cafe.id}`} className="after:absolute after:inset-0 after:rounded-2xl">
              {cafe.name}
            </Link>
          </h3>
          <p className="mt-1 truncate text-sm text-ink-soft dark:text-paper/70">{place}</p>
        </div>
        <button
          type="button"
          onClick={() => toggle(cafe.id)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${cafe.name} from saved` : `Save ${cafe.name}`}
          className="relative z-10 rounded-lg p-2 hover:bg-ink/5 dark:hover:bg-paper/10"
        >
          <Bookmark size={20} className={saved ? 'fill-volt text-ink dark:text-volt' : ''} aria-hidden="true" />
        </button>
      </div>

      <WorkMeter score={workScore(cafe)} />

      <ul className="flex flex-wrap gap-2">
        <li className="chip">{cafe.placeType}</li>
        {cafe.price && <li className="chip">{cafe.price}</li>}
        {cafe.wifiMbps !== undefined && (
          <li className="chip">
            <Wifi size={14} aria-hidden="true" />
            {cafe.wifiMbps} Mbps
          </li>
        )}
        {cafe.outlets && (
          <li className="chip">
            <Plug size={14} aria-hidden="true" />
            {outletLabel[cafe.outlets]}
          </li>
        )}
        {cafe.noise && NoiseIcon && (
          <li className="chip">
            <NoiseIcon size={14} aria-hidden="true" />
            {noiseLabel[cafe.noise]}
          </li>
        )}
        {cafe.opensLate && (
          <li className="chip">
            <Moon size={14} aria-hidden="true" />
            Open late
          </li>
        )}
      </ul>
    </article>
  )
}
