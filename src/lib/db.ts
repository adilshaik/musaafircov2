import 'server-only'
import { neon } from '@neondatabase/serverless'

let client: ReturnType<typeof neon> | undefined

function getClient() {
  if (!client) {
    const connectionString = process.env.NEON_DB
    if (!connectionString) {
      throw new Error('NEON_DB environment variable is not set')
    }
    client = neon(connectionString)
  }
  return client
}

// Resolved on first query so builds and imports never require a live database.
export const sql = (strings: TemplateStringsArray, ...params: unknown[]) =>
  getClient()(strings, ...params)

type Query = ReturnType<typeof sql>

// Runs the queries (built with `sql` but not awaited) as one Postgres
// transaction. Each statement takes a fresh snapshot, so later statements
// see rows committed while an earlier one waited on a lock.
export const transaction = (queries: Query[]) => getClient().transaction(queries)
