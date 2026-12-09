import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { neon } from '@neondatabase/serverless'

const url = process.env.NEON_DB
if (!url) {
  console.error('NEON_DB is not set. Run via `npm run db:migrate`.')
  process.exit(1)
}

const sql = neon(url)

await sql`CREATE TABLE IF NOT EXISTS schema_migrations (name text PRIMARY KEY)`
const applied = new Set(
  (await sql`SELECT name FROM schema_migrations`).map((row) => row.name),
)

const dir = path.join(process.cwd(), 'db', 'migrations')
const files = (await readdir(dir)).filter((f) => f.endsWith('.sql')).sort()

for (const file of files) {
  if (applied.has(file)) continue
  const contents = await readFile(path.join(dir, file), 'utf8')
  // Limitation: statements are split on ';', so migrations must not contain
  // DO $$ blocks, function bodies or semicolons inside string literals.
  const statements = contents
    .split(';')
    .map((s) => s.trim())
    .filter(Boolean)
  await sql.transaction([
    ...statements.map((statement) => sql.query(statement)),
    sql.query('INSERT INTO schema_migrations (name) VALUES ($1)', [file]),
  ])
  console.log(`Applied ${file}`)
}
