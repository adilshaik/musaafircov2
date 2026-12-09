import 'server-only'
import { getBookingFormConfig } from '@/data/booking-forms'
import { getTripBookingSettings } from '@/lib/trips'
import { clauseFromText } from '@/lib/bookings/clause'
import type { BookingFormConfig } from '@/lib/forms/types'

/**
 * Form config for a trip: per-slug field overrides from booking-forms, with
 * the trip's stored terms and GST layered on top. Falls back to the defaults
 * when the trip has no stored terms.
 */
export async function getTripBookingConfig(slug: string): Promise<BookingFormConfig> {
  const [base, stored] = await Promise.all([getBookingFormConfig(slug), getTripBookingSettings(slug)])
  if (!stored) return base
  return {
    ...base,
    gstPercent: stored.gstPercent,
    terms:
      stored.terms.length > 0
        ? { ...base.terms, clauses: stored.terms.map(clauseFromText) }
        : base.terms,
  }
}
