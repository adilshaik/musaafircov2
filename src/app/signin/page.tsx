import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { auth } from '@/auth'
import { sessionUserExists } from '@/lib/auth/require-user'
import { DEFAULT_SIGN_IN_REDIRECT, safeCallbackUrl } from '@/lib/auth/safe-redirect'
import Container from '@/components/layout/Container'
import Alert from '@/components/ui/Alert'
import GoogleButton from '@/components/auth/GoogleButton'
import AuthForm from '@/components/auth/AuthForm'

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
    <>
      <div className="bg-forest pt-28 pb-16">
        <Container>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sunset mb-3 font-sans">
            Welcome, Musaafir
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-sand mb-4">
            Your next safar starts here.
          </h1>
          <p className="text-sand/60 max-w-md">
            Sign in to book trips and keep track of your adventures with us.
          </p>
        </Container>
      </div>

      <div className="bg-sand py-12 md:py-16">
        <Container narrow>
          <div className="mx-auto max-w-md rounded-3xl bg-white p-6 shadow-[0_20px_60px_rgba(26,36,33,0.12)] sm:p-8">
            <div className="space-y-4">
              {fromBooking && <Alert variant="info">Sign in to book your trip.</Alert>}
              {hasError && <Alert>{AUTH_ERROR_MESSAGE}</Alert>}
            </div>

            <div className="mt-4">
              <GoogleButton callbackUrl={callbackUrl} />
            </div>

            <div className="my-6 flex items-center gap-3 text-xs uppercase tracking-wider text-stone">
              <span className="h-px flex-1 bg-stone/20" />
              or
              <span className="h-px flex-1 bg-stone/20" />
            </div>

            <AuthForm callbackUrl={callbackUrl} />
          </div>
        </Container>
      </div>
    </>
  )
}
