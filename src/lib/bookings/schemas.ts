import { z } from 'zod'

const phoneField = z
  .string()
  .trim()
  .regex(/^\+?[\d\s-]+$/, 'Enter a valid phone number.')
  .transform((value) => {
    const digits = value.replace(/\D/g, '')
    return value.startsWith('+') ? `+${digits}` : digits
  })
  .refine(
    (value) => {
      const length = value.replace(/\D/g, '').length
      return length >= 10 && length <= 15
    },
    'Phone number must have 10 to 15 digits.',
  )

export const bookingSchema = z.object({
  tripSlug: z.string().trim().min(1).max(120),
  departureId: z.string().trim().min(1).max(120),
  travellers: z.coerce
    .number()
    .int('Travellers must be a whole number.')
    .min(1, 'At least 1 traveller is required.')
    .max(12, 'You can book up to 12 travellers at once.'),
  phone: phoneField,
  emergencyContactName: z
    .string()
    .trim()
    .min(2, 'Enter the emergency contact name.')
    .max(80),
  emergencyContactPhone: phoneField,
  notes: z
    .string()
    .trim()
    .max(500, 'Notes must be at most 500 characters.')
    .optional()
    .transform((value) => value || undefined),
})

export type BookingInput = z.infer<typeof bookingSchema>
