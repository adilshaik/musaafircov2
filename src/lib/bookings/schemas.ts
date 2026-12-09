import { z } from 'zod'
import { MAX_TRAVELLERS_PER_BOOKING } from '@/lib/bookings/departures'

const detailsSchema = z
  .record(z.string(), z.unknown())
  .refine((record) => Object.keys(record).length <= 50, 'Too many fields.')

/** Either a saved profile of the signed-in user, or fresh answers (optionally saved to the profile). */
export const selectedTravellerSchema = z.union([
  z.object({ savedTravellerId: z.uuid() }),
  z.object({ details: detailsSchema, save: z.boolean().default(false) }),
])

export const createBookingInputSchema = z.object({
  tripSlug: z.string().trim().min(1).max(120),
  departureId: z.string().trim().min(1).max(120),
  travellers: z
    .array(selectedTravellerSchema)
    .min(1, 'Add at least one traveller.')
    .max(MAX_TRAVELLERS_PER_BOOKING, `You can book up to ${MAX_TRAVELLERS_PER_BOOKING} travellers at once.`),
  tripAnswers: detailsSchema.default({}),
  termsAccepted: z.literal(true, 'You must accept the terms to continue.'),
})

export type CreateBookingInput = z.input<typeof createBookingInputSchema>
export type SelectedTraveller = z.infer<typeof selectedTravellerSchema>

export const bookingIdSchema = z.uuid()

export const transactionIdSchema = z
  .string()
  .trim()
  .transform((value) => value.toUpperCase())
  .pipe(z.string().regex(/^[A-Z0-9]{6,40}$/, 'Enter the 6 to 40 character transaction ID (letters and numbers only).'))
