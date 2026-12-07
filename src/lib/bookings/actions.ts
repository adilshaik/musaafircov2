'use server'

import { auth } from '@/auth'
import { sql } from '@/lib/db'
import { toFieldErrors } from '@/lib/form-errors'
import { bookingSchema } from '@/lib/bookings/schemas'
import { getTripBySlug } from '@/lib/trips'

export interface BookingFormState {
  ok?: boolean
  bookingId?: string
  error?: string
  fieldErrors?: Record<string, string[]>
}

function readField(formData: FormData, key: string): string | undefined {
  const value = formData.get(key)
  return typeof value === 'string' ? value : undefined
}

function isUniqueViolation(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    error.code === '23505'
  )
}

export async function createBookingAction(
  _prev: BookingFormState,
  formData: FormData,
): Promise<BookingFormState> {
  const session = await auth()
  const userId = session?.user?.id
  if (!userId) return { error: 'Please sign in to book.' }

  const parsed = bookingSchema.safeParse({
    tripSlug: readField(formData, 'tripSlug'),
    departureId: readField(formData, 'departureId'),
    travellers: readField(formData, 'travellers'),
    phone: readField(formData, 'phone'),
    emergencyContactName: readField(formData, 'emergencyContactName'),
    emergencyContactPhone: readField(formData, 'emergencyContactPhone'),
    notes: readField(formData, 'notes'),
  })
  if (!parsed.success) return { fieldErrors: toFieldErrors(parsed.error) }

  const input = parsed.data
  const trip = await getTripBySlug(input.tripSlug)
  const departure = trip?.dates.find((d) => d.id === input.departureId)
  if (!trip || !departure) {
    return { error: 'This departure is no longer available.' }
  }
  const today = new Date().toISOString().slice(0, 10)
  if (departure.startDate < today) {
    return { error: 'This departure has already started.' }
  }

  const soldOut = (): BookingFormState => ({
    fieldErrors: {
      travellers: [
        departure.slotsLeft > 0
          ? `Only ${departure.slotsLeft} slot${departure.slotsLeft === 1 ? '' : 's'} left for this departure.`
          : 'This departure is sold out.',
      ],
    },
  })

  // Capacity is the departure's slotsLeft (mock data baseline) minus travellers
  // on live bookings. Check and insert run as one statement.
  try {
    const rows = (await sql`
      INSERT INTO bookings (
        user_id, trip_slug, departure_id, travellers, phone,
        emergency_contact_name, emergency_contact_phone, notes
      )
      SELECT
        ${userId}::uuid, ${trip.slug}::text, ${departure.id}::text, ${input.travellers}::int,
        ${input.phone}::text, ${input.emergencyContactName}::text,
        ${input.emergencyContactPhone}::text, ${input.notes ?? null}::text
      WHERE ${departure.slotsLeft}::int - COALESCE((
        SELECT SUM(travellers) FROM bookings
        WHERE trip_slug = ${trip.slug}::text
          AND departure_id = ${departure.id}::text
          AND status <> 'cancelled'
      ), 0) >= ${input.travellers}::int
      RETURNING id
    `) as { id: string }[]
    if (!rows[0]) return soldOut()
    return { ok: true, bookingId: rows[0].id }
  } catch (error) {
    if (isUniqueViolation(error)) {
      return { error: 'You already have a pending request for this departure.' }
    }
    return { error: 'We could not save your booking. Please try again.' }
  }
}
