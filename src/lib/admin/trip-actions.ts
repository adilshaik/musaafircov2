'use server'

import { randomBytes } from 'node:crypto'
import { revalidatePath } from 'next/cache'
import { revalidatePublicTrips } from '@/lib/cache-tags'
import { sql, transaction } from '@/lib/db'
import { requireAdmin } from '@/lib/auth/require-admin'
import { toFieldErrors } from '@/lib/form-errors'
import { slugSchema, tripInputSchema, TRIP_STATUSES, type TripInput } from '@/lib/admin/schemas/trip'
import type { ActionState } from '@/types/booking'

const GENERIC_ERROR = 'Something went wrong. Please try again.'
const NOT_FOUND = 'Trip not found.'

function isUniqueViolation(error: unknown): boolean {
  return typeof error === 'object' && error !== null && 'code' in error && error.code === '23505'
}

function slugifyTitle(title: string): string {
  return title
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 70)
    .replace(/-+$/, '')
}

function revalidateTrip(slug: string) {
  revalidatePublicTrips()
  revalidatePath('/')
  revalidatePath('/trips')
  revalidatePath('/trips/[slug]', 'page')
  revalidatePath(`/trips/${slug}`)
  revalidatePath('/admin', 'layout')
}

function parseInput(input: unknown) {
  const parsed = tripInputSchema.safeParse(input)
  if (parsed.success) return { data: parsed.data }
  const fieldErrors = toFieldErrors(parsed.error)
  // Nested issues (e.g. itinerary.0.day) are not in flattened field errors, so keep their paths.
  for (const issue of parsed.error.issues) {
    if (issue.path.length > 1) {
      const key = issue.path.join('.')
      fieldErrors[key] = [...(fieldErrors[key] ?? []), issue.message]
    }
  }
  return {
    state: (Object.keys(fieldErrors).length > 0
      ? { fieldErrors }
      : { error: parsed.error.issues[0]?.message ?? GENERIC_ERROR }) as ActionState,
  }
}

type ResolvedTerms = { templateId: string | null; terms: string[]; error?: undefined } | { error: string }

async function resolveTerms(
  data: TripInput,
  existing?: { terms: string[]; templateId: string | null },
): Promise<ResolvedTerms> {
  const templateId = data.termsTemplateId ?? null
  if (data.terms) return { templateId, terms: data.terms }
  if (templateId) {
    const rows = (await sql`
      SELECT clauses FROM terms_templates WHERE id = ${templateId}::uuid
    `) as { clauses: string[] }[]
    if (!rows[0]) return { error: 'The selected terms template no longer exists.' }
    return { templateId, terms: rows[0].clauses }
  }
  return { templateId, terms: existing && existing.templateId === templateId ? existing.terms : [] }
}

function departureInserts(slug: string, departures: TripInput['departures']) {
  const used = new Set(departures.flatMap((d) => (d.id ? [d.id] : [])))
  return departures.map((d, index) => {
    let id = d.id
    while (!id || (!d.id && used.has(id))) id = `d-${randomBytes(4).toString('hex')}`
    used.add(id)
    return sql`
      INSERT INTO trip_departures (trip_slug, id, start_date, end_date, slots_total, price_override, sort_order)
      VALUES (${slug}::text, ${id}::text, ${d.startDate}::date, ${d.endDate}::date, ${d.slotsTotal}::int,
              ${d.priceOverride ?? null}::bigint, ${index}::int)
      ON CONFLICT (trip_slug, id) DO UPDATE SET
        start_date = EXCLUDED.start_date, end_date = EXCLUDED.end_date,
        slots_total = EXCLUDED.slots_total, price_override = EXCLUDED.price_override,
        sort_order = EXCLUDED.sort_order
    `
  })
}

