import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { useCafes } from '../context/CafesContext'
import type { Category, Noise, Outlets } from '../types'

interface Props {
  open: boolean
  onClose: () => void
  onCreated: (id: string) => void
}

interface FormState {
  category: Category
  name: string
  address: string
  neighborhood: string
  wifiMbps: string
  outlets: Outlets
  noise: Noise
  opensLate: boolean
  hours: string
  description: string
}

const placeTypes: Record<Category, string> = {
  cafe: 'Café',
  coworking: 'Coworking space',
  other: 'Other place',
}

const empty: FormState = {
  category: 'cafe',
  name: '',
  address: '',
  neighborhood: '',
  wifiMbps: '',
  outlets: 'some',
  noise: 'moderate',
  opensLate: false,
  hours: '',
  description: '',
}

export default function SubmitCafeModal({ open, onClose, onCreated }: Props) {
  const { addCafe } = useCafes()
  const [form, setForm] = useState<FormState>(empty)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [saving, setSaving] = useState(false)
  const firstRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open) return
    firstRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: value }))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    const next: Partial<Record<keyof FormState, string>> = {}
    if (!form.name.trim()) next.name = 'Enter the café name.'
    if (!form.address.trim()) next.address = 'Enter the street address.'
    if (!form.neighborhood.trim()) next.neighborhood = 'Enter the neighborhood.'
    const mbps = Number(form.wifiMbps)
    if (!form.wifiMbps || Number.isNaN(mbps) || mbps <= 0) next.wifiMbps = 'Enter the Wi-Fi speed in Mbps.'
    setErrors(next)
    if (Object.keys(next).length > 0) return

    setSaving(true)
    const cafe = await addCafe({
      category: form.category,
      placeType: placeTypes[form.category],
      name: form.name.trim(),
      address: form.address.trim(),
      neighborhood: form.neighborhood.trim(),
      wifiMbps: Math.round(mbps),
      outlets: form.outlets,
      noise: form.noise,
      opensLate: form.opensLate,
      hours: form.hours.trim() || 'Hours not listed',
      description: form.description.trim() || 'No description yet.',
      tags: [],
    })
    setSaving(false)
    setForm(empty)
    onCreated(cafe.id)
  }

  const error = (key: keyof FormState) =>
    errors[key] ? (
      <p id={`${key}-error`} className="mt-1 text-sm text-red-700 dark:text-red-400">
        {errors[key]}
      </p>
    ) : null

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center bg-ink/60 p-0 sm:items-center sm:p-6" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-labelledby="submit-title" className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-t-2xl bg-paper p-6 dark:bg-night-raised sm:rounded-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="submit-title" className="font-display text-2xl font-bold">
              Add a place
            </h2>
            <p className="mt-1 text-sm text-ink-soft dark:text-paper/70">Share a place where you get work done.</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-lg p-2 hover:bg-ink/5 dark:hover:bg-paper/10">
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={submit} noValidate className="mt-6 grid gap-4">
          <div>
            <label htmlFor="f-category" className="mb-1 block text-sm font-semibold">Type of place</label>
            <select id="f-category" className="field" value={form.category} onChange={(e) => set('category', e.target.value as Category)}>
              <option value="cafe">Café</option>
              <option value="coworking">Coworking space</option>
              <option value="other">Other place</option>
            </select>
          </div>
          <div>
            <label htmlFor="f-name" className="mb-1 block text-sm font-semibold">Name</label>
            <input ref={firstRef} id="f-name" className="field" value={form.name} onChange={(e) => set('name', e.target.value)} aria-describedby={errors.name ? 'name-error' : undefined} aria-invalid={Boolean(errors.name)} />
            {error('name')}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="f-address" className="mb-1 block text-sm font-semibold">Street address</label>
              <input id="f-address" className="field" value={form.address} onChange={(e) => set('address', e.target.value)} aria-describedby={errors.address ? 'address-error' : undefined} aria-invalid={Boolean(errors.address)} />
              {error('address')}
            </div>
            <div>
              <label htmlFor="f-hood" className="mb-1 block text-sm font-semibold">Neighborhood</label>
              <input id="f-hood" className="field" value={form.neighborhood} onChange={(e) => set('neighborhood', e.target.value)} aria-describedby={errors.neighborhood ? 'neighborhood-error' : undefined} aria-invalid={Boolean(errors.neighborhood)} />
              {error('neighborhood')}
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="f-wifi" className="mb-1 block text-sm font-semibold">Wi-Fi (Mbps)</label>
              <input id="f-wifi" type="number" min="1" inputMode="numeric" className="field" value={form.wifiMbps} onChange={(e) => set('wifiMbps', e.target.value)} aria-describedby={errors.wifiMbps ? 'wifiMbps-error' : undefined} aria-invalid={Boolean(errors.wifiMbps)} />
              {error('wifiMbps')}
            </div>
            <div>
              <label htmlFor="f-outlets" className="mb-1 block text-sm font-semibold">Power outlets</label>
              <select id="f-outlets" className="field" value={form.outlets} onChange={(e) => set('outlets', e.target.value as Outlets)}>
                <option value="plenty">At most tables</option>
                <option value="some">A few</option>
                <option value="none">None</option>
              </select>
            </div>
            <div>
              <label htmlFor="f-noise" className="mb-1 block text-sm font-semibold">Noise level</label>
              <select id="f-noise" className="field" value={form.noise} onChange={(e) => set('noise', e.target.value as Noise)}>
                <option value="quiet">Quiet</option>
                <option value="moderate">Background buzz</option>
                <option value="loud">Lively</option>
              </select>
            </div>
          </div>
          <div className="grid items-end gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="f-hours" className="mb-1 block text-sm font-semibold">Opening hours</label>
              <input id="f-hours" className="field" placeholder="08:00 – 22:00" value={form.hours} onChange={(e) => set('hours', e.target.value)} />
            </div>
            <label className="flex items-center gap-2 pb-2.5 text-sm font-semibold">
              <input type="checkbox" checked={form.opensLate} onChange={(e) => set('opensLate', e.target.checked)} className="h-4 w-4 accent-pine" />
              Open after 22:00
            </label>
          </div>
          <div>
            <label htmlFor="f-desc" className="mb-1 block text-sm font-semibold">What is it like to work here?</label>
            <textarea id="f-desc" rows={3} className="field" value={form.description} onChange={(e) => set('description', e.target.value)} />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-ghost">Cancel</button>
            <button type="submit" disabled={saving} className="btn-primary disabled:opacity-60">
              {saving ? 'Adding' : 'Add café'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
