import 'server-only'
import { cache } from 'react'
import { unstable_cache } from 'next/cache'
import { CACHE_TAGS } from '@/lib/cache-tags'
import { sql } from '@/lib/db'
import { requireAdmin } from '@/lib/auth/require-admin'
import { BOOKING_HOLD_MINUTES } from '@/lib/bookings/departures'
import type { AdminTrip, Difficulty, ItineraryDay, Trip, TripDate, TripStatus, TripType } from '@/types/trip'

interface TripRow {
  slug: string
  title: string
  type: TripType
  region: string
  location: string
  duration_days: number
  base_price: number
  difficulty: Difficulty
  summary: string
  hero_image: string
  gallery: string[]
  itinerary: ItineraryDay[]
  inclusions: string[]
  exclusions: string[]
  things_to_carry: string[]
  safety_notes: string[]
  faqs: { q: string; a: string }[]
  featured: boolean
  status: TripStatus
  gst_percent: number
  terms: string[]
  terms_template_id: string | null
  created_at: string | Date
  updated_at: string | Date
  dates: { id: string; startDate: string; endDate: string; slotsTotal: number; seatsTaken: number; priceOverride: number | null }[]
}

const toIso = (value: string | Date) => new Date(value).toISOString()

function toTrip(row: TripRow): Trip {
  const dates: TripDate[] = row.dates.map((d) => ({
    id: d.id,
    startDate: d.startDate,
    endDate: d.endDate,
    slotsTotal: d.slotsTotal,
    // Live bookings (paid, awaiting review, or unexpired holds) already count against the seats.
    slotsLeft: Math.max(0, d.slotsTotal - d.seatsTaken),
    ...(d.priceOverride != null ? { priceOverride: Number(d.priceOverride) } : {}),
  }))
  return {
    slug: row.slug,
    title: row.title,
    type: row.type,
    region: row.region,
    location: row.location,
    durationDays: row.duration_days,
    basePrice: Number(row.base_price),
    difficulty: row.difficulty,
    summary: row.summary,
    heroImage: row.hero_image,
    gallery: row.gallery,
    itinerary: row.itinerary,
    inclusions: row.inclusions,
    exclusions: row.exclusions,
    thingsToCarry: row.things_to_carry,
    safetyNotes: row.safety_notes,
    faqs: row.faqs,
    dates,
    featured: row.featured,
  }
}

function toAdminTrip(row: TripRow): AdminTrip {
  return {
    ...toTrip(row),
    status: row.status,
    gstPercent: Number(row.gst_percent),
    terms: row.terms,
    termsTemplateId: row.terms_template_id,
    createdAt: toIso(row.created_at),
    updatedAt: toIso(row.updated_at),
  }
}

// Money columns are bigint (whole rupees) and arrive as strings from the
// driver, so they are cast to float8. Dates are formatted in SQL so the result
// never depends on the driver's date parsing.
async function selectTrips(opts: { includeDrafts: boolean; slug?: string; featuredOnly?: boolean }): Promise<TripRow[]> {
  return (await sql`
    SELECT
      t.slug, t.title, t.type, t.region, t.location, t.duration_days,
      t.base_price::float8 AS base_price, t.difficulty, t.summary, t.hero_image,
      t.gallery, t.itinerary, t.inclusions, t.exclusions, t.things_to_carry,
      t.safety_notes, t.faqs, t.featured, t.status, t.gst_percent::float8 AS gst_percent,
      t.terms, t.terms_template_id, t.created_at, t.updated_at,
      COALESCE((
        SELECT json_agg(json_build_object(
          'id', d.id,
          'startDate', to_char(d.start_date, 'YYYY-MM-DD'),
          'endDate', to_char(d.end_date, 'YYYY-MM-DD'),
          'slotsTotal', d.slots_total,
          'seatsTaken', COALESCE((
            SELECT SUM(b.travellers_count) FROM bookings b
            WHERE b.trip_slug = d.trip_slug
              AND b.departure_id = d.id
              AND (
                b.status IN ('payment_submitted', 'confirmed')
                OR (b.status = 'pending_payment' AND b.created_at > now() - make_interval(mins => ${BOOKING_HOLD_MINUTES}::int))
              )
          ), 0)::int,
          'priceOverride', d.price_override
        ) ORDER BY d.sort_order, d.start_date, d.id)
        FROM trip_departures d WHERE d.trip_slug = t.slug
      ), '[]'::json) AS dates
    FROM trips t
    WHERE (${opts.includeDrafts}::boolean OR t.status = 'published')
      AND (${opts.slug ?? null}::text IS NULL OR t.slug = ${opts.slug ?? null}::text)
      AND (NOT ${opts.featuredOnly ?? false}::boolean OR t.featured)
    ORDER BY t.created_at, t.slug
  `) as TripRow[]
}

