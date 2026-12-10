import 'server-only'
import { sql } from '@/lib/db'
import { toIso, toIsoOrNull } from '@/lib/db-values'
import { requireAdmin } from '@/lib/auth/require-admin'
import { getTripBookingConfig } from '@/lib/bookings/config'
import {
  BOOKING_HOLD_MINUTES,
  MAX_TRAVELLERS_PER_BOOKING,
  formatDepartureLabel,
  holdExpiresAt,
  isDepartureCompleted,
  seatsLeft,
} from '@/lib/bookings/departures'
import { computePricing, rupeesToPaise } from '@/lib/bookings/pricing'
import { bookingIdSchema } from '@/lib/bookings/schemas'
import type { FormValues } from '@/lib/forms/types'
import { getAllTripsUnfiltered, getTripBySlugLive } from '@/lib/trips'
import type {
  AdminDepartureSummary,
  AdminTripSummary,
  Booking,
  BookingQuote,
  BookingStatus,
  BookingTravellerSnapshot,
  DepartureAvailability,
  GroupDiscountTier,
} from '@/types/booking'
import type { Trip, TripDate } from '@/types/trip'

export async function getGroupDiscounts(tripSlug: string): Promise<GroupDiscountTier[]> {
  const rows = (await sql`
    SELECT min_travellers, percent::float8 AS percent
    FROM trip_group_discounts
    WHERE trip_slug = ${tripSlug}::text
    ORDER BY min_travellers
  `) as { min_travellers: number; percent: number }[]
  return rows.map((row) => ({ minTravellers: row.min_travellers, percent: row.percent }))
}

export async function getBookableDeparture(
  tripSlug: string,
  departureId: string,
): Promise<{ trip: Trip; departure: TripDate } | null> {
  const trip = await getTripBySlugLive(tripSlug)
  const departure = trip?.dates.find((date) => date.id === departureId)
  return trip && departure ? { trip, departure } : null
}

async function loadSeatsTaken(tripSlug: string, departureId: string): Promise<number> {
  const rows = (await sql`
    SELECT COALESCE(SUM(travellers_count), 0)::int AS taken
    FROM bookings
    WHERE trip_slug = ${tripSlug}::text
      AND departure_id = ${departureId}::text
      AND (
        status IN ('payment_submitted', 'confirmed')
        OR (status = 'pending_payment' AND created_at > now() - make_interval(mins => ${BOOKING_HOLD_MINUTES}::int))
      )
  `) as { taken: number }[]
  return rows[0]?.taken ?? 0
}

function toAvailability(
  departureId: string,
  departure: TripDate,
  seatsTaken: number,
): DepartureAvailability {
  return {
    departureId,
    label: formatDepartureLabel(departure),
    startDate: departure.startDate,
    slotsTotal: departure.slotsTotal,
    seatsTaken,
    seatsLeft: seatsLeft(departure.slotsTotal, seatsTaken),
  }
}

/** Live (uncached) seat count for one departure. The two reads run in parallel. */
export async function getDepartureAvailability(
  tripSlug: string,
  departureId: string,
): Promise<DepartureAvailability | null> {
  const [found, seatsTaken] = await Promise.all([
    getBookableDeparture(tripSlug, departureId),
    loadSeatsTaken(tripSlug, departureId),
  ])
  return found ? toAvailability(departureId, found.departure, seatsTaken) : null
}

/**
 * Authoritative price for display and for booking creation: the create action
 * recomputes it through this same function, so what the user sees is what is stored.
 */
export async function getBookingQuote(
  tripSlug: string,
  departureId: string,
  travellersCount: number,
): Promise<BookingQuote | null> {
  if (
    !Number.isInteger(travellersCount) ||
    travellersCount < 1 ||
    travellersCount > MAX_TRAVELLERS_PER_BOOKING
  ) {
    return null
  }
  const [found, config, tiers, seatsTaken] = await Promise.all([
    getBookableDeparture(tripSlug, departureId),
    getTripBookingConfig(tripSlug),
    getGroupDiscounts(tripSlug),
    loadSeatsTaken(tripSlug, departureId),
  ])
  if (!found) return null
  const { trip, departure } = found
  const availability = toAvailability(departureId, departure, seatsTaken)
  return {
    ...computePricing({
      unitPrice: rupeesToPaise(departure.priceOverride ?? trip.basePrice),
      travellers: travellersCount,
      tiers,
      gstPercent: config.gstPercent,
    }),
    tripSlug,
    tripTitle: trip.title,
    departureId,
    departureLabel: formatDepartureLabel(departure),
    travellers: travellersCount,
    seatsLeft: availability.seatsLeft,
    tiers,
  }
}

