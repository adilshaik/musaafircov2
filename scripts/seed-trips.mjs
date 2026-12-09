// One-off, idempotent import of the legacy mock trips (src/data/trips.ts) into
// the database as published trips. Safe to re-run: existing rows are kept.
// Run after migrations: node --env-file=.env scripts/seed-trips.mjs
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { neon } from '@neondatabase/serverless'
import ts from 'typescript'

const url = process.env.NEON_DB
if (!url) {
  console.error('NEON_DB is not set.')
  process.exit(1)
}
const sql = neon(url)

async function loadTs(file) {
  const source = await readFile(path.join(process.cwd(), file), 'utf8')
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  })
  return import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`)
}

const { trips } = await loadTs('src/data/trips.ts')
const { getBookingFormConfig, getDefaultBookingFormConfig } = await loadTs('src/data/booking-forms.ts')

// Legacy clauses are heading + body. They are stored as "Heading: body" strings.
const toStrings = (terms) => terms.clauses.map((c) => `${c.heading}: ${c.body}`)

const defaults = await getDefaultBookingFormConfig()
await sql`
  INSERT INTO terms_templates (name, clauses)
  VALUES ('Default terms', ${JSON.stringify(toStrings(defaults.terms))}::jsonb)
  ON CONFLICT (name) DO NOTHING
`
const [template] = await sql`SELECT id FROM terms_templates WHERE name = 'Default terms'`

for (const trip of trips) {
  const config = await getBookingFormConfig(trip.slug)
  const clauses = toStrings(config.terms)
  const isDefault = JSON.stringify(clauses) === JSON.stringify(toStrings(defaults.terms))
  const inserted = await sql`
    INSERT INTO trips (
      slug, title, type, region, location, duration_days, base_price, difficulty, summary,
      hero_image, gallery, itinerary, inclusions, exclusions, things_to_carry, safety_notes,
      faqs, featured, status, gst_percent, terms, terms_template_id
    ) VALUES (
      ${trip.slug}, ${trip.title}, ${trip.type}, ${trip.region}, ${trip.location},
      ${trip.durationDays}, ${trip.basePrice}, ${trip.difficulty}, ${trip.summary},
      ${trip.heroImage}, ${JSON.stringify(trip.gallery)}::jsonb, ${JSON.stringify(trip.itinerary)}::jsonb,
      ${JSON.stringify(trip.inclusions)}::jsonb, ${JSON.stringify(trip.exclusions)}::jsonb,
      ${JSON.stringify(trip.thingsToCarry)}::jsonb, ${JSON.stringify(trip.safetyNotes)}::jsonb,
      ${JSON.stringify(trip.faqs)}::jsonb, ${Boolean(trip.featured)}, 'published', ${config.gstPercent},
      ${JSON.stringify(clauses)}::jsonb, ${isDefault ? template.id : null}::uuid
    )
    ON CONFLICT (slug) DO NOTHING
    RETURNING slug
  `
  if (inserted.length === 0) {
    console.log(`Skipped ${trip.slug} (exists)`)
    continue
  }
  for (const [index, d] of trip.dates.entries()) {
    await sql`
      INSERT INTO trip_departures (trip_slug, id, start_date, end_date, slots_total, price_override, sort_order)
      VALUES (${trip.slug}, ${d.id}, ${d.startDate}::date, ${d.endDate}::date, ${d.slotsTotal},
              ${d.priceOverride ?? null}::bigint, ${index})
      ON CONFLICT (trip_slug, id) DO NOTHING
    `
  }
  console.log(`Seeded ${trip.slug} with ${trip.dates.length} departures`)
}
