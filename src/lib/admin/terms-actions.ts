'use server'

import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { sql } from '@/lib/db'
import { requireAdmin } from '@/lib/auth/require-admin'
import { toFieldErrors } from '@/lib/form-errors'
import { termsTemplateInputSchema } from '@/lib/admin/schemas/terms'
import type { ActionState } from '@/types/booking'
import type { TermsTemplate } from '@/types/terms'

const GENERIC_ERROR = 'Something went wrong. Please try again.'
const NOT_FOUND = 'Terms template not found.'
const idSchema = z.uuid()

interface TemplateRow {
  id: string
  name: string
  clauses: string[]
  created_at: string | Date
  updated_at: string | Date
}

const toTemplate = (row: TemplateRow): TermsTemplate => ({
  id: row.id,
  name: row.name,
  clauses: row.clauses,
  createdAt: new Date(row.created_at).toISOString(),
  updatedAt: new Date(row.updated_at).toISOString(),
})

function isUniqueViolation(error: unknown): boolean {
  return typeof error === 'object' && error !== null && 'code' in error && error.code === '23505'
}

function invalid(error: z.ZodError): ActionState {
  const fieldErrors = toFieldErrors(error)
  return Object.keys(fieldErrors).length > 0
    ? { fieldErrors }
    : { error: error.issues[0]?.message ?? GENERIC_ERROR }
}

export async function listTermsTemplates(): Promise<TermsTemplate[]> {
  await requireAdmin()
  const rows = (await sql`
    SELECT id, name, clauses, created_at, updated_at FROM terms_templates ORDER BY lower(name)
  `) as TemplateRow[]
  return rows.map(toTemplate)
}

export async function getTermsTemplate(id: string): Promise<TermsTemplate | null> {
  await requireAdmin()
  if (!idSchema.safeParse(id).success) return null
  const rows = (await sql`
    SELECT id, name, clauses, created_at, updated_at FROM terms_templates WHERE id = ${id}::uuid
  `) as TemplateRow[]
  return rows[0] ? toTemplate(rows[0]) : null
}

/** On success `id` is the new template's id. */
export async function createTermsTemplateAction(input: unknown): Promise<ActionState & { id?: string }> {
  const admin = await requireAdmin()
  const parsed = termsTemplateInputSchema.safeParse(input)
  if (!parsed.success) return invalid(parsed.error)
  const { name, clauses } = parsed.data
  try {
    const rows = (await sql`
      INSERT INTO terms_templates (name, clauses, created_by)
      VALUES (${name}::text, ${JSON.stringify(clauses)}::jsonb, ${admin.id}::uuid)
      RETURNING id
    `) as { id: string }[]
    revalidatePath('/admin', 'layout')
    return { ok: true, id: rows[0]?.id }
  } catch (error) {
    if (isUniqueViolation(error)) return { fieldErrors: { name: ['A template with this name already exists.'] } }
    console.error('[admin] create terms template failed:', error)
    return { error: GENERIC_ERROR }
  }
}

/** Editing a template does not change trips already using it, they keep their snapshot. */
export async function updateTermsTemplateAction(id: string, input: unknown): Promise<ActionState> {
  await requireAdmin()
  if (!idSchema.safeParse(id).success) return { error: NOT_FOUND }
  const parsed = termsTemplateInputSchema.safeParse(input)
  if (!parsed.success) return invalid(parsed.error)
  const { name, clauses } = parsed.data
  try {
    const rows = (await sql`
      UPDATE terms_templates
      SET name = ${name}::text, clauses = ${JSON.stringify(clauses)}::jsonb, updated_at = now()
      WHERE id = ${id}::uuid
      RETURNING id
    `) as { id: string }[]
    if (!rows[0]) return { error: NOT_FOUND }
  } catch (error) {
    if (isUniqueViolation(error)) return { fieldErrors: { name: ['A template with this name already exists.'] } }
    console.error('[admin] update terms template failed:', error)
    return { error: GENERIC_ERROR }
  }
  revalidatePath('/admin', 'layout')
  return { ok: true }
}

/** Trips that used the template keep their clause snapshot. */
export async function deleteTermsTemplateAction(id: string): Promise<ActionState> {
  await requireAdmin()
  if (!idSchema.safeParse(id).success) return { error: NOT_FOUND }
  try {
    const rows = (await sql`DELETE FROM terms_templates WHERE id = ${id}::uuid RETURNING id`) as { id: string }[]
    if (!rows[0]) return { error: NOT_FOUND }
  } catch (error) {
    console.error('[admin] delete terms template failed:', error)
    return { error: GENERIC_ERROR }
  }
  revalidatePath('/admin', 'layout')
  return { ok: true }
}