interface BookingRow {
  id: string
  user_id: string
  user_name: string
  user_email: string
  trip_slug: string
  departure_id: string
  travellers_count: number
  status: BookingStatus
  unit_price: number
  discount_percent: number
  subtotal: number
  discount_amount: number
  gst_percent: number
  gst_amount: number
  total_amount: number
  trip_answers: FormValues
  terms_accepted_at: Date | string
  transaction_id: string | null
  payment_submitted_at: Date | string | null
  reviewed_at: Date | string | null
  admin_note: string | null
  created_at: Date | string
  review_rating: number | null
  review_body: string | null
  travellers: { position: number; savedTravellerId: string | null; details: FormValues }[]
}

interface BookingFilter {
  id?: string
  userId?: string
  tripSlug?: string
  departureId?: string
}

async function selectBookings(filter: BookingFilter): Promise<Booking[]> {
  const rows = (await sql`
    SELECT
      b.id, b.user_id, u.name AS user_name, u.email AS user_email,
      b.trip_slug, b.departure_id, b.travellers_count, b.status,
      b.unit_price::float8 AS unit_price, b.discount_percent::float8 AS discount_percent, b.subtotal::float8 AS subtotal,
      b.discount_amount::float8 AS discount_amount, b.gst_percent::float8 AS gst_percent, b.gst_amount::float8 AS gst_amount,
      b.total_amount::float8 AS total_amount, b.trip_answers, b.terms_accepted_at, b.transaction_id,
      b.payment_submitted_at, b.reviewed_at, b.admin_note, b.created_at,
      rv.rating AS review_rating, rv.body AS review_body,
      COALESCE((
        SELECT json_agg(
          json_build_object('position', t.position, 'savedTravellerId', t.saved_traveller_id, 'details', t.details)
          ORDER BY t.position
        )
        FROM booking_travellers t WHERE t.booking_id = b.id
      ), '[]'::json) AS travellers
    FROM bookings b
    JOIN users u ON u.id = b.user_id
    LEFT JOIN reviews rv ON rv.booking_id = b.id
    WHERE (${filter.id ?? null}::uuid IS NULL OR b.id = ${filter.id ?? null}::uuid)
      AND (${filter.userId ?? null}::uuid IS NULL OR b.user_id = ${filter.userId ?? null}::uuid)
      AND (${filter.tripSlug ?? null}::text IS NULL OR b.trip_slug = ${filter.tripSlug ?? null}::text)
      AND (${filter.departureId ?? null}::text IS NULL OR b.departure_id = ${filter.departureId ?? null}::text)
    ORDER BY b.created_at DESC
  `) as BookingRow[]

  const trips = new Map((await getAllTripsUnfiltered()).map((trip) => [trip.slug, trip]))
  const now = Date.now()
  return rows.map((row) => {
    const trip = trips.get(row.trip_slug)
    const departure = trip?.dates.find((date) => date.id === row.departure_id)
    const createdAt = toIso(row.created_at)
    const holding = row.status === 'pending_payment'
    const expiresAt = holding ? holdExpiresAt(createdAt) : null
    const travellers: BookingTravellerSnapshot[] = row.travellers
    return {
      id: row.id,
      user: { id: row.user_id, name: row.user_name, email: row.user_email },
      tripSlug: row.trip_slug,
      tripTitle: trip?.title ?? row.trip_slug,
      departureId: row.departure_id,
      departureLabel: departure ? formatDepartureLabel(departure) : row.departure_id,
      departureEndDate: departure?.endDate ?? '',
      departureCompleted: departure ? isDepartureCompleted(departure.endDate) : false,
      review:
        row.review_rating === null ? null : { rating: row.review_rating, body: row.review_body },
      travellersCount: row.travellers_count,
      status: row.status,
      unitPrice: row.unit_price,
      discountPercent: row.discount_percent,
      subtotal: row.subtotal,
      discountAmount: row.discount_amount,
      taxableAmount: row.subtotal - row.discount_amount,
      gstPercent: row.gst_percent,
      gstAmount: row.gst_amount,
      total: row.total_amount,
      tripAnswers: row.trip_answers,
      termsAcceptedAt: toIso(row.terms_accepted_at),
      transactionId: row.transaction_id,
      paymentSubmittedAt: toIsoOrNull(row.payment_submitted_at),
      reviewedAt: toIsoOrNull(row.reviewed_at),
      adminNote: row.admin_note,
      createdAt,
      holdExpiresAt: expiresAt,
      holdExpired: expiresAt !== null && new Date(expiresAt).getTime() <= now,
      travellers,
    }
  })
}

