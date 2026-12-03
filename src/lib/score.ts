import type { Cafe, Category, Filters, Noise, Outlets, SortKey } from '../types'

export function workScore(cafe: Cafe): number | null {
  if (cafe.wifiMbps === undefined || cafe.outlets === undefined || cafe.noise === undefined) return null
  const wifi = cafe.wifiMbps >= 100 ? 30 : cafe.wifiMbps >= 50 ? 22 : cafe.wifiMbps >= 25 ? 12 : 4
  const outlets = cafe.outlets === 'plenty' ? 30 : cafe.outlets === 'some' ? 15 : 0
  const noise = cafe.noise === 'quiet' ? 25 : cafe.noise === 'moderate' ? 15 : 4
  const late = cafe.opensLate ? 15 : 0
  return wifi + outlets + noise + late
}

export const outletLabel: Record<Outlets, string> = {
  plenty: 'Outlets at most tables',
  some: 'A few outlets',
  none: 'No outlets',
}

export const noiseLabel: Record<Noise, string> = {
  quiet: 'Quiet',
  moderate: 'Background buzz',
  loud: 'Lively',
}

export const categoryLabel: Record<Category, string> = {
  cafe: 'Cafés',
  coworking: 'Coworking',
  other: 'Other places',
}

export function mapsUrl(cafe: Cafe): string {
  const parts = [cafe.name, cafe.address, cafe.neighborhood === 'Istanbul' ? '' : cafe.neighborhood, 'Istanbul']
  const query = encodeURIComponent(parts.filter(Boolean).join(', '))
  return `https://www.google.com/maps/search/?api=1&query=${query}`
}

export function applyFilters(cafes: Cafe[], filters: Filters, saved: string[], sort: SortKey): Cafe[] {
  const q = filters.query.trim().toLowerCase()
  const result = cafes.filter((cafe) => {
    if (q) {
      const haystack = `${cafe.name} ${cafe.address ?? ''} ${cafe.neighborhood} ${cafe.placeType} ${cafe.tags.join(' ')}`.toLowerCase()
      if (!haystack.includes(q)) return false
    }
    if (filters.neighborhood && cafe.neighborhood !== filters.neighborhood) return false
    if (filters.category && cafe.category !== filters.category) return false
    if (filters.fastWifi && (cafe.wifiMbps ?? 0) < 50) return false
    if (filters.outlets && (cafe.outlets === undefined || cafe.outlets === 'none')) return false
    if (filters.quiet && cafe.noise !== 'quiet') return false
    if (filters.lateNight && !cafe.opensLate) return false
    if (filters.savedOnly && !saved.includes(cafe.id)) return false
    return true
  })
  return result.sort((a, b) => {
    if (sort === 'wifi') return (b.wifiMbps ?? -1) - (a.wifiMbps ?? -1)
    if (sort === 'name') return a.name.localeCompare(b.name)
    return (workScore(b) ?? -1) - (workScore(a) ?? -1) || a.name.localeCompare(b.name)
  })
}
