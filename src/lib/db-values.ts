/** Normalises a timestamp column (Date or string depending on driver settings) to ISO 8601. */
export function toIso(value: Date | string): string {
  return new Date(value).toISOString()
}

export function toIsoOrNull(value: Date | string | null): string | null {
  return value === null ? null : toIso(value)
}
