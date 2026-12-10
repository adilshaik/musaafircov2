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

/** True once the departure's start date (ISO YYYY-MM-DD, UTC) is before today. */
export function isDeparturePast(departure: Pick<TripDate, 'startDate'>, now = new Date()): boolean {
  return departure.startDate < now.toISOString().slice(0, 10)
}

const indiaDate = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' })

/** Today's calendar date in India (YYYY-MM-DD). Trips run on Indian dates. */
function todayInIndia(now: Date): string {
  return indiaDate.format(now)
}

/** True once the departure's end date (YYYY-MM-DD) is before today in India (Asia/Kolkata). */
export function isDepartureCompleted(endDate: string, now = new Date()): boolean {
  return endDate < todayInIndia(now)
}

export type DepartureState = 'completed' | 'full' | 'open'

export function departureState(
  departure: Pick<TripDate, 'endDate' | 'slotsLeft'>,
  now = new Date(),
): DepartureState {
  if (isDepartureCompleted(departure.endDate, now)) return 'completed'
  return departure.slotsLeft <= 0 ? 'full' : 'open'
}

/** Trip-level state: completed when every departure has ended, full when none of the rest has seats. */
export function tripAvailability(
  trip: Pick<Trip, 'dates'>,
  now = new Date(),
): { state: DepartureState; nextDeparture: TripDate | undefined } {
  const upcoming = trip.dates.filter((date) => !isDepartureCompleted(date.endDate, now))
  const withSeats = upcoming.find((date) => date.slotsLeft > 0)
  const nextDeparture = withSeats ?? upcoming[0]
  if (trip.dates.length > 0 && upcoming.length === 0) return { state: 'completed', nextDeparture }
  if (upcoming.length > 0 && !withSeats) return { state: 'full', nextDeparture }
  return { state: 'open', nextDeparture }
}
