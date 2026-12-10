'use server'

import { randomUUID } from 'node:crypto'
import { revalidatePath } from 'next/cache'
import { revalidateSeats } from '@/lib/cache-tags'
import { redirect } from 'next/navigation'
import { auth } from '@/auth'
import { getTripBookingConfig } from '@/lib/bookings/config'
import { sql, transaction } from '@/lib/db'
import { sendBookingReceivedEmail } from '@/lib/email/booking-emails'
import { toFieldErrors } from '@/lib/form-errors'
import { buildSchema } from '@/lib/forms/schema'
import { travellerDisplayName, type FormValues } from '@/lib/forms/types'
import {
  BOOKING_HOLD_MINUTES,
  isDeparturePast,
} from '@/lib/bookings/departures'
import {
  getBookableDeparture,
  getBookingForUser,
  getBookingQuote,
} from '@/lib/bookings/queries'
import {
  bookingIdSchema,
  createBookingInputSchema,
  transactionIdSchema,
} from '@/lib/bookings/schemas'
import {
  countSavedTravellers,
  getSavedTravellersByIds,
  MAX_SAVED_TRAVELLERS,
} from '@/lib/travellers/queries'
import type { ActionState, BookingQuote } from '@/types/booking'

const GENERIC_ERROR = 'Something went wrong. Please try again.'
const MAX_PENDING_BOOKINGS_PER_USER = 3
const PENDING_LIMIT_ERROR = `You already have ${MAX_PENDING_BOOKINGS_PER_USER} bookings waiting for payment. Complete or let one expire before starting another.`

async function countPendingBookings(userId: string): Promise<number> {
  const rows = (await sql`
    SELECT count(*)::int AS count FROM bookings
    WHERE user_id = ${userId}::uuid
      AND status = 'pending_payment'
      AND created_at > now() - make_interval(mins => ${BOOKING_HOLD_MINUTES}::int)
  `) as { count: number }[]
  return rows[0]?.count ?? 0
}

function isUniqueViolation(error: unknown): boolean {
  return (
    typeof error === 'object' && error !== null && 'code' in error && error.code === '23505'
  )
}

function prefixErrors(
  errors: Record<string, string[]>,
  prefix: string,
): Record<string, string[]> {
  return Object.fromEntries(
    Object.entries(errors).map(([field, messages]) => [`${prefix}.${field}`, messages]),
  )
}

interface PreparedTraveller {
  savedTravellerId: string | null
  details: FormValues
  /** Present only for new travellers the user chose to save to their profile. */
  saveAs?: string
}

type CreateResult = { status: 'created'; id: string } | { status: 'sold-out' } | { status: 'failed' }

/**
 * Creates a pending_payment booking and redirects to its checkout page.
 * Called with an object from a client component, not a FormData.
 */
