import type { TermsClause } from '@/lib/forms/types'

/**
 * Stored clauses are plain strings. Those written "Heading: body" are split
 * into a short heading and a body. Anything else gets a numbered heading.
 */
export function clauseFromText(text: string, index: number): TermsClause {
  const split = text.indexOf(': ')
  if (split > 0 && split <= 80 && !/[.\n]/.test(text.slice(0, split))) {
    return { heading: text.slice(0, split).trim(), body: text.slice(split + 2).trim() }
  }
  return { heading: `Clause ${index + 1}`, body: text.trim() }
}
