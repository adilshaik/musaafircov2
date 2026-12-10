import type { Difficulty, Trip } from '@/types/trip'

export const typeLabel: Record<Trip['type'], string> = {
  trek: 'Trek',
  weekend: 'Weekend',
  backpacking: 'Backpacking',
  roadtrip: 'Road Trip',
}

export const difficultyLabel: Record<Difficulty, string> = {
  easy: 'Easy',
  moderate: 'Moderate',
  challenging: 'Challenging',
  tough: 'Tough',
}

const shortDate = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' })
const fullDate = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

// Departure dates are calendar days, so format them in UTC to render identically on server and client
export function formatShortDate(isoDate: string): string {
  return shortDate.format(new Date(`${isoDate}T00:00:00Z`))
}

export function formatFullDate(isoDate: string): string {
  return fullDate.format(new Date(`${isoDate}T00:00:00Z`))
}
