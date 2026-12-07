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
