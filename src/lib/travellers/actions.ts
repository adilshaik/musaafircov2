'use server'

import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { auth } from '@/auth'
import { sql } from '@/lib/db'
import { toFieldErrors } from '@/lib/form-errors'
import { buildSchema } from '@/lib/forms/schema'
import { travellerDisplayName } from '@/lib/forms/types'
import { getDefaultBookingFormConfig } from '@/data/booking-forms'
import { countSavedTravellers, MAX_SAVED_TRAVELLERS } from '@/lib/travellers/queries'
import type { ActionState } from '@/types/booking'

const GENERIC_ERROR = 'Something went wrong. Please try again.'
const idSchema = z.uuid()

async function currentUserId(): Promise<string | null> {
  const session = await auth()
  return session?.user?.id ?? null
}

async function validateDetails(details: unknown) {
  const config = await getDefaultBookingFormConfig()
  return buildSchema(config.travellerFields).safeParse(details)
}

function refresh() {
  revalidatePath('/account', 'layout')
  revalidatePath('/trips/[slug]/book', 'page')
}

export async function createTravellerAction(details: unknown): Promise<ActionState> {
  const userId = await currentUserId()
  if (!userId) return { error: 'Please sign in to save travellers.' }

  const parsed = await validateDetails(details)
  if (!parsed.success) return { fieldErrors: toFieldErrors(parsed.error) }

  if ((await countSavedTravellers(userId)) >= MAX_SAVED_TRAVELLERS) {
    return { error: `You can save up to ${MAX_SAVED_TRAVELLERS} travellers. Delete one to add another.` }
  }
  try {
    await sql`
      INSERT INTO saved_travellers (user_id, label, details)
      VALUES (${userId}::uuid, ${travellerDisplayName(parsed.data)}::text, ${JSON.stringify(parsed.data)}::jsonb)
    `
  } catch {
    return { error: GENERIC_ERROR }
  }
  refresh()
  return { ok: true }
}

export async function updateTravellerAction(id: string, details: unknown): Promise<ActionState> {
  const userId = await currentUserId()
  if (!userId) return { error: 'Please sign in to edit travellers.' }
  if (!idSchema.safeParse(id).success) return { error: 'Traveller not found.' }

  const parsed = await validateDetails(details)
  if (!parsed.success) return { fieldErrors: toFieldErrors(parsed.error) }

  try {
    const rows = (await sql`
      UPDATE saved_travellers
      SET label = ${travellerDisplayName(parsed.data)}::text,
          details = ${JSON.stringify(parsed.data)}::jsonb,
          updated_at = now()
      WHERE id = ${id}::uuid AND user_id = ${userId}::uuid
      RETURNING id
    `) as { id: string }[]
    if (!rows[0]) return { error: 'Traveller not found.' }
  } catch {
    return { error: GENERIC_ERROR }
  }
  refresh()
  return { ok: true }
}

export async function deleteTravellerAction(id: string): Promise<ActionState> {
  const userId = await currentUserId()
  if (!userId) return { error: 'Please sign in to delete travellers.' }
  if (!idSchema.safeParse(id).success) return { error: 'Traveller not found.' }

  try {
    await sql`DELETE FROM saved_travellers WHERE id = ${id}::uuid AND user_id = ${userId}::uuid`
  } catch {
    return { error: GENERIC_ERROR }
  }
  refresh()
  return { ok: true }
}