export async function getBookingForUser(id: string, userId: string): Promise<Booking | null> {
  if (!bookingIdSchema.safeParse(id).success) return null
  return (await selectBookings({ id, userId }))[0] ?? null
}

export async function listBookingsForUser(userId: string): Promise<Booking[]> {
  return selectBookings({ userId })
}

export async function getBookingForAdmin(id: string): Promise<Booking | null> {
  await requireAdmin()
  if (!bookingIdSchema.safeParse(id).success) return null
  return (await selectBookings({ id }))[0] ?? null
}

export async function listBookingsForTrip(
  tripSlug: string,
  departureId?: string,
): Promise<Booking[]> {
  await requireAdmin()
  return selectBookings({ tripSlug, departureId })
}

interface DepartureAggregateRow {
  trip_slug: string
  departure_id: string
  bookings_count: number
  awaiting_review_count: number
  seats_taken: number
  confirmed_travellers: number
  confirmed_revenue: number
}

function summarizeDeparture(
  departure: TripDate,
  row: DepartureAggregateRow | undefined,
): AdminDepartureSummary {
  const seatsTaken = row?.seats_taken ?? 0
  return {
    departureId: departure.id,
    label: formatDepartureLabel(departure),
    startDate: departure.startDate,
    slotsTotal: departure.slotsTotal,
    seatsTaken,
    seatsLeft: seatsLeft(departure.slotsTotal, seatsTaken),
    bookingsCount: row?.bookings_count ?? 0,
    awaitingReviewCount: row?.awaiting_review_count ?? 0,
    confirmedTravellers: row?.confirmed_travellers ?? 0,
    confirmedRevenue: row?.confirmed_revenue ?? 0,
  }
}

export async function listTripsWithBookingCounts(): Promise<AdminTripSummary[]> {
  await requireAdmin()
  const rows = (await sql`
    SELECT
      trip_slug, departure_id,
      count(*)::int AS bookings_count,
      (count(*) FILTER (WHERE status = 'payment_submitted'))::int AS awaiting_review_count,
      COALESCE(SUM(travellers_count) FILTER (WHERE
        status IN ('payment_submitted', 'confirmed')
        OR (status = 'pending_payment' AND created_at > now() - make_interval(mins => ${BOOKING_HOLD_MINUTES}::int))
      ), 0)::int AS seats_taken,
      COALESCE(SUM(travellers_count) FILTER (WHERE status = 'confirmed'), 0)::int AS confirmed_travellers,
      COALESCE(SUM(total_amount) FILTER (WHERE status = 'confirmed'), 0)::float8 AS confirmed_revenue
    FROM bookings
    GROUP BY trip_slug, departure_id
  `) as DepartureAggregateRow[]

  const byDeparture = new Map(rows.map((row) => [`${row.trip_slug}/${row.departure_id}`, row]))
  return (await getAllTripsUnfiltered()).map((trip) => {
    const departures = trip.dates.map((departure) =>
      summarizeDeparture(departure, byDeparture.get(`${trip.slug}/${departure.id}`)),
    )
    return {
      slug: trip.slug,
      title: trip.title,
      departures,
      bookingsCount: departures.reduce((sum, d) => sum + d.bookingsCount, 0),
      awaitingReviewCount: departures.reduce((sum, d) => sum + d.awaitingReviewCount, 0),
      confirmedRevenue: departures.reduce((sum, d) => sum + d.confirmedRevenue, 0),
    }
  })
}
