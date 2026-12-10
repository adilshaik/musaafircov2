import { z } from 'zod'

export const REVIEW_MAX_LENGTH = 1000

export const reviewInputSchema = z.object({
  bookingId: z.uuid('Booking not found.'),
  rating: z.number().int('Choose a rating from 1 to 5.').min(1, 'Choose a rating from 1 to 5.').max(5, 'Choose a rating from 1 to 5.'),
  body: z
    .string()
    .trim()
    .max(REVIEW_MAX_LENGTH, `Keep your review under ${REVIEW_MAX_LENGTH} characters.`)
    .optional()
    .nullable()
    .transform((value) => (value ? value : null)),
})

export type ReviewInput = z.input<typeof reviewInputSchema>
