import { z } from 'zod'
import type { FieldDef } from '@/lib/forms/types'

const DEFAULT_MAX_LENGTH = 500
const TEXTAREA_MAX_LENGTH = 2000
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/

function isRealDate(value: string): boolean {
  if (!ISO_DATE.test(value)) return false
  const date = new Date(`${value}T00:00:00Z`)
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value)
}

// Blank input counts as "not answered" so optional fields can be left empty.
function blankToUndefined(value: unknown): unknown {
  if (typeof value === 'string') {
    const trimmed = value.trim()
    return trimmed === '' ? undefined : trimmed
  }
  return value === null ? undefined : value
}

function numericInput(value: unknown): unknown {
  const cleaned = blankToUndefined(value)
  return typeof cleaned === 'string' ? Number(cleaned) : cleaned
}

function buildFieldSchema(field: FieldDef): z.ZodType {
  const required = `${field.label} is required.`

  let base: z.ZodType
  switch (field.type) {
    case 'text':
    case 'textarea': {
      const max = field.maxLength ?? (field.type === 'textarea' ? TEXTAREA_MAX_LENGTH : DEFAULT_MAX_LENGTH)
      let schema = z.string().max(max, `${field.label} must be at most ${max} characters.`)
      if (field.type === 'text' && field.pattern) {
        schema = schema.regex(
          new RegExp(field.pattern),
          field.patternMessage ?? `${field.label} is not in a valid format.`,
        )
      }
      base = schema
      break
    }
    case 'tel':
      base = z
        .string()
        .max(30, `${field.label} is too long.`)
        .refine((value) => /^\+?[\d\s-]+$/.test(value), `Enter a valid ${field.label.toLowerCase()}.`)
        .transform((value) => value.replace(/[\s+-]/g, ''))
        .refine(
          (digits) => /^\d{10,15}$/.test(digits),
          `${field.label} must have 10 to 15 digits.`,
        )
      break
    case 'number': {
      let schema = z
        .number(`${field.label} must be a number.`)
        .int(`${field.label} must be a whole number.`)
      if (field.min !== undefined) schema = schema.min(field.min, `${field.label} must be at least ${field.min}.`)
      if (field.max !== undefined) schema = schema.max(field.max, `${field.label} must be at most ${field.max}.`)
      base = schema
      break
    }
    case 'select':
    case 'radio': {
      const allowed = new Set(
        field.type === 'radio' && field.acceptedValues
          ? field.acceptedValues
          : field.options.map((option) => option.value),
      )
      base = z.string().refine((value) => allowed.has(value), `Please choose a valid option for ${field.label}.`)
      break
    }
    case 'date': {
      let schema = z.string().refine(isRealDate, `Enter a valid date for ${field.label}.`)
      const { min, max } = field
      if (min) schema = schema.refine((value) => value >= min, `${field.label} must be on or after ${min}.`)
      if (max) schema = schema.refine((value) => value <= max, `${field.label} must be on or before ${max}.`)
      base = schema
      break
    }
    case 'checkbox': {
      const bool = z.boolean()
      return field.required
        ? z.preprocess((value) => value ?? false, bool.refine((value) => value, required))
        : z.preprocess((value) => value ?? false, bool)
    }
  }

  if (field.required) {
    return z.preprocess(numericOrText(field), z.custom((value) => value !== undefined, required).pipe(base))
  }
  return z.preprocess(numericOrText(field), base.optional())
}

function numericOrText(field: FieldDef): (value: unknown) => unknown {
  return field.type === 'number' ? numericInput : blankToUndefined
}

export function buildSchema(fields: FieldDef[]): z.ZodObject<Record<string, z.ZodType>> {
  const shape: Record<string, z.ZodType> = {}
  for (const field of fields) shape[field.name] = buildFieldSchema(field)
  // z.object strips unknown keys by default.
  return z.object(shape)
}

/** Initial values for a form UI: text-like fields are empty strings, checkboxes are false. */
export function buildDefaultValues(fields: FieldDef[]): Record<string, string | boolean> {
  const values: Record<string, string | boolean> = {}
  for (const field of fields) values[field.name] = field.type === 'checkbox' ? false : ''
  return values
}
