'use server'

import { revalidatePath } from 'next/cache'
import { revalidateSeats } from '@/lib/cache-tags'
import { z } from 'zod'
import { sql } from '@/lib/db'
import { sendBookingConfirmedEmail } from '@/lib/email/booking-emails'
import { requireAdmin } from '@/lib/auth/require-admin'
import { getBookingForAdmin } from '@/lib/bookings/queries'
import { bookingIdSchema } from '@/lib/bookings/schemas'
import { toFieldErrors } from '@/lib/form-errors'
import { travellerDisplayName } from '@/lib/forms/types'
import { getTripBookingSettings } from '@/lib/trips'
import type { ActionState } from '@/types/booking'

const GENERIC_ERROR = 'Something went wrong. Please try again.'

const rejectNoteSchema = z.string().trim().min(1, 'A note is required.').max(500, 'Keep the note under 500 characters.')

const tiersSchema = z
  .array(
    z.object({
      minTravellers: z.number().int().min(2, 'Minimum travellers must be at least 2.').max(12),
      percent: z
        .number()
        .gt(0, 'Discount must be more than 0%.')
        .max(90, 'Discount cannot exceed 90%.')
        .refine((value) => Math.round(value * 100) / 100 === value, 'Use at most two decimals.'),
    }),
  )
  .max(10)
  .refine(
    (tiers) => tiers.every((tier, i) => i === 0 || tier.minTravellers > tiers[i - 1].minTravellers),
    'Tiers must be in ascending order of travellers with no duplicates.',
  )

function refreshAdmin() {
  revalidateSeats()
  revalidatePath('/admin', 'layout')
  revalidatePath('/bookings', 'layout')
}

export async function approveBookingAction(bookingId: string): Promise<ActionState> {
  const admin = await requireAdmin()
  if (!bookingIdSchema.safeParse(bookingId).success) return { error: 'Booking not found.' }

  try {
    const rows = (await sql`
      UPDATE bookings
      SET status = 'confirmed', reviewed_by = ${admin.id}::uuid, reviewed_at = now()
      WHERE id = ${bookingId}::uuid AND status = 'payment_submitted'
      RETURNING id
    `) as { id: string }[]
    if (!rows[0]) return { error: 'Only bookings with a submitted payment can be approved.' }
  } catch (error) {
    console.error('[admin] approve failed:', error)
    return { error: GENERIC_ERROR }
  }
  refreshAdmin()

  const booking = await getBookingForAdmin(bookingId)
  if (booking) {
    try {
      await sendBookingConfirmedEmail({
        bookingId: booking.id,
        recipientName: booking.user.name,
        recipientEmail: booking.user.email,
        tripTitle: booking.tripTitle,
        departureLabel: booking.departureLabel,
        travellerNames: booking.travellers.map((t) => travellerDisplayName(t.details)),
        travellersCount: booking.travellersCount,
        totalAmount: booking.total / 100,
        transactionId: booking.transactionId ?? undefined,
      })
    } catch (error) {
      console.error('[admin] confirmation email failed:', error)
    }
  }
  return { ok: true }
}

export async function rejectBookingAction(bookingId: string, note: string): Promise<ActionState> {
  const admin = await requireAdmin()
  if (!bookingIdSchema.safeParse(bookingId).success) return { error: 'Booking not found.' }
  const parsedNote = rejectNoteSchema.safeParse(note)
  if (!parsedNote.success) return { fieldErrors: { note: parsedNote.error.issues.map((i) => i.message) } }

  try {
    const rows = (await sql`
      UPDATE bookings
      SET status = 'rejected', admin_note = ${parsedNote.data}::text,
          reviewed_by = ${admin.id}::uuid, reviewed_at = now()
      WHERE id = ${bookingId}::uuid AND status = 'payment_submitted'
      RETURNING id
    `) as { id: string }[]
    if (!rows[0]) return { error: 'Only bookings with a submitted payment can be rejected.' }
  } catch (error) {
    console.error('[admin] reject failed:', error)
    return { error: GENERIC_ERROR }
  }
  refreshAdmin()
  return { ok: true }
}

/** Replaces every tier for the trip. Pass an empty array to remove all group discounts. */
export async function setGroupDiscountsAction(
  tripSlug: string,
  tiers: unknown,
): Promise<ActionState> {
  await requireAdmin()
  if (!(await getTripBookingSettings(tripSlug))) return { error: 'Trip not found.' }
  const parsed = tiersSchema.safeParse(tiers)
  if (!parsed.success) {
    const fieldErrors = toFieldErrors(parsed.error)
    return Object.keys(fieldErrors).length > 0
      ? { fieldErrors }
      : { error: parsed.error.issues[0]?.message ?? GENERIC_ERROR }
  }

  const rows = JSON.stringify(
    parsed.data.map((tier) => ({ min_travellers: tier.minTravellers, percent: tier.percent })),
  )
  try {
    // Upsert the new tiers and delete the rest in one statement so readers
    // never see a half-replaced set. The two branches touch disjoint rows.
    await sql`
      WITH incoming AS (
        SELECT * FROM jsonb_to_recordset(${rows}::jsonb) AS t(min_travellers int, percent numeric)
      ),
      upserted AS (
        INSERT INTO trip_group_discounts (trip_slug, min_travellers, percent)
        SELECT ${tripSlug}::text, min_travellers, percent FROM incoming
        ON CONFLICT (trip_slug, min_travellers) DO UPDATE SET percent = EXCLUDED.percent
      )
      DELETE FROM trip_group_discounts
      WHERE trip_slug = ${tripSlug}::text
        AND min_travellers NOT IN (SELECT min_travellers FROM incoming)
    `
  } catch (error) {
    console.error('[admin] group discounts failed:', error)
    return { error: GENERIC_ERROR }
  }
  revalidatePath('/admin', 'layout')
  revalidatePath('/trips/[slug]/book', 'page')
  return { ok: true }
}
