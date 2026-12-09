import { buildDefaultValues } from '@/lib/forms/schema'
import type { FieldDef, FormValues } from '@/lib/forms/types'

/** Controlled form values: text-like fields are strings, checkboxes are booleans. */
export type FormState = Record<string, string | boolean>
export type FieldErrors = Record<string, string[]>

/** Defaults for every field, overlaid with any stored answers (numbers become strings for inputs). */
export function toFormState(fields: FieldDef[], details?: FormValues): FormState {
  const state = buildDefaultValues(fields)
  if (!details) return state
  for (const field of fields) {
    const stored = details[field.name]
    if (stored === undefined || stored === null) continue
    state[field.name] = field.type === 'checkbox' ? stored === true : String(stored)
  }
  return state
}

/** Errors whose key starts with `prefix.`, re-keyed without it (e.g. `travellers.0.age` -> `age`). */
export function errorsUnder(errors: FieldErrors, prefix: string): FieldErrors {
  const scoped: FieldErrors = {}
  const lead = `${prefix}.`
  for (const [key, messages] of Object.entries(errors)) {
    if (key.startsWith(lead)) scoped[key.slice(lead.length)] = messages
  }
  return scoped
}

/** Human-readable stored answer for read-only display. */
export function formatFieldValue(field: FieldDef, value: unknown): string {
  if (field.type === 'checkbox') return value === true ? 'Yes' : 'No'
  if (value === undefined || value === null || value === '') return '—'
  const text = String(value)
  if (field.type === 'select' || field.type === 'radio') {
    return field.options.find((option) => option.value === text)?.label ?? text
  }
  return text
}
