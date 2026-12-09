import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { auth } from '@/auth'
import { requireUser } from '@/lib/auth/require-user'
import { DEFAULT_SIGN_IN_REDIRECT } from '@/lib/auth/safe-redirect'
import { UserRole } from '@/types/roles'

export const metadata: Metadata = {
  robots: { index: false },
}

export default async function PostSignInPage() {
  await requireUser(DEFAULT_SIGN_IN_REDIRECT)
  const session = await auth()
  redirect(session?.user?.role === UserRole.Admin ? '/admin/dashboard' : '/')
}
