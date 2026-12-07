import 'server-only'
import { redirect } from 'next/navigation'
import { auth } from '@/auth'
import { safeCallbackUrl } from '@/lib/auth/safe-redirect'

export interface AuthedUser {
  id: string
  name: string
  email: string
  image?: string | null
}

export async function requireUser(callbackUrl: string): Promise<AuthedUser> {
  const session = await auth()
  const user = session?.user
  if (!user?.id || !user.email) {
    redirect(`/signin?callbackUrl=${encodeURIComponent(safeCallbackUrl(callbackUrl))}`)
  }
  return {
    id: user.id,
    name: user.name ?? '',
    email: user.email,
    image: user.image,
  }
}
