export type Outlets = 'plenty' | 'some' | 'none'
export type Noise = 'quiet' | 'moderate' | 'loud'
export type Category = 'cafe' | 'coworking' | 'other'

export interface Cafe {
  id: string
  name: string
  category: Category
  placeType: string
  neighborhood: string
  address?: string
  price?: string
  wifiMbps?: number
  outlets?: Outlets
  noise?: Noise
  opensLate?: boolean
  hours?: string
  description: string
  tags: string[]
  submittedBy: string
  createdAt: number
}

export type NewCafeInput = Omit<Cafe, 'id' | 'submittedBy' | 'createdAt'>

export interface Filters {
  query: string
  neighborhood: string
  category: '' | Category
  fastWifi: boolean
  outlets: boolean
  quiet: boolean
  lateNight: boolean
  savedOnly: boolean
}

export type SortKey = 'score' | 'wifi' | 'name'
