'use server'

import { revalidatePath } from 'next/cache'
import { revalidateFounder } from '@/lib/cache-tags'
import { sql } from '@/lib/db'
import { requireAdmin } from '@/lib/auth/require-admin'
import { toFieldErrors } from '@/lib/form-errors'
import { loadFounderProfile } from '@/lib/founder'
import { founderInputSchema } from '@/lib/admin/schemas/founder'
import type { ActionState } from '@/types/booking'
import type { FounderProfile } from '@/types/founder'

const GENERIC_ERROR = 'Something went wrong. Please try again.'

export async function getFounderForAdmin(): Promise<FounderProfile> {
  await requireAdmin()
  return loadFounderProfile()
}

export async function updateFounderAction(input: unknown): Promise<ActionState> {
  const admin = await requireAdmin()
  const parsed = founderInputSchema.safeParse(input)
  if (!parsed.success) {
    const fieldErrors = toFieldErrors(parsed.error)
    // Nested issues (e.g. gallery.0.url) are not in flattened field errors, so keep their paths.
    for (const issue of parsed.error.issues) {
      if (issue.path.length > 1) {
        const key = issue.path.join('.')
        fieldErrors[key] = [...(fieldErrors[key] ?? []), issue.message]
      }
    }
    return Object.keys(fieldErrors).length > 0
      ? { fieldErrors }
      : { error: parsed.error.issues[0]?.message ?? GENERIC_ERROR }
  }
  const { name, title, bio, likes, photoUrl, gallery } = parsed.data
  try {
    await sql`
      INSERT INTO founder_profile (id, name, title, bio, likes, photo_url, gallery, updated_at, updated_by)
      VALUES (
        1, ${name}::text, ${title}::text, ${bio}::text, ${JSON.stringify(likes)}::jsonb,
        ${photoUrl}::text, ${JSON.stringify(gallery)}::jsonb, now(), ${admin.id}::uuid
      )
      ON CONFLICT (id) DO UPDATE SET
        name = EXCLUDED.name, title = EXCLUDED.title, bio = EXCLUDED.bio, likes = EXCLUDED.likes,
        photo_url = EXCLUDED.photo_url, gallery = EXCLUDED.gallery,
        updated_at = now(), updated_by = EXCLUDED.updated_by
    `
  } catch (error) {
    console.error('[admin] update founder profile failed:', error)
    return { error: GENERIC_ERROR }
  }
  revalidateFounder()
  revalidatePath('/about')
  revalidatePath('/admin/about')
  return { ok: true }
}
