import type { Trip, TripDate } from '@/types/trip'

/** An unpaid booking holds its seats for this long. */
export const BOOKING_HOLD_MINUTES = 30
export const MAX_TRAVELLERS_PER_BOOKING = 12

export function seatsLeft(slotsTotal: number, seatsTaken: number): number {
  return Math.max(0, slotsTotal - seatsTaken)
}

export function holdExpiresAt(createdAt: string): string {
  return new Date(new Date(createdAt).getTime() + BOOKING_HOLD_MINUTES * 60_000).toISOString()
}

const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

function formatDay(isoDate: string): string {
  return dateFormat.format(new Date(`${isoDate}T00:00:00Z`))
}

/** e.g. "26 Dec 2026 – 1 Jan 2027" */
export function formatDepartureLabel(departure: Pick<TripDate, 'startDate' | 'endDate'>): string {
  return `${formatDay(departure.startDate)} – ${formatDay(departure.endDate)}`
}

const indiaDate = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' })

/** Today's calendar date in India (YYYY-MM-DD). Trips run on Indian dates. */
function todayInIndia(now: Date): string {
  return indiaDate.format(now)
}

/** True once the departure's start date (YYYY-MM-DD) is before today in India (Asia/Kolkata). */
export function isDeparturePast(departure: Pick<TripDate, 'startDate'>, now = new Date()): boolean {
  return departure.startDate < todayInIndia(now)
}

/** True once the departure's end date (YYYY-MM-DD) is before today in India (Asia/Kolkata). */
export function isDepartureCompleted(endDate: string, now = new Date()): boolean {
  return endDate < todayInIndia(now)
}

export type DepartureState = 'completed' | 'ongoing' | 'full' | 'open'

/** A departure can be booked while it has not started and has seats left. */
export function isBookable(
  departure: Pick<TripDate, 'startDate' | 'slotsLeft'>,
  now = new Date(),
): boolean {
  return !isDeparturePast(departure, now) && departure.slotsLeft > 0
}

export function departureState(
  departure: Pick<TripDate, 'startDate' | 'endDate' | 'slotsLeft'>,
  now = new Date(),
): DepartureState {
  if (isDepartureCompleted(departure.endDate, now)) return 'completed'
  if (isDeparturePast(departure, now)) return 'ongoing'
  return departure.slotsLeft <= 0 ? 'full' : 'open'
}

/**
 * Trip-level state: open when any batch is bookable; otherwise completed (all ended),
 * full (a batch is still to start but none has seats) or ongoing (only started batches remain).
 */
export function tripAvailability(
  trip: Pick<Trip, 'dates'>,
  now = new Date(),
): { state: DepartureState; nextDeparture: TripDate | undefined } {
  const bookable = trip.dates.find((date) => isBookable(date, now))
  if (bookable) return { state: 'open', nextDeparture: bookable }
  if (trip.dates.length === 0) return { state: 'open', nextDeparture: undefined }
  const upcoming = trip.dates.filter((date) => !isDepartureCompleted(date.endDate, now))
  if (upcoming.length === 0) return { state: 'completed', nextDeparture: undefined }
  const notStarted = upcoming.filter((date) => !isDeparturePast(date, now))
  if (notStarted.length > 0) return { state: 'full', nextDeparture: notStarted[0] }
  return { state: 'ongoing', nextDeparture: upcoming[0] }
}
