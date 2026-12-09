import { z } from 'zod'

export const TERMS_MAX_CLAUSES = 50
export const TERMS_MAX_CLAUSE_LENGTH = 1000

export const termsClauseSchema = z
  .string()
  .trim()
  .min(1, 'A clause cannot be empty.')
  .max(TERMS_MAX_CLAUSE_LENGTH, `Keep each clause under ${TERMS_MAX_CLAUSE_LENGTH} characters.`)

export const termsClausesSchema = z
  .array(termsClauseSchema)
  .min(1, 'Add at least one clause.')
  .max(TERMS_MAX_CLAUSES, `Use at most ${TERMS_MAX_CLAUSES} clauses.`)

export const termsTemplateInputSchema = z.object({
  name: z.string().trim().min(1, 'Name is required.').max(80, 'Keep the name under 80 characters.'),
  clauses: termsClausesSchema,
})

export type TermsTemplateInput = z.infer<typeof termsTemplateInputSchema>
