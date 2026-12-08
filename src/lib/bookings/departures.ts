import type { TripDate } from '@/types/trip'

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
