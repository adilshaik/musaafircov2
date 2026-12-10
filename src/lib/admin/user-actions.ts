'use server'

import { revalidatePath } from 'next/cache'
import { revalidateSeats } from '@/lib/cache-tags'
import { z } from 'zod'
import { sql } from '@/lib/db'
import { requireAdmin } from '@/lib/auth/require-admin'
import { toFieldErrors } from '@/lib/form-errors'
import { UserRole } from '@/types/roles'
import type { ActionState } from '@/types/booking'

const GENERIC_ERROR = 'Something went wrong. Please try again.'
const NOT_FOUND = 'User not found.'

const userIdSchema = z.uuid()

const updateUserSchema = z.object({
  name: z.string().trim().min(1, 'Name is required.').max(80, 'Keep the name under 80 characters.'),
  email: z.string().trim().toLowerCase().max(254, 'Email is too long.').pipe(z.email('Enter a valid email address.')),
  role: z.enum([UserRole.User, UserRole.Admin], 'Choose a valid role.'),
})

function isUniqueViolation(error: unknown): boolean {
  return typeof error === 'object' && error !== null && 'code' in error && error.code === '23505'
}

export async function updateUserAction(userId: string, input: unknown): Promise<ActionState> {
  const admin = await requireAdmin()
  if (!userIdSchema.safeParse(userId).success) return { error: NOT_FOUND }
  const parsed = updateUserSchema.safeParse(input)
  if (!parsed.success) {
    const fieldErrors = toFieldErrors(parsed.error)
    return Object.keys(fieldErrors).length > 0
      ? { fieldErrors }
      : { error: parsed.error.issues[0]?.message ?? GENERIC_ERROR }
  }
  const { name, email, role } = parsed.data

  if (userId === admin.id && role !== UserRole.Admin) {
    return { fieldErrors: { role: ['You cannot remove your own admin access.'] } }
  }

  try {
    // The last-admin guard lives in the WHERE clause so it is atomic with the write.
    const rows = (await sql`
      UPDATE users u
      SET name = ${name}::text, email = ${email}::text, role = ${role}::text
      WHERE u.id = ${userId}::uuid
        AND (
          ${role}::text = ${UserRole.Admin}::text
          OR u.role <> ${UserRole.Admin}::text
          OR EXISTS (SELECT 1 FROM users o WHERE o.role = ${UserRole.Admin}::text AND o.id <> u.id)
        )
      RETURNING u.id
    `) as { id: string }[]
    if (!rows[0]) {
      const exists = (await sql`SELECT 1 AS ok FROM users WHERE id = ${userId}::uuid`) as unknown[]
      if (exists.length === 0) return { error: NOT_FOUND }
      return { fieldErrors: { role: ['At least one admin must remain. Promote another user first.'] } }
    }
  } catch (error) {
    if (isUniqueViolation(error)) {
      return { fieldErrors: { email: ['Another account already uses this email.'] } }
    }
    console.error('[admin] update user failed:', error)
    return { error: GENERIC_ERROR }
  }
  revalidatePath('/admin', 'layout')
  return { ok: true }
}

export async function deleteUserAction(userId: string): Promise<ActionState> {
  const admin = await requireAdmin()
  if (!userIdSchema.safeParse(userId).success) return { error: NOT_FOUND }
  if (userId === admin.id) return { error: 'You cannot delete your own account.' }

  try {
    // Every guard is in the WHERE clause so the check and the delete are one statement.
    const rows = (await sql`
      DELETE FROM users u
      WHERE u.id = ${userId}::uuid
        AND u.id <> ${admin.id}::uuid
        AND (
          u.role <> ${UserRole.Admin}::text
          OR EXISTS (SELECT 1 FROM users o WHERE o.role = ${UserRole.Admin}::text AND o.id <> u.id)
        )
        AND NOT EXISTS (
          SELECT 1 FROM bookings b
          WHERE b.user_id = u.id AND b.status IN ('payment_submitted', 'confirmed')
        )
      RETURNING u.id
    `) as { id: string }[]
    if (!rows[0]) {
      const found = (await sql`
        SELECT u.role,
          (SELECT count(*)::int FROM bookings b
            WHERE b.user_id = u.id AND b.status IN ('payment_submitted', 'confirmed')) AS blocking
        FROM users u WHERE u.id = ${userId}::uuid
      `) as { role: string; blocking: number }[]
      const row = found[0]
      if (!row) return { error: NOT_FOUND }
      if (Number(row.blocking) > 0) {
        return {
          error:
            'This user has bookings with a submitted or confirmed payment. Reject or otherwise resolve those bookings first, then delete the user.',
        }
      }
      if (row.role === UserRole.Admin) {
        return { error: 'You cannot delete the last remaining admin.' }
      }
      return { error: GENERIC_ERROR }
    }
  } catch (error) {
    console.error('[admin] delete user failed:', error)
    return { error: GENERIC_ERROR }
  }
  revalidateSeats()
  revalidatePath('/admin', 'layout')
  return { ok: true }
}