export async function createBookingAction(input: unknown): Promise<ActionState> {
  const session = await auth()
  const userId = session?.user?.id
  if (!userId) return { error: 'Please sign in to book.' }

  const parsed = createBookingInputSchema.safeParse(input)
  if (!parsed.success) {
    const fieldErrors = toFieldErrors(parsed.error)
    return Object.keys(fieldErrors).length > 0
      ? { fieldErrors }
      : { error: 'Please check your booking details.' }
  }
  const { tripSlug, departureId, travellers, tripAnswers } = parsed.data

  const found = await getBookableDeparture(tripSlug, departureId)
  if (!found) return { error: 'This departure is no longer available.' }
  if (isDeparturePast(found.departure)) return { error: 'This departure has already started.' }

  const config = await getTripBookingConfig(tripSlug)
  const travellerSchema = buildSchema(config.travellerFields)
  const fieldErrors: Record<string, string[]> = {}

  // Resolve saved profiles; ids that are not the user's own are treated as missing.
  const savedIds = travellers.flatMap((t) => ('savedTravellerId' in t ? [t.savedTravellerId] : []))
  if (new Set(savedIds).size !== savedIds.length) {
    return { error: 'The same saved traveller was selected more than once.' }
  }
  const saved = new Map(
    (await getSavedTravellersByIds(userId, savedIds)).map((profile) => [profile.id, profile]),
  )

  const prepared: PreparedTraveller[] = []
  let newToSave = 0
  travellers.forEach((selection, index) => {
    const raw = 'savedTravellerId' in selection ? saved.get(selection.savedTravellerId)?.details : selection.details
    if (raw === undefined) {
      fieldErrors[`travellers.${index}`] = ['This saved traveller is no longer available.']
      return
    }
    const result = travellerSchema.safeParse(raw)
    if (!result.success) {
      const message =
        'savedTravellerId' in selection
          ? { [`travellers.${index}`]: ['This saved traveller is missing some details. Please edit their profile.'] }
          : prefixErrors(toFieldErrors(result.error), `travellers.${index}`)
      Object.assign(fieldErrors, message)
      return
    }
    if ('savedTravellerId' in selection) {
      prepared.push({ savedTravellerId: selection.savedTravellerId, details: result.data })
    } else if (selection.save) {
      newToSave += 1
      prepared.push({ savedTravellerId: randomUUID(), details: result.data, saveAs: travellerDisplayName(result.data) })
    } else {
      prepared.push({ savedTravellerId: null, details: result.data })
    }
  })

  const tripResult = buildSchema(config.tripFields).safeParse(tripAnswers)
  if (!tripResult.success) {
    Object.assign(fieldErrors, prefixErrors(toFieldErrors(tripResult.error), 'tripAnswers'))
  }
  if (Object.keys(fieldErrors).length > 0 || !tripResult.success) return { fieldErrors }

  if (newToSave > 0 && (await countSavedTravellers(userId)) + newToSave > MAX_SAVED_TRAVELLERS) {
    return {
      error: `You can save up to ${MAX_SAVED_TRAVELLERS} travellers. Delete some or untick "save for later".`,
    }
  }

  if ((await countPendingBookings(userId)) >= MAX_PENDING_BOOKINGS_PER_USER) {
    return { error: PENDING_LIMIT_ERROR }
  }

  // Server-side price; nothing price-related is read from the client.
  const quote = await getBookingQuote(tripSlug, departureId, prepared.length)
  if (!quote) return { error: 'This departure is no longer available.' }

  // The same saved profile cannot travel twice on one departure for this user.
  const duplicates = (await sql`
    SELECT DISTINCT s.label
    FROM booking_travellers bt
    JOIN bookings b ON b.id = bt.booking_id
    JOIN saved_travellers s ON s.id = bt.saved_traveller_id
    WHERE b.user_id = ${userId}::uuid
      AND b.trip_slug = ${tripSlug}::text
      AND b.departure_id = ${departureId}::text
      AND bt.saved_traveller_id = ANY(${savedIds}::uuid[])
      AND (
        b.status IN ('payment_submitted', 'confirmed')
        OR (b.status = 'pending_payment' AND b.created_at > now() - make_interval(mins => ${BOOKING_HOLD_MINUTES}::int))
      )
  `) as { label: string }[]
  if (duplicates.length > 0) {
    return {
      error: `${duplicates.map((row) => row.label).join(', ')} already ${duplicates.length === 1 ? 'has' : 'have'} a booking for this departure.`,
    }
  }

  const slotsTotal = found.departure.slotsTotal
  const result = await createBookingRows({
    userId,
    tripSlug,
    departureId,
    slotsTotal,
    quote,
    tripAnswers: tripResult.data,
    prepared,
  })
  if (result.status === 'sold-out') {
    if ((await countPendingBookings(userId)) >= MAX_PENDING_BOOKINGS_PER_USER) {
      return { error: PENDING_LIMIT_ERROR }
    }
    return {
      fieldErrors: {
        travellers: [
          quote.seatsLeft > 0
            ? `Only ${quote.seatsLeft} slot${quote.seatsLeft === 1 ? '' : 's'} left for this departure.`
            : 'This departure is sold out.',
        ],
      },
    }
  }
  if (result.status === 'failed') return { error: GENERIC_ERROR }

  revalidateSeats()
  revalidatePath('/bookings', 'layout')
  revalidatePath('/account', 'layout')
  redirect(`/bookings/${result.id}/checkout`)
}

interface CreateRowsArgs {
  userId: string
  tripSlug: string
  departureId: string
  slotsTotal: number
  quote: BookingQuote
  tripAnswers: FormValues
  prepared: PreparedTraveller[]
}

