'use server'

import { AuthError } from 'next-auth'
import { signIn, signOut } from '@/auth'
import { toFieldErrors } from '@/lib/form-errors'
import { registerSchema, signInSchema } from '@/lib/auth/schemas'
import { DEFAULT_SIGN_IN_REDIRECT, safeCallbackUrl } from '@/lib/auth/safe-redirect'
import { createCredentialsUser } from '@/lib/auth/users'

export interface AuthFormState {
  error?: string
  fieldErrors?: Record<string, string[]>
}

const GENERIC_ERROR = 'Something went wrong. Please try again.'

function readString(formData: FormData, key: string): string {
  const value = formData.get(key)
  return typeof value === 'string' ? value : ''
}

async function signInWithCredentials(
  email: string,
  password: string,
  redirectTo: string,
): Promise<AuthFormState> {
  try {
    await signIn('credentials', { email, password, redirectTo })
  } catch (error) {
    if (error instanceof AuthError) {
      return {
        error:
          error.type === 'CredentialsSignin'
            ? 'Incorrect email or password.'
            : GENERIC_ERROR,
      }
    }
    throw error
  }
  return {}
}

export async function credentialsSignInAction(
  _prev: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const redirectTo = safeCallbackUrl(
    readString(formData, 'callbackUrl'),
    DEFAULT_SIGN_IN_REDIRECT,
  )
  const parsed = signInSchema.safeParse({
    email: readString(formData, 'email'),
    password: readString(formData, 'password'),
  })
  if (!parsed.success) {
    return { error: 'Incorrect email or password.' }
  }
  return signInWithCredentials(parsed.data.email, parsed.data.password, redirectTo)
}

export async function registerAction(
  _prev: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const redirectTo = safeCallbackUrl(
    readString(formData, 'callbackUrl'),
    DEFAULT_SIGN_IN_REDIRECT,
  )
  const parsed = registerSchema.safeParse({
    name: readString(formData, 'name'),
    email: readString(formData, 'email'),
    password: readString(formData, 'password'),
    confirmPassword: readString(formData, 'confirmPassword'),
  })
  if (!parsed.success) {
    return { fieldErrors: toFieldErrors(parsed.error) }
  }

  const { name, email, password } = parsed.data
  let result
  try {
    result = await createCredentialsUser({ name, email, password })
  } catch {
    return { error: GENERIC_ERROR }
  }
  if (!result.ok) {
    return {
      fieldErrors: {
        email: [
          result.existingHasPassword
            ? 'An account with this email already exists. Try signing in.'
            : 'An account with this email already exists. You may have signed up with Google.',
        ],
      },
    }
  }
  return signInWithCredentials(email, password, redirectTo)
}

export async function googleSignInAction(callbackUrl: string): Promise<void> {
  await signIn('google', {
    redirectTo: safeCallbackUrl(callbackUrl, DEFAULT_SIGN_IN_REDIRECT),
  })
}

export async function signOutAction(): Promise<void> {
  await signOut({ redirectTo: '/' })
}