/** On success `slug` is the created trip's slug. */
export async function createTripAction(input: unknown): Promise<ActionState & { slug?: string }> {
  await requireAdmin()
  const { data, state } = parseInput(input)
  if (!data) return state ?? { error: GENERIC_ERROR }

  const explicit = data.slug
  const base = explicit ?? slugifyTitle(data.title)
  if (!slugSchema.safeParse(base).success) {
    return { fieldErrors: { slug: ['Could not build a slug from the title. Enter one manually.'] } }
  }
  const terms = await resolveTerms(data)
  if (terms.error !== undefined) return { fieldErrors: { termsTemplateId: [terms.error] } }

  for (let attempt = 1; attempt <= 20; attempt += 1) {
    const slug = attempt === 1 ? base : `${base.slice(0, 70)}-${attempt}`
    try {
      await transaction([
        sql`
          INSERT INTO trips (
            slug, title, type, region, location, duration_days, base_price, difficulty, summary,
            hero_image, gallery, itinerary, inclusions, exclusions, things_to_carry, safety_notes,
            faqs, featured, status, gst_percent, terms, terms_template_id
          ) VALUES (
            ${slug}::text, ${data.title}::text, ${data.type}::text, ${data.region}::text, ${data.location}::text,
            ${data.durationDays}::int, ${data.basePrice}::bigint, ${data.difficulty}::text, ${data.summary}::text,
            ${data.heroImage}::text, ${JSON.stringify(data.gallery)}::jsonb, ${JSON.stringify(data.itinerary)}::jsonb,
            ${JSON.stringify(data.inclusions)}::jsonb, ${JSON.stringify(data.exclusions)}::jsonb,
            ${JSON.stringify(data.thingsToCarry)}::jsonb, ${JSON.stringify(data.safetyNotes)}::jsonb,
            ${JSON.stringify(data.faqs)}::jsonb, ${data.featured}::boolean, ${data.status}::text,
            ${data.gstPercent}::numeric, ${JSON.stringify(terms.terms)}::jsonb, ${terms.templateId}::uuid
          )
        `,
        ...departureInserts(slug, data.departures),
      ])
      revalidateTrip(slug)
      return { ok: true, slug }
    } catch (error) {
      if (isUniqueViolation(error)) {
        if (explicit) return { fieldErrors: { slug: ['This slug is already used by another trip.'] } }
        continue
      }
      console.error('[admin] create trip failed:', error)
      return { error: GENERIC_ERROR }
    }
  }
  return { fieldErrors: { slug: ['Could not find a free slug. Enter one manually.'] } }
}

