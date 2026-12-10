import 'server-only'
import { cache } from 'react'
import { unstable_cache } from 'next/cache'
import { CACHE_TAGS } from '@/lib/cache-tags'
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
  photo: string | null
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

function toTestimonial(row: TestimonialRow): Testimonial {
  return {
    id: row.id,
    ...displayName(row.user_name),
    text: row.body.trim(),
    trip: row.trip_title ?? row.trip_slug,
    tripSlug: row.trip_slug,
    date: toIso(row.created_at).slice(0, 10),
    rating: row.rating as Testimonial['rating'],
    photo: row.photo || undefined,
  }
}

/** Random reviews of still-confirmed bookings rated 4+ that include written feedback. */
async function loadRandomTestimonials(limit: number): Promise<Testimonial[]> {
  const count = Math.min(Math.max(Math.trunc(limit), 1), 50)
  const rows = (await sql`
    SELECT r.id, u.name AS user_name, r.body, r.rating, r.trip_slug,
      t.title AS trip_title, r.created_at, p.url AS photo
    FROM reviews r
    JOIN bookings b ON b.id = r.booking_id AND b.status = 'confirmed'
    JOIN users u ON u.id = r.user_id
    JOIN trips t ON t.slug = r.trip_slug AND t.status = 'published'
    LEFT JOIN LATERAL (
      SELECT img AS url FROM (
        SELECT t.hero_image AS img
        UNION ALL
        SELECT e FROM jsonb_array_elements_text(
          CASE WHEN jsonb_typeof(t.gallery) = 'array' THEN t.gallery ELSE '[]'::jsonb END
        ) AS e
      ) imgs
      WHERE btrim(img) <> ''
      ORDER BY random()
      LIMIT 1
    ) p ON true
    WHERE r.rating >= 4 AND r.body IS NOT NULL AND btrim(r.body) <> ''
    ORDER BY random()
    LIMIT ${count}::int
  `) as TestimonialRow[]
  return rows.map(toTestimonial)
}

export interface StoriesPage {
  stories: Testimonial[]
  total: number
  page: number
  pageCount: number
}

/** Paginated 4-5 star written reviews of confirmed bookings, newest first, each with a random trip photo. */
async function loadStories(page: number, pageSize: number): Promise<StoriesPage> {
  const size = Math.min(Math.max(Math.trunc(pageSize) || 12, 1), 50)
  const countRows = (await sql`
    SELECT count(*)::int AS total
    FROM reviews r
    JOIN bookings b ON b.id = r.booking_id AND b.status = 'confirmed'
    JOIN trips t ON t.slug = r.trip_slug AND t.status = 'published'
    WHERE r.rating >= 4 AND r.body IS NOT NULL AND btrim(r.body) <> ''
  `) as { total: number }[]
  const total = countRows[0]?.total ?? 0
  const pageCount = Math.max(1, Math.ceil(total / size))
  const current = Math.min(Math.max(Math.trunc(page) || 1, 1), pageCount)
  if (total === 0) return { stories: [], total: 0, page: 1, pageCount: 1 }
  const offset = (current - 1) * size
  const rows = (await sql`
    SELECT r.id, u.name AS user_name, r.body, r.rating, r.trip_slug,
      t.title AS trip_title, r.created_at, p.url AS photo
    FROM reviews r
    JOIN bookings b ON b.id = r.booking_id AND b.status = 'confirmed'
    JOIN users u ON u.id = r.user_id
    JOIN trips t ON t.slug = r.trip_slug AND t.status = 'published'
    LEFT JOIN LATERAL (
      SELECT img AS url FROM (
        SELECT t.hero_image AS img
        UNION ALL
        SELECT e FROM jsonb_array_elements_text(
          CASE WHEN jsonb_typeof(t.gallery) = 'array' THEN t.gallery ELSE '[]'::jsonb END
        ) AS e
      ) imgs
      WHERE btrim(img) <> ''
      ORDER BY random()
      LIMIT 1
    ) p ON true
    WHERE r.rating >= 4 AND r.body IS NOT NULL AND btrim(r.body) <> ''
    ORDER BY r.created_at DESC, r.id DESC
    LIMIT ${size}::int OFFSET ${offset}::int
  `) as TestimonialRow[]
  return { stories: rows.map(toTestimonial), total, page: current, pageCount }
}

/** Honest summary over ALL reviews of confirmed bookings (any rating, with or without text). */
async function loadStorySummary(): Promise<{ average: number | null; count: number }> {
  const rows = (await sql`
    SELECT avg(r.rating)::float8 AS average, count(*)::int AS count
    FROM reviews r
    JOIN bookings b ON b.id = r.booking_id AND b.status = 'confirmed'
    JOIN trips t ON t.slug = r.trip_slug AND t.status = 'published'
  `) as { average: number | null; count: number }[]
  const row = rows[0]
  return { average: row && row.count > 0 ? row.average : null, count: row?.count ?? 0 }
}

const reviewCache = { tags: [CACHE_TAGS.reviews], revalidate: 300 }
const cachedRandom = unstable_cache(loadRandomTestimonials, ['random-testimonials'], reviewCache)
const cachedStories = unstable_cache(loadStories, ['stories'], reviewCache)
const cachedSummary = unstable_cache(loadStorySummary, ['story-summary'], reviewCache)

/** Cached ~5 min, so the random picks change only every few minutes. */
export const getRandomTestimonials = cache(
  (limit = 10): Promise<Testimonial[]> => cachedRandom(limit),
)

/** Cached ~5 min per (page, pageSize). */
export const listStories = cache(
  ({ page = 1, pageSize = 12 }: { page?: number; pageSize?: number } = {}): Promise<StoriesPage> =>
    cachedStories(page, pageSize),
)

export const getStorySummary = cache(
  (): Promise<{ average: number | null; count: number }> => cachedSummary(),
)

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
