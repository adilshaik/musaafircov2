import type { Difficulty, AdminTrip, Trip, TripStatus, TripType } from '@/types/trip'
import type { FieldErrors } from '@/components/admin/fieldErrors'

export interface DraftDay {
  title: string
  description: string
  meals: string[]
  stay: string
}

export interface DraftFaq {
  q: string
  a: string
}

export interface DraftDeparture {
  /** Present for departures that already exist. Kept so bookings stay linked. */
  id?: string
  startDate: string
  endDate: string
  slotsTotal: string
  priceOverride: string
}

/** Form state. Numbers are kept as text so half-typed values survive. */
export interface TripDraft {
  slug: string
  title: string
  type: TripType
  region: string
  location: string
  durationDays: string
  basePrice: string
  difficulty: Difficulty
  summary: string
  heroImage: string
  gallery: string[]
  itinerary: DraftDay[]
  inclusions: string[]
  exclusions: string[]
  thingsToCarry: string[]
  safetyNotes: string[]
  faqs: DraftFaq[]
  departures: DraftDeparture[]
  featured: boolean
  gstPercent: string
  termsTemplateId: string
  terms: string[]
}

export interface DraftSectionProps {
  draft: TripDraft
  onChange: (patch: Partial<TripDraft>) => void
  errors: FieldErrors
}

export const DEFAULT_GST_PERCENT = '5'

export const emptyDay = (): DraftDay => ({ title: '', description: '', meals: [], stay: '' })

export function emptyDraft(): TripDraft {
  return {
    slug: '',
    title: '',
    type: 'trek',
    region: '',
    location: '',
    durationDays: '',
    basePrice: '',
    difficulty: 'easy',
    summary: '',
    heroImage: '',
    gallery: [],
    itinerary: [emptyDay()],
    inclusions: [],
    exclusions: [],
    thingsToCarry: [],
    safetyNotes: [],
    faqs: [],
    departures: [],
    featured: false,
    gstPercent: DEFAULT_GST_PERCENT,
    termsTemplateId: '',
    terms: [],
  }
}

export function draftFromTrip(trip: AdminTrip): TripDraft {
  return {
    slug: trip.slug,
    title: trip.title,
    type: trip.type,
    region: trip.region,
    location: trip.location,
    durationDays: String(trip.durationDays),
    basePrice: String(trip.basePrice),
    difficulty: trip.difficulty,
    summary: trip.summary,
    heroImage: trip.heroImage,
    gallery: trip.gallery,
    itinerary: trip.itinerary.map((day) => ({
      title: day.title,
      description: day.description,
      meals: day.meals ?? [],
      stay: day.stay ?? '',
    })),
    inclusions: trip.inclusions,
    exclusions: trip.exclusions,
    thingsToCarry: trip.thingsToCarry,
    safetyNotes: trip.safetyNotes,
    faqs: trip.faqs,
    departures: trip.dates.map((date) => ({
      id: date.id,
      startDate: date.startDate,
      endDate: date.endDate,
      slotsTotal: String(date.slotsTotal),
      priceOverride: date.priceOverride === undefined ? '' : String(date.priceOverride),
    })),
    featured: trip.featured ?? false,
    gstPercent: String(trip.gstPercent),
    termsTemplateId: trip.termsTemplateId ?? '',
    terms: trip.terms,
  }
}

/** Empty text becomes 0 so the schema reports a range error instead of "invalid input". */
const toNumber = (text: string): number => (text.trim() === '' ? 0 : Number(text))

/** The payload for the trip actions. Not typed as TripInput: the schema validates it. */
export function draftToInput(draft: TripDraft, status: TripStatus): Record<string, unknown> {
  const slug = draft.slug.trim()
  return {
    slug: slug || undefined,
    title: draft.title,
    type: draft.type,
    region: draft.region,
    location: draft.location,
    durationDays: toNumber(draft.durationDays),
    basePrice: toNumber(draft.basePrice),
    difficulty: draft.difficulty,
    summary: draft.summary,
    heroImage: draft.heroImage,
    gallery: draft.gallery,
    itinerary: draft.itinerary.map((day, index) => ({
      day: index + 1,
      title: day.title,
      description: day.description,
      meals: day.meals.length > 0 ? day.meals : undefined,
      stay: day.stay.trim() === '' ? undefined : day.stay,
    })),
    inclusions: draft.inclusions,
    exclusions: draft.exclusions,
    thingsToCarry: draft.thingsToCarry,
    safetyNotes: draft.safetyNotes,
    faqs: draft.faqs,
    departures: draft.departures.map((departure) => ({
      id: departure.id,
      startDate: departure.startDate,
      endDate: departure.endDate,
      slotsTotal: toNumber(departure.slotsTotal),
      priceOverride: departure.priceOverride.trim() === '' ? null : toNumber(departure.priceOverride),
    })),
    featured: draft.featured,
    status,
    gstPercent: toNumber(draft.gstPercent),
    termsTemplateId: draft.termsTemplateId || null,
    terms: draft.terms.length > 0 ? draft.terms : undefined,
  }
}

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/
const nonEmpty = (items: string[]) => items.map((item) => item.trim()).filter(Boolean)

/** How the public page would render this draft: blanks are dropped and gaps get placeholders. */
export function draftToPreviewTrip(draft: TripDraft): Trip {
  return {
    slug: draft.slug || 'preview',
    title: draft.title.trim() || 'Untitled trip',
    type: draft.type,
    region: draft.region.trim(),
    location: draft.location.trim(),
    durationDays: toNumber(draft.durationDays),
    basePrice: toNumber(draft.basePrice),
    difficulty: draft.difficulty,
    summary: draft.summary.trim(),
    heroImage: draft.heroImage.trim(),
    gallery: nonEmpty(draft.gallery),
    itinerary: draft.itinerary.map((day, index) => ({
      day: index + 1,
      title: day.title.trim() || 'Untitled day',
      description: day.description.trim(),
      meals: day.meals,
      stay: day.stay.trim() || undefined,
    })),
    inclusions: nonEmpty(draft.inclusions),
    exclusions: nonEmpty(draft.exclusions),
    thingsToCarry: nonEmpty(draft.thingsToCarry),
    safetyNotes: nonEmpty(draft.safetyNotes),
    faqs: draft.faqs.filter((faq) => faq.q.trim() && faq.a.trim()),
    dates: draft.departures
      .filter((d) => DATE_PATTERN.test(d.startDate) && DATE_PATTERN.test(d.endDate))
      .map((d, index) => ({
        id: d.id ?? `new-${index}`,
        startDate: d.startDate,
        endDate: d.endDate,
        slotsTotal: toNumber(d.slotsTotal),
        slotsLeft: toNumber(d.slotsTotal),
        priceOverride: d.priceOverride.trim() === '' ? undefined : toNumber(d.priceOverride),
      })),
    featured: draft.featured,
  }
}
