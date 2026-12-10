import { z } from 'zod'
import { imageRefSchema } from '@/lib/admin/schemas/trip'

export const FOUNDER_MAX_LIKES = 12
export const FOUNDER_MAX_GALLERY = 24

const required = (label: string, max: number) =>
  z.string().trim().min(1, `${label} is required.`).max(max, `Keep ${label.toLowerCase()} under ${max} characters.`)

export const founderGalleryItemSchema = z.object({
  url: imageRefSchema.refine((value) => value.length > 0, 'Image link is required.'),
  caption: z.string().trim().max(140, 'Keep the caption under 140 characters.'),
})

export const founderInputSchema = z.object({
  name: required('Name', 80),
  title: required('Title', 80),
  /** Blank lines separate paragraphs. */
  bio: z
    .string()
    .transform((value) => value.replace(/\r\n?/g, '\n').trim())
    .pipe(z.string().max(4000, 'Keep the bio under 4000 characters.')),
  likes: z
    .array(z.string().trim().max(120, 'Keep each item under 120 characters.'))
    .max(50)
    .transform((items) => items.filter((item) => item.length > 0))
    .pipe(z.array(z.string()).max(FOUNDER_MAX_LIKES, `Use at most ${FOUNDER_MAX_LIKES} items.`)),
  photoUrl: z.union([imageRefSchema, z.literal('')]),
  gallery: z.array(founderGalleryItemSchema).max(FOUNDER_MAX_GALLERY, `Use at most ${FOUNDER_MAX_GALLERY} photos.`),
})

export type FounderInput = z.infer<typeof founderInputSchema>
