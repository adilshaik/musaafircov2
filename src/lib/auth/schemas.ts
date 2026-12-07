import { z } from 'zod'

const MAX_PASSWORD_BYTES = 72

// bcrypt only uses the first 72 bytes, so the limit is on UTF-8 bytes, not characters.
const withinBcryptLimit = (value: string) =>
  new TextEncoder().encode(value).length <= MAX_PASSWORD_BYTES

const tooLongMessage = 'Password is too long (72 bytes maximum; non-English characters count for more).'

const emailField = z
  .string()
  .trim()
  .toLowerCase()
  .pipe(z.email('Enter a valid email address.'))

export const signInSchema = z.object({
  email: emailField,
  password: z
    .string()
    .min(1, 'Enter your password.')
    .refine(withinBcryptLimit, tooLongMessage),
})

export const registerSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, 'Name must be at least 2 characters.')
      .max(80, 'Name must be at most 80 characters.'),
    email: emailField,
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters.')
      .refine(withinBcryptLimit, tooLongMessage),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match.',
  })

export type SignInInput = z.infer<typeof signInSchema>
export type RegisterInput = z.infer<typeof registerSchema>
