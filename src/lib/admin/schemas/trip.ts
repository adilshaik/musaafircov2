import { z } from 'zod'
import { termsClausesSchema } from '@/lib/admin/schemas/terms'
import { isDriveFolderUrl, isDriveUrl, normalizeImageUrl } from '@/lib/image-url'

export const TRIP_TYPES = ['trek', 'weekend', 'backpacking', 'roadtrip'] as const
export const DIFFICULTIES = ['easy', 'moderate', 'challenging', 'tough'] as const
export const TRIP_STATUSES = ['draft', 'published'] as const

/** Slugs that would collide with static admin routes such as /admin/trips/new. */
export const RESERVED_SLUGS = ['new', 'edit']

export const slugSchema = z
  .string()
  .trim()
  .min(2, 'Slug is too short.')
  .max(80, 'Slug is too long.')
  .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'Use lowercase letters, numbers and single hyphens.')
  .refine((slug) => !RESERVED_SLUGS.includes(slug), 'This slug is reserved. Choose another.')

/**
 * Absolute http(s) URL or a site-relative path such as /images/trip.jpg.
 * Google Drive file links are rewritten to a directly loadable image URL.
 */
export const imageRefSchema = z
  .string()
  .trim()
  .max(2000, 'Image link is too long.')
  .refine((value) => !isDriveFolderUrl(value), {
    message: 'This is a Drive folder link. Share a single image file (Anyone with the link) and paste its link.',
  })
  .transform(normalizeImageUrl)
  .refine((value) => !isDriveUrl(value), {
    message: 'Paste a link to a single shared image file.',
  })
  .refine((value) => /^https?:\/\/\S+$/.test(value) || /^\/(?!\/)\S*$/.test(value), {
    message: 'Enter a full https:// link or a path starting with /.',
  })

const text = (label: string, max: number) =>
  z.string().trim().min(1, `${label} is required.`).max(max, `Keep ${label.toLowerCase()} under ${max} characters.`)

const textList = (label: string, maxItems = 50, maxLength = 500) =>
  z
    .array(z.string().trim().min(1, `${label} cannot contain an empty line.`).max(maxLength, `Keep each line under ${maxLength} characters.`))
    .max(maxItems, `Use at most ${maxItems} entries.`)

const isoDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Use the format YYYY-MM-DD.')
  .refine((value) => {
    const date = new Date(`${value}T00:00:00Z`)
    return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
  }, 'Enter a real calendar date.')

export const itineraryDaySchema = z.object({
  day: z.number().int().min(1),
  title: text('Title', 150),
  description: text('Description', 2000),
  meals: z.array(z.string().trim().min(1).max(60)).max(6).optional(),
  stay: z.string().trim().max(150).optional(),
})

export const departureInputSchema = z
  .object({
    /** Omit for a new departure. Keep the existing id when editing so bookings stay linked. */
    id: z
      .string()
      .trim()
      .regex(/^[A-Za-z0-9_-]{1,40}$/, 'Invalid departure id.')
      .optional(),
    startDate: isoDate,
    endDate: isoDate,
    slotsTotal: z.number().int('Seats must be a whole number.').min(1, 'At least 1 seat.').max(500),
    /** Whole rupees per traveller, or null to use the trip price. */
    priceOverride: z.number().int('Price must be in whole rupees.').positive('Price must be above 0.').max(10_000_000).nullable().optional(),
  })
  .refine((d) => d.startDate <= d.endDate, {
    message: 'End date must be on or after the start date.',
    path: ['endDate'],
  })

export const faqSchema = z.object({
  q: text('Question', 300),
  a: text('Answer', 2000),
})

export const tripInputSchema = z
  .object({
    /** Generated from the title when omitted. Immutable after creation, so ignored on update. */
    slug: slugSchema.optional(),
    title: text('Title', 120),
    type: z.enum(TRIP_TYPES, 'Choose a trip type.'),
    region: text('Region', 80),
    location: text('Location', 200),
    durationDays: z.number().int().min(1, 'At least 1 day.').max(60),
    /** Whole rupees per traveller. */
    basePrice: z.number().int('Price must be in whole rupees.').positive('Price must be above 0.').max(10_000_000),
    difficulty: z.enum(DIFFICULTIES, 'Choose a difficulty.'),
    summary: z.string().trim().max(3000, 'Keep the summary under 3000 characters.'),
    heroImage: z.union([imageRefSchema, z.literal('')]),
    gallery: z.array(imageRefSchema).max(20),
    itinerary: z.array(itineraryDaySchema).min(1, 'Add at least one itinerary day.').max(60),
    inclusions: textList('Inclusions'),
    exclusions: textList('Exclusions'),
    thingsToCarry: textList('Things to carry'),
    safetyNotes: textList('Safety notes'),
    faqs: z.array(faqSchema).max(30),
    departures: z.array(departureInputSchema).max(60),
    featured: z.boolean(),
    status: z.enum(TRIP_STATUSES),
    gstPercent: z.number().min(0, 'GST cannot be negative.').max(100, 'GST cannot exceed 100%.'),
    termsTemplateId: z.uuid().nullable().optional(),
    /** Omit to copy the chosen template's clauses. Provide to keep trip-specific edits. */
    terms: termsClausesSchema.optional(),
  })
  .superRefine((trip, ctx) => {
    trip.itinerary.forEach((day, index) => {
      if (day.day !== index + 1) {
        ctx.addIssue({
          code: 'custom',
          path: ['itinerary', index, 'day'],
          message: `Day numbers must run 1, 2, 3 in order. Expected ${index + 1}.`,
        })
      }
    })
    const seen = new Set<string>()
    trip.departures.forEach((departure, index) => {
      if (!departure.id) return
      if (seen.has(departure.id)) {
        ctx.addIssue({ code: 'custom', path: ['departures', index, 'id'], message: 'Duplicate departure id.' })
      }
      seen.add(departure.id)
    })
    if (trip.status === 'published' && !trip.heroImage) {
      ctx.addIssue({ code: 'custom', path: ['heroImage'], message: 'A hero image is required to publish.' })
    }
  })

export type TripInput = z.infer<typeof tripInputSchema>
export type DepartureInput = z.infer<typeof departureInputSchema>
export type ItineraryDayInput = z.infer<typeof itineraryDaySchema>
