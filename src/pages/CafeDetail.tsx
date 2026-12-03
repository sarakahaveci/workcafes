import { ArrowLeft, Bookmark, Clock, ExternalLink, MapPin, Plug, Volume1, Wifi } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import WorkMeter from '../components/WorkMeter'
import { useBookmarks } from '../context/BookmarksContext'
import { useCafes } from '../context/CafesContext'
import { mapsUrl, noiseLabel, outletLabel, workScore } from '../lib/score'
import NotFound from './NotFound'

function Stat({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) {
  return (
    <div className="rounded-xl border border-ink/10 bg-white p-4 dark:border-night-line dark:bg-night-raised">
      <Icon size={18} aria-hidden="true" />
      <dt className="mt-3 text-sm text-ink-soft dark:text-paper/70">{label}</dt>
      <dd className="mt-0.5 font-display text-lg font-bold">{value}</dd>
    </div>
  )
}

export default function CafeDetail() {
  const { id } = useParams<{ id: string }>()
  const { cafes } = useCafes()
  const { isSaved, toggle } = useBookmarks()
  const cafe = cafes.find((c) => c.id === id)

  if (!cafe) return <NotFound />

  const saved = isSaved(cafe.id)

  return (
    <article className="pt-8">
      <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline">
        <ArrowLeft size={16} aria-hidden="true" />
        All cafés
      </Link>

      <div className="mt-6 flex flex-wrap items-start justify-between gap-6">
        <div>
          <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{cafe.name}</h1>
          <p className="mt-3 flex items-center gap-2 text-ink-soft dark:text-paper/75">
            <MapPin size={16} aria-hidden="true" />
            {[cafe.address, cafe.neighborhood].filter(Boolean).join(', ')}
          </p>
        </div>
        <WorkMeter score={workScore(cafe)} large />
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <a href={mapsUrl(cafe)} target="_blank" rel="noopener noreferrer" className="btn-primary">
          <ExternalLink size={16} aria-hidden="true" />
          Open in Google Maps
        </a>
        <button type="button" onClick={() => toggle(cafe.id)} aria-pressed={saved} className="btn-ghost">
          <Bookmark size={16} className={saved ? 'fill-volt' : ''} aria-hidden="true" />
          {saved ? 'Saved' : 'Save café'}
        </button>
      </div>

      <dl className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat icon={Wifi} label="Wi-Fi speed" value={cafe.wifiMbps === undefined ? 'Not rated yet' : `${cafe.wifiMbps} Mbps`} />
        <Stat icon={Plug} label="Power" value={cafe.outlets ? outletLabel[cafe.outlets] : 'Not rated yet'} />
        <Stat icon={Volume1} label="Noise" value={cafe.noise ? noiseLabel[cafe.noise] : 'Not rated yet'} />
        <Stat icon={Clock} label="Hours" value={cafe.hours ?? 'Not listed'} />
      </dl>

      <div className="mt-10 max-w-2xl">
        <h2 className="font-display text-2xl font-bold">About this café</h2>
        <p className="mt-3 text-lg leading-relaxed text-ink-soft dark:text-paper/80">{cafe.description}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          <li className="chip">{cafe.placeType}</li>
          {cafe.price && <li className="chip">{cafe.price}</li>}
        </ul>
        {cafe.tags.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-2">
            {cafe.tags.map((tag) => (
              <li key={tag} className="chip">
                {tag}
              </li>
            ))}
          </ul>
        )}
        <p className="mt-6 text-sm text-ink-soft dark:text-paper/60">Added by {cafe.submittedBy}</p>
      </div>
    </article>
  )
}