async function createBookingRows(args: CreateRowsArgs): Promise<CreateResult> {
  const { userId, tripSlug, departureId, slotsTotal, quote, tripAnswers, prepared } = args
  const travellerRows = JSON.stringify(
    prepared.map((traveller, position) => ({
      saved_traveller_id: traveller.savedTravellerId,
      details: traveller.details,
      position,
      save_label: traveller.saveAs ?? null,
    })),
  )
  try {
    // The advisory lock serialises bookings per departure, and the guarded
    // insert is a later statement of the same transaction, so it sees every
    // booking committed while it waited. The booking, its traveller snapshots
    // and any newly saved profiles are written by that one statement.
    const [, rows] = (await transaction([
      sql`SELECT pg_advisory_xact_lock(hashtext(${`${tripSlug}:${departureId}`}::text))`,
      sql`
      WITH booking AS (
        INSERT INTO bookings (
          user_id, trip_slug, departure_id, travellers_count, unit_price,
          discount_percent, subtotal, discount_amount, gst_percent, gst_amount,
          total_amount, trip_answers, terms_accepted_at
        )
        SELECT
          ${userId}::uuid, ${tripSlug}::text, ${departureId}::text, ${quote.travellers}::int,
          ${quote.unitPrice}::bigint, ${quote.discountPercent}::numeric, ${quote.subtotal}::bigint,
          ${quote.discountAmount}::bigint, ${quote.gstPercent}::numeric, ${quote.gstAmount}::bigint,
          ${quote.total}::bigint, ${JSON.stringify(tripAnswers)}::jsonb, now()
        WHERE ${slotsTotal}::int - COALESCE((
          SELECT SUM(travellers_count) FROM bookings
          WHERE trip_slug = ${tripSlug}::text
            AND departure_id = ${departureId}::text
            AND (
              status IN ('payment_submitted', 'confirmed')
              OR (status = 'pending_payment' AND created_at > now() - make_interval(mins => ${BOOKING_HOLD_MINUTES}::int))
            )
        ), 0) >= ${quote.travellers}::int
        AND (
          SELECT count(*) FROM bookings
          WHERE user_id = ${userId}::uuid
            AND status = 'pending_payment'
            AND created_at > now() - make_interval(mins => ${BOOKING_HOLD_MINUTES}::int)
        ) < ${MAX_PENDING_BOOKINGS_PER_USER}::int
        RETURNING id
      ),
      incoming AS (
        SELECT * FROM jsonb_to_recordset(${travellerRows}::jsonb)
          AS t(saved_traveller_id uuid, details jsonb, position int, save_label text)
      ),
      new_profiles AS (
        INSERT INTO saved_travellers (id, user_id, label, details)
        SELECT i.saved_traveller_id, ${userId}::uuid, i.save_label, i.details
        FROM incoming i, booking
        WHERE i.save_label IS NOT NULL
      ),
      snapshots AS (
        INSERT INTO booking_travellers (booking_id, saved_traveller_id, details, position)
        SELECT booking.id, i.saved_traveller_id, i.details, i.position
        FROM incoming i, booking
      )
      SELECT id FROM booking
    `,
    ])) as [unknown, { id: string }[]]
    if (!rows[0]) return { status: 'sold-out' }
    return { status: 'created', id: rows[0].id }
  } catch (error) {
    console.error('[bookings] create failed:', error)
    return { status: 'failed' }
  }
}

/** Records the user's UTR / transaction id for the full amount and moves the booking to review. */
export async function submitPaymentAction(
  bookingId: string,
  transactionId: string,
): Promise<ActionState> {
  const session = await auth()
  const userId = session?.user?.id
  if (!userId) return { error: 'Please sign in to continue.' }
  if (!bookingIdSchema.safeParse(bookingId).success) return { error: 'Booking not found.' }

  const parsedId = transactionIdSchema.safeParse(transactionId)
  if (!parsedId.success) {
    return { fieldErrors: { transactionId: parsedId.error.issues.map((issue) => issue.message) } }
  }

  const existing = await getBookingForUser(bookingId, userId)
  if (!existing) return { error: 'Booking not found.' }
  if (existing.status !== 'pending_payment') {
    return { error: 'Payment has already been submitted for this booking.' }
  }
  const found = await getBookableDeparture(existing.tripSlug, existing.departureId)
  if (!found || isDeparturePast(found.departure)) {
    return { error: 'This departure is no longer available.' }
  }

  try {
    // Same per-departure lock as booking creation. An expired hold may still be
    // paid for as long as the seats are free: the count below excludes this
    // booking, then requires room for its travellers.
    const [, rows] = (await transaction([
      sql`SELECT pg_advisory_xact_lock(hashtext(${`${existing.tripSlug}:${existing.departureId}`}::text))`,
      sql`
        UPDATE bookings
        SET status = 'payment_submitted', transaction_id = ${parsedId.data}::text, payment_submitted_at = now()
        WHERE id = ${bookingId}::uuid
          AND user_id = ${userId}::uuid
          AND status = 'pending_payment'
          AND ${found.departure.slotsTotal}::int - COALESCE((
            SELECT SUM(travellers_count) FROM bookings
            WHERE trip_slug = ${existing.tripSlug}::text
              AND departure_id = ${existing.departureId}::text
              AND id <> ${bookingId}::uuid
              AND (
                status IN ('payment_submitted', 'confirmed')
                OR (status = 'pending_payment' AND created_at > now() - make_interval(mins => ${BOOKING_HOLD_MINUTES}::int))
              )
          ), 0) >= travellers_count
        RETURNING id
      `,
    ])) as [unknown, { id: string }[]]
    if (!rows[0]) {
      const latest = await getBookingForUser(bookingId, userId)
      if (latest && latest.status !== 'pending_payment') {
        return { error: 'Payment has already been submitted for this booking.' }
      }
      return { error: 'Sorry, this departure filled up before payment was submitted. Please contact us or choose another date.' }
    }
  } catch (error) {
    if (isUniqueViolation(error)) {
      return {
        fieldErrors: { transactionId: ['This transaction ID has already been used for another booking.'] },
      }
    }
    console.error('[bookings] payment submit failed:', error)
    return { error: GENERIC_ERROR }
  }

  revalidateSeats()
  revalidatePath('/bookings', 'layout')
  revalidatePath('/admin', 'layout')

  const booking = await getBookingForUser(bookingId, userId)
  if (booking) {
    try {
      await sendBookingReceivedEmail({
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
      console.error('[bookings] received email failed:', error)
    }
  }
  return { ok: true }
}
