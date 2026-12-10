'use server'

import { revalidatePath } from 'next/cache'
import { revalidateReviews } from '@/lib/cache-tags'
import { auth } from '@/auth'
import { isDepartureCompleted } from '@/lib/bookings/departures'
import { sessionUserExists } from '@/lib/auth/require-user'
import { getBookingForUser, getBookableDeparture } from '@/lib/bookings/queries'
import { sql } from '@/lib/db'
import { toFieldErrors } from '@/lib/form-errors'
import { reviewInputSchema } from '@/lib/reviews/schemas'
import type { ActionState } from '@/types/booking'

const GENERIC_ERROR = 'Something went wrong. Please try again.'
const ALREADY_REVIEWED = 'You have already reviewed this trip.'

function isUniqueViolation(error: unknown): boolean {
  return typeof error === 'object' && error !== null && 'code' in error && error.code === '23505'
}

/** Saves the signed-in user's review of one of their confirmed, completed bookings. */
export async function submitReviewAction(input: unknown): Promise<ActionState> {
  const session = await auth()
  const userId = session?.user?.id
  if (!userId || !(await sessionUserExists(userId))) {
    return { error: 'Please sign in to leave a review.' }
  }

  const parsed = reviewInputSchema.safeParse(input)
  if (!parsed.success) {
    const fieldErrors = toFieldErrors(parsed.error)
    return Object.keys(fieldErrors).length > 0
      ? { fieldErrors }
      : { error: 'Please check your review.' }
  }
  const { bookingId, rating, body } = parsed.data

  const booking = await getBookingForUser(bookingId, userId)
  if (!booking) return { error: 'Booking not found.' }
  if (booking.status !== 'confirmed') {
    return { error: 'Only confirmed bookings can be reviewed.' }
  }
  if (booking.review) return { error: ALREADY_REVIEWED }

  // booking.departureEndDate is empty if the departure was removed, so look it up directly.
  const found = await getBookableDeparture(booking.tripSlug, booking.departureId)
  const endDate = found?.departure.endDate ?? booking.departureEndDate
  if (!endDate || !isDepartureCompleted(endDate)) {
    return { error: 'You can review a trip once it has ended.' }
  }

  try {
    // Ownership and confirmed status are re-checked in the same statement as the insert.
    const rows = (await sql`
      INSERT INTO reviews (booking_id, user_id, trip_slug, rating, body)
      SELECT b.id, b.user_id, b.trip_slug, ${rating}::int, ${body}::text
      FROM bookings b
      WHERE b.id = ${bookingId}::uuid
        AND b.user_id = ${userId}::uuid
        AND b.status = 'confirmed'
      RETURNING id
    `) as { id: string }[]
    if (rows.length === 0) return { error: 'Only confirmed bookings can be reviewed.' }
  } catch (error) {
    if (isUniqueViolation(error)) return { error: ALREADY_REVIEWED }
    console.error('[reviews] submit failed:', error)
    return { error: GENERIC_ERROR }
  }

  revalidateReviews()
  revalidatePath('/bookings', 'layout')
  revalidatePath('/')
  return { ok: true }
}
