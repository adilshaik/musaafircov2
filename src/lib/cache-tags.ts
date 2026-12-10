import 'server-only'
import { updateTag } from 'next/cache'

/** Data-cache tags for cached public reads. Revalidate only through the helpers below. */
export const CACHE_TAGS = {
  trips: 'trips',
  seats: 'seats',
  reviews: 'reviews',
  founder: 'founder',
} as const

export type CacheTag = (typeof CACHE_TAGS)[keyof typeof CACHE_TAGS]

/** Expires the given tags so the next read is fresh. Server Actions only (read-your-own-writes). */
export function expireTags(...tags: CacheTag[]): void {
  for (const tag of new Set(tags)) updateTag(tag)
}

/** Trip content, departures, price or status changed. */
export const revalidatePublicTrips = () =>
  expireTags(CACHE_TAGS.trips, CACHE_TAGS.seats, CACHE_TAGS.reviews)

/** A booking was created, paid, confirmed, rejected or removed: seats and headline stats move. */
export const revalidateSeats = () => expireTags(CACHE_TAGS.seats, CACHE_TAGS.reviews)

export const revalidateReviews = () => expireTags(CACHE_TAGS.reviews)

export const revalidateFounder = () => expireTags(CACHE_TAGS.founder)
