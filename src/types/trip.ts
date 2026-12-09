export type TripType = 'trek' | 'weekend' | 'backpacking' | 'roadtrip'
export type Difficulty = 'easy' | 'moderate' | 'challenging' | 'tough'

export interface ItineraryDay {
  day: number
  title: string
  description: string
  meals?: string[]
  stay?: string
}

export interface TripDate {
  id: string
  startDate: string
  endDate: string
  slotsTotal: number
  slotsLeft: number
  priceOverride?: number
}

export interface Trip {
  slug: string
  title: string
  type: TripType
  region: string
  location: string
  durationDays: number
  basePrice: number
  difficulty: Difficulty
  summary: string
  heroImage: string
  gallery: string[]
  itinerary: ItineraryDay[]
  inclusions: string[]
  exclusions: string[]
  thingsToCarry: string[]
  safetyNotes: string[]
  faqs: { q: string; a: string }[]
  dates: TripDate[]
  featured?: boolean
}

export type TripStatus = 'draft' | 'published'

/** A trip as the admin sees it: the public shape plus workflow and booking-form fields. */
export interface AdminTrip extends Trip {
  status: TripStatus
  gstPercent: number
  /** Ordered clause strings, a snapshot copied from the template at save time. */
  terms: string[]
  termsTemplateId: string | null
  createdAt: string
  updatedAt: string
}
