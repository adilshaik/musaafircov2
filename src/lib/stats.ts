import 'server-only'
import { sql } from '@/lib/db'
import type { SiteStat } from '@/types/stats'

interface StatsRow {
  trips_completed: number
  travellers: number
  upcoming_batches: number
  trips_on_offer: number
  rating: number | null
}

/** Pure: turns raw counts into the ordered, non-zero stat list (max 4). */
export function buildSiteStats(row: {
  tripsCompleted: number
  travellers: number
  upcomingBatches: number
  tripsOnOffer: number
  rating: number | null
}): SiteStat[] {
  const all: SiteStat[] = [
    { key: 'travellers', value: row.travellers, label: 'Happy travellers' },
    { key: 'tripsCompleted', value: row.tripsCompleted, label: 'Batches completed' },
    {
      key: 'rating',
      value: row.rating ?? 0,
      label: 'Average rating',
      suffix: '/5',
      decimals: 1,
    },
    { key: 'upcomingBatches', value: row.upcomingBatches, label: 'Upcoming batches' },
    { key: 'tripsOnOffer', value: row.tripsOnOffer, label: 'Trips on offer' },
  ]
  return all.filter((stat) => stat.value > 0).slice(0, 4)
}

/** Real site metrics from the database (published trips, India date). Throws on DB errors. */
export async function getSiteStats(): Promise<SiteStat[]> {
  const rows = (await sql`
    WITH today AS (
      SELECT (now() AT TIME ZONE 'Asia/Kolkata')::date AS d
    ),
    deps AS (
      SELECT d.trip_slug, d.id, (d.end_date < today.d) AS done, (d.start_date >= today.d) AS upcoming
      FROM trip_departures d
      JOIN trips t ON t.slug = d.trip_slug AND t.status = 'published'
      CROSS JOIN today
    )
    SELECT
      (SELECT count(*) FROM deps WHERE done)::int AS trips_completed,
      (SELECT COALESCE(sum(b.travellers_count), 0)
         FROM bookings b
         JOIN deps ON deps.trip_slug = b.trip_slug AND deps.id = b.departure_id AND deps.done
        WHERE b.status = 'confirmed')::int AS travellers,
      (SELECT count(*) FROM deps WHERE upcoming)::int AS upcoming_batches,
      (SELECT count(*) FROM trips WHERE status = 'published')::int AS trips_on_offer,
      (SELECT round(avg(r.rating)::numeric, 1)::float8
         FROM reviews r
         JOIN bookings b ON b.id = r.booking_id AND b.status = 'confirmed'
         JOIN trips t ON t.slug = r.trip_slug AND t.status = 'published') AS rating
  `) as StatsRow[]
  const row = rows[0]
  if (!row) return []
  return buildSiteStats({
    tripsCompleted: row.trips_completed,
    travellers: row.travellers,
    upcomingBatches: row.upcoming_batches,
    tripsOnOffer: row.trips_on_offer,
    rating: row.rating,
  })
}
