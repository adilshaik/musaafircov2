export interface FieldOption {
  value: string
  label: string
}

interface BaseField {
  /** Key in the stored answers object. Must be unique within a field list. */
  name: string
  label: string
  required: boolean
  placeholder?: string
  helpText?: string
}

export interface TextField extends BaseField {
  type: 'text'
  maxLength?: number
  /** Regular expression source the value must match. */
  pattern?: string
  patternMessage?: string
}

export interface NumberField extends BaseField {
  type: 'number'
  min?: number
  max?: number
}

export interface TelField extends BaseField {
  type: 'tel'
}

export interface TextareaField extends BaseField {
  type: 'textarea'
  maxLength?: number
}

export interface SelectField extends BaseField {
  type: 'select'
  options: FieldOption[]
}

export interface RadioField extends BaseField {
  type: 'radio'
  options: FieldOption[]
  /** When set, only these option values are accepted (e.g. a confirmation question). */
  acceptedValues?: string[]
}

export interface CheckboxField extends BaseField {
  type: 'checkbox'
}

export interface DateField extends BaseField {
  type: 'date'
  /** ISO dates (YYYY-MM-DD). */
  min?: string
  max?: string
}

export type FieldDef =
  | TextField
  | NumberField
  | TelField
  | TextareaField
  | SelectField
  | RadioField
  | CheckboxField
  | DateField

export interface FormSection {
  id: string
  title: string
  description?: string
  fields: FieldDef[]
}

export interface TermsClause {
  heading: string
  body: string
}

export interface BookingTerms {
  title: string
  clauses: TermsClause[]
  agreementLabel: string
}

export interface BookingFormConfig {
  /** Asked once per traveller. Must include a required `fullName` field. */
  travellerFields: FieldDef[]
  /** Asked once per booking. */
  tripFields: FieldDef[]
  terms: BookingTerms
  gstPercent: number
}

/** Answers keyed by field name, as stored in jsonb. */
export type FormValues = Record<string, unknown>

/** Field every traveller form must define; used for labels and emails. */
export const TRAVELLER_NAME_FIELD = 'fullName'

export function travellerDisplayName(details: FormValues): string {
  const name = details[TRAVELLER_NAME_FIELD]
  return typeof name === 'string' && name.trim() ? name.trim() : 'Traveller'
}
