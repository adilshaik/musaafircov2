import { formatFieldValue } from '@/components/forms/formValues'
import type { FieldDef, FormValues } from '@/lib/forms/types'

const SUMMARY_FIELDS = ['age', 'gender']

/** Short secondary line for traveller cards, e.g. "28 · Female". Empty when nothing is known. */
export function travellerSummary(fields: FieldDef[], details: FormValues): string {
  return SUMMARY_FIELDS.flatMap((name) => {
    const field = fields.find((candidate) => candidate.name === name)
    const value = details[name]
    return field && value !== undefined && value !== '' ? [formatFieldValue(field, value)] : []
  }).join(' · ')
}
