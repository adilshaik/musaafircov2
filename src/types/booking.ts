import type { FormValues } from '@/lib/forms/types'
import type { BookingReview } from '@/types/review'

export const BOOKING_STATUSES = [
  'pending_payment',
  'payment_submitted',
  'confirmed',
  'rejected',
  'cancelled',
] as const

export type BookingStatus = (typeof BOOKING_STATUSES)[number]

/** Admin-configured group discount: applies from `minTravellers` upwards. */
export interface GroupDiscountTier {
  minTravellers: number
  /** 0 < percent <= 90, up to two decimals. */
  percent: number
}

/** All amounts are integer paise (1 rupee = 100 paise); percents are plain numbers (5 = 5%). */
export interface PricingBreakdown {
  unitPrice: number
  subtotal: number
  discountPercent: number
  discountAmount: number
  taxableAmount: number
  gstPercent: number
  gstAmount: number
  total: number
}

export interface BookingQuote extends PricingBreakdown {
  tripSlug: string
  tripTitle: string
  departureId: string
  departureLabel: string
  travellers: number
  seatsLeft: number
  /** Configured tiers, so the UI can advertise "4+ travellers save 10%". Empty when none. */
  tiers: GroupDiscountTier[]
}

export interface SavedTraveller {
  id: string
  label: string
  details: FormValues
  createdAt: string
  updatedAt: string
}

/** Answers copied onto the booking, independent of any saved profile. */
export interface BookingTravellerSnapshot {
  position: number
  savedTravellerId: string | null
  details: FormValues
}

export interface Booking extends PricingBreakdown {
  id: string
  user: { id: string; name: string; email: string }
  tripSlug: string
  tripTitle: string
  departureId: string
  departureLabel: string
  /** YYYY-MM-DD. Empty string if the departure no longer exists. */
  departureEndDate: string
  /** True once departureEndDate is before today in India (Asia/Kolkata). */
  departureCompleted: boolean
  /** The traveller's review of this booking, or null. */
  review: BookingReview | null
  travellersCount: number
  status: BookingStatus
  tripAnswers: FormValues
  termsAcceptedAt: string
  transactionId: string | null
  paymentSubmittedAt: string | null
  reviewedAt: string | null
  adminNote: string | null
  createdAt: string
  /** When an unpaid booking stops holding seats; null once payment is submitted or it is closed. */
  holdExpiresAt: string | null
  /** True for a pending_payment booking whose hold has lapsed. */
  holdExpired: boolean
  travellers: BookingTravellerSnapshot[]
}

export interface DepartureAvailability {
  departureId: string
  label: string
  startDate: string
  slotsTotal: number
  /** Travellers on live bookings (payment_submitted, confirmed, unexpired pending_payment). */
  seatsTaken: number
  seatsLeft: number
}

export interface AdminDepartureSummary extends DepartureAvailability {
  bookingsCount: number
  awaitingReviewCount: number
  confirmedTravellers: number
  /** Paise, confirmed bookings only. */
  confirmedRevenue: number
}

export interface AdminTripSummary {
  slug: string
  title: string
  departures: AdminDepartureSummary[]
  bookingsCount: number
  awaitingReviewCount: number
  confirmedRevenue: number
}

/** Result of a server action; `fieldErrors` keys are field names or dotted paths like `travellers.0.fullName`. */
export interface ActionState {
  ok?: boolean
  error?: string
  fieldErrors?: Record<string, string[]>
}
