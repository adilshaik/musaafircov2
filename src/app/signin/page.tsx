import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { auth } from '@/auth'
import { sessionUserExists } from '@/lib/auth/require-user'
import { DEFAULT_SIGN_IN_REDIRECT, safeCallbackUrl } from '@/lib/auth/safe-redirect'
import Reveal from '@/components/motion/Reveal'
import Alert from '@/components/ui/Alert'
import GoogleButton from '@/components/auth/GoogleButton'
import AuthForm from '@/components/auth/AuthForm'
import AuthBrandPanel from '@/components/auth/AuthBrandPanel'

export const metadata: Metadata = {
  title: 'Sign in',
  robots: { index: false },
}

interface SignInPageProps {
  searchParams: Promise<{ callbackUrl?: string | string[]; error?: string | string[] }>
}

const AUTH_ERROR_MESSAGE =
  'We could not sign you in. Please try again, or use a different sign-in method.'

function firstValue(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value
}

export default async function SignInPage({ searchParams }: SignInPageProps) {
  const params = await searchParams
  const callbackUrl = safeCallbackUrl(
    firstValue(params.callbackUrl),
    DEFAULT_SIGN_IN_REDIRECT,
  )

  const session = await auth()
  if (session?.user?.id && (await sessionUserExists(session.user.id))) redirect(callbackUrl)

  const fromBooking = callbackUrl.includes('/book')
  const hasError = Boolean(firstValue(params.error))

  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <AuthBrandPanel />

      <div className="relative -mt-8 flex items-start justify-center rounded-t-3xl bg-sand px-gutter pt-8 pb-12 lg:mt-0 lg:items-center lg:rounded-none lg:pt-32 lg:pb-16">
        <Reveal variant="up" className="w-full max-w-md">
          <div className="rounded-3xl bg-white p-5 shadow-lift sm:p-8">
            {(fromBooking || hasError) && (
              <div className="mb-5 space-y-3">
                {fromBooking && (
                  <Alert variant="info" className="animate-fade-in-up">
                    Sign in to book your trip.
                  </Alert>
                )}
                {hasError && <Alert className="animate-fade-in-up">{AUTH_ERROR_MESSAGE}</Alert>}
              </div>
            )}

            <GoogleButton callbackUrl={callbackUrl} />

            <div className="my-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-stone">
              <span className="h-px flex-1 bg-stone/20" />
              or use email
              <span className="h-px flex-1 bg-stone/20" />
            </div>

            <AuthForm callbackUrl={callbackUrl} />
          </div>
        </Reveal>
      </div>
    </div>
  )
}
