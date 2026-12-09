import 'server-only'
import { sql } from '@/lib/db'
import { toIso } from '@/lib/db-values'
import type { FormValues } from '@/lib/forms/types'
import type { SavedTraveller } from '@/types/booking'

export const MAX_SAVED_TRAVELLERS = 20

interface SavedTravellerRow {
  id: string
  label: string
  details: FormValues
  created_at: Date | string
  updated_at: Date | string
}

function toSavedTraveller(row: SavedTravellerRow): SavedTraveller {
  return {
    id: row.id,
    label: row.label,
    details: row.details,
    createdAt: toIso(row.created_at),
    updatedAt: toIso(row.updated_at),
  }
}

export async function listSavedTravellers(userId: string): Promise<SavedTraveller[]> {
  const rows = (await sql`
    SELECT id, label, details, created_at, updated_at
    FROM saved_travellers
    WHERE user_id = ${userId}::uuid
    ORDER BY created_at
  `) as SavedTravellerRow[]
  return rows.map(toSavedTraveller)
}

/** Only returns profiles owned by `userId`; unknown or foreign ids are simply absent. */
export async function getSavedTravellersByIds(
  userId: string,
  ids: string[],
): Promise<SavedTraveller[]> {
  if (ids.length === 0) return []
  const rows = (await sql`
    SELECT id, label, details, created_at, updated_at
    FROM saved_travellers
    WHERE user_id = ${userId}::uuid AND id = ANY(${ids}::uuid[])
  `) as SavedTravellerRow[]
  return rows.map(toSavedTraveller)
}

export async function countSavedTravellers(userId: string): Promise<number> {
  const rows = (await sql`
    SELECT count(*)::int AS count FROM saved_travellers WHERE user_id = ${userId}::uuid
  `) as { count: number }[]
  return rows[0]?.count ?? 0
}