const PUBLIC_TRIPS_TTL = 60
const publicTags = [CACHE_TAGS.trips, CACHE_TAGS.seats]

async function loadPublishedTrips(): Promise<Trip[]> {
  return (await selectTrips({ includeDrafts: false })).map(toTrip)
}

async function loadFeaturedTrips(): Promise<Trip[]> {
  return (await selectTrips({ includeDrafts: false, featuredOnly: true })).map(toTrip)
}

async function loadTripBySlug(slug: string): Promise<Trip | null> {
  const rows = await selectTrips({ includeDrafts: false, slug })
  return rows[0] ? toTrip(rows[0]) : null
}

const cachedAllTrips = unstable_cache(loadPublishedTrips, ['public-trips'], {
  tags: publicTags,
  revalidate: PUBLIC_TRIPS_TTL,
})
const cachedFeaturedTrips = unstable_cache(loadFeaturedTrips, ['public-trips-featured'], {
  tags: publicTags,
  revalidate: PUBLIC_TRIPS_TTL,
})
const cachedTripBySlug = unstable_cache(loadTripBySlug, ['public-trip'], {
  tags: publicTags,
  revalidate: PUBLIC_TRIPS_TTL,
})

/** Published trips only. Cached ~60s; slotsLeft can lag by that long (booking paths read live). */
export const getAllTrips = cache((): Promise<Trip[]> => cachedAllTrips())

export const getFeaturedTrips = cache((): Promise<Trip[]> => cachedFeaturedTrips())

/** Published trip by slug, or undefined for unknown and draft trips. Cached ~60s. */
export const getTripBySlug = cache(async (slug: string): Promise<Trip | undefined> => {
  return (await cachedTripBySlug(slug)) ?? undefined
})

/** Live, uncached published trip with current seat counts. Use on booking paths. */
export async function getTripBySlugLive(slug: string): Promise<Trip | undefined> {
  return (await loadTripBySlug(slug)) ?? undefined
}

/**
 * Every trip including drafts, with no auth check. Internal use only: for
 * labelling existing bookings and admin rollups, so an archived trip still
 * shows its title. Never feed this to public pages.
 */
export async function getAllTripsUnfiltered(): Promise<Trip[]> {
  return (await selectTrips({ includeDrafts: true })).map(toTrip)
}

export async function getAllTripsForAdmin(): Promise<AdminTrip[]> {
  await requireAdmin()
  return (await selectTrips({ includeDrafts: true })).map(toAdminTrip)
}

export async function getTripForAdmin(slug: string): Promise<AdminTrip | undefined> {
  await requireAdmin()
  const rows = await selectTrips({ includeDrafts: true, slug })
  return rows[0] ? toAdminTrip(rows[0]) : undefined
}

/** Stored booking terms and GST for a trip (any status), or null if the trip does not exist. */
export async function getTripBookingSettings(
  slug: string,
): Promise<{ terms: string[]; gstPercent: number } | null> {
  const rows = (await sql`
    SELECT terms, gst_percent::float8 AS gst_percent FROM trips WHERE slug = ${slug}::text
  `) as { terms: string[]; gst_percent: number }[]
  return rows[0] ? { terms: rows[0].terms, gstPercent: Number(rows[0].gst_percent) } : null
}
