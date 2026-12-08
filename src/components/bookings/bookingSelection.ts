import type { FormState } from '@/components/forms/formValues'

/** A traveller picked for this booking: a saved profile, or answers entered just now. */
export type SelectedTraveller =
  | { key: string; kind: 'saved'; id: string }
  | { key: string; kind: 'new'; values: FormState; save: boolean }
