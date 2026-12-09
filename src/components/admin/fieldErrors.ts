import type { ZodError } from 'zod'

/** Messages keyed by dotted field path, e.g. `itinerary.0.title`. */
export type FieldErrors = Record<string, string[]>

export function fieldErrorsFromZod(error: ZodError): FieldErrors {
  const errors: FieldErrors = {}
  for (const issue of error.issues) {
    const key = issue.path.join('.')
    errors[key] = [...(errors[key] ?? []), issue.message]
  }
  return errors
}

export function errorOf(errors: FieldErrors, key: string): string | undefined {
  return errors[key]?.[0]
}

/**
 * Error for a whole list. The server also reports nested messages under the
 * list key, so it is hidden when a row already shows its own error.
 */
export function listErrorOf(errors: FieldErrors, key: string): string | undefined {
  const prefix = `${key}.`
  return Object.keys(errors).some((k) => k.startsWith(prefix)) ? undefined : errorOf(errors, key)
}
