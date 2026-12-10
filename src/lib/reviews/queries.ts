import 'server-only'
import { sql } from '@/lib/db'
import { toIso } from '@/lib/db-values'
import type { TripReviewStats } from '@/types/review'
import type { Testimonial } from '@/types/testimonial'

interface TestimonialRow {
  id: string
  user_name: string | null
  body: string
  rating: number
  trip_slug: string
  trip_title: string | null
  created_at: Date | string
}

/** "Asha Rao" becomes "Asha R."; a single name is kept as is. */
export function displayName(fullName: string | null): { name: string; initials: string } {
  const parts = (fullName ?? '').trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return { name: 'Traveller', initials: 'T' }
  const first = parts[0]
  const last = parts.length > 1 ? parts[parts.length - 1] : ''
  const initial = (word: string) => Array.from(word)[0]?.toUpperCase() ?? ''
  return {
    name: last ? `${first} ${initial(last)}.` : first,
    initials: `${initial(first)}${initial(last)}`,
  }
}

/** Random reviews of still-confirmed bookings rated 4+ that include written feedback. */
export async function getRandomTestimonials(limit = 10): Promise<Testimonial[]> {
  const count = Math.min(Math.max(Math.trunc(limit), 1), 50)
  const rows = (await sql`
    SELECT r.id, u.name AS user_name, r.body, r.rating, r.trip_slug,
      t.title AS trip_title, r.created_at
    FROM reviews r
    JOIN bookings b ON b.id = r.booking_id AND b.status = 'confirmed'
    JOIN users u ON u.id = r.user_id
    LEFT JOIN trips t ON t.slug = r.trip_slug
    WHERE r.rating >= 4 AND r.body IS NOT NULL AND btrim(r.body) <> ''
    ORDER BY random()
    LIMIT ${count}::int
  `) as TestimonialRow[]
  return rows.map((row) => ({
    id: row.id,
    ...displayName(row.user_name),
    text: row.body.trim(),
    trip: row.trip_title ?? row.trip_slug,
    date: toIso(row.created_at).slice(0, 10),
    rating: row.rating as Testimonial['rating'],
  }))
}

export async function getTripReviewStats(slug: string): Promise<TripReviewStats> {
  const rows = (await sql`
    SELECT avg(r.rating)::float8 AS average, count(*)::int AS count
    FROM reviews r
    JOIN bookings b ON b.id = r.booking_id AND b.status = 'confirmed'
    WHERE r.trip_slug = ${slug}::text
  `) as { average: number | null; count: number }[]
  const row = rows[0]
  return { average: row && row.count > 0 ? row.average : null, count: row?.count ?? 0 }
}