/** The slug never changes. A `slug` in the input is ignored. */
export async function updateTripAction(slug: string, input: unknown): Promise<ActionState> {
  await requireAdmin()
  if (!slugSchema.safeParse(slug).success) return { error: NOT_FOUND }
  const { data, state } = parseInput(input)
  if (!data) return state ?? { error: GENERIC_ERROR }

  const existing = (await sql`
    SELECT terms, terms_template_id FROM trips WHERE slug = ${slug}::text
  `) as { terms: string[]; terms_template_id: string | null }[]
  if (!existing[0]) return { error: NOT_FOUND }

  const terms = await resolveTerms(data, { terms: existing[0].terms, templateId: existing[0].terms_template_id })
  if (terms.error !== undefined) return { fieldErrors: { termsTemplateId: [terms.error] } }

  // Departures that have bookings cannot be removed.
  const keep = data.departures.flatMap((d) => (d.id ? [d.id] : []))
  const orphaned = (await sql`
    SELECT DISTINCT b.departure_id FROM bookings b
    WHERE b.trip_slug = ${slug}::text AND b.departure_id <> ALL(${keep}::text[])
  `) as { departure_id: string }[]
  if (orphaned.length > 0) {
    return {
      error: `Departure ${orphaned.map((o) => o.departure_id).join(', ')} has bookings and cannot be removed. Keep it in the list.`,
    }
  }

  try {
    await transaction([
      sql`
        UPDATE trips SET
          title = ${data.title}::text, type = ${data.type}::text, region = ${data.region}::text,
          location = ${data.location}::text, duration_days = ${data.durationDays}::int,
          base_price = ${data.basePrice}::bigint, difficulty = ${data.difficulty}::text,
          summary = ${data.summary}::text, hero_image = ${data.heroImage}::text,
          gallery = ${JSON.stringify(data.gallery)}::jsonb, itinerary = ${JSON.stringify(data.itinerary)}::jsonb,
          inclusions = ${JSON.stringify(data.inclusions)}::jsonb, exclusions = ${JSON.stringify(data.exclusions)}::jsonb,
          things_to_carry = ${JSON.stringify(data.thingsToCarry)}::jsonb,
          safety_notes = ${JSON.stringify(data.safetyNotes)}::jsonb, faqs = ${JSON.stringify(data.faqs)}::jsonb,
          featured = ${data.featured}::boolean, status = ${data.status}::text,
          gst_percent = ${data.gstPercent}::numeric, terms = ${JSON.stringify(terms.terms)}::jsonb,
          terms_template_id = ${terms.templateId}::uuid, updated_at = now()
        WHERE slug = ${slug}::text
      `,
      sql`DELETE FROM trip_departures WHERE trip_slug = ${slug}::text AND id <> ALL(${keep}::text[])`,
      ...departureInserts(slug, data.departures),
    ])
  } catch (error) {
    console.error('[admin] update trip failed:', error)
    return { error: GENERIC_ERROR }
  }
  revalidateTrip(slug)
  return { ok: true }
}

/** Refused when the trip has any bookings. Set it to draft to archive instead. */
export async function deleteTripAction(slug: string): Promise<ActionState> {
  await requireAdmin()
  if (!slugSchema.safeParse(slug).success) return { error: NOT_FOUND }
  try {
    const rows = (await sql`
      DELETE FROM trips t
      WHERE t.slug = ${slug}::text
        AND NOT EXISTS (SELECT 1 FROM bookings b WHERE b.trip_slug = t.slug)
      RETURNING t.slug
    `) as { slug: string }[]
    if (!rows[0]) {
      const exists = (await sql`SELECT 1 AS ok FROM trips WHERE slug = ${slug}::text`) as unknown[]
      if (exists.length === 0) return { error: NOT_FOUND }
      return {
        error: 'This trip has bookings and cannot be deleted. Set it to draft to hide it from the site instead.',
      }
    }
  } catch (error) {
    console.error('[admin] delete trip failed:', error)
    return { error: GENERIC_ERROR }
  }
  revalidateTrip(slug)
  return { ok: true }
}

export async function setTripStatusAction(slug: string, status: unknown): Promise<ActionState> {
  await requireAdmin()
  if (!slugSchema.safeParse(slug).success) return { error: NOT_FOUND }
  if (typeof status !== 'string' || !(TRIP_STATUSES as readonly string[]).includes(status)) {
    return { error: 'Invalid status.' }
  }
  try {
    // The publish guard sits in the WHERE clause so it is atomic with the write.
    const rows = (await sql`
      UPDATE trips SET status = ${status}::text, updated_at = now()
      WHERE slug = ${slug}::text
        AND (${status}::text <> 'published'
             OR (hero_image <> '' AND jsonb_array_length(itinerary) > 0))
      RETURNING slug
    `) as { slug: string }[]
    if (!rows[0]) {
      const exists = (await sql`SELECT 1 AS ok FROM trips WHERE slug = ${slug}::text`) as unknown[]
      if (exists.length === 0) return { error: NOT_FOUND }
      return { error: 'Add a hero image and at least one itinerary day before publishing.' }
    }
  } catch (error) {
    console.error('[admin] set trip status failed:', error)
    return { error: GENERIC_ERROR }
  }
  revalidateTrip(slug)
  return { ok: true }
}
