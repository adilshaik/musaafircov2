import 'server-only'
import { redirect } from 'next/navigation'
import { auth } from '@/auth'
import { sql } from '@/lib/db'
import { safeCallbackUrl } from '@/lib/auth/safe-redirect'

export interface AuthedUser {
  id: string
  name: string
  email: string
  image?: string | null
}

/**
 * JWT sessions outlive the user row, so a deleted account keeps a valid token.
 * True only when the signed-in user's row still exists in the database.
 */
export async function sessionUserExists(userId: string): Promise<boolean> {
  const rows = (await sql`SELECT 1 AS ok FROM users WHERE id = ${userId}::uuid`) as unknown[]
  return rows.length > 0
}

export async function requireUser(callbackUrl: string): Promise<AuthedUser> {
  const session = await auth()
  const user = session?.user
  if (!user?.id || !user.email) {
    redirect(`/signin?callbackUrl=${encodeURIComponent(safeCallbackUrl(callbackUrl))}`)
  }
  if (!(await sessionUserExists(user.id))) {
    redirect(`/signin?callbackUrl=${encodeURIComponent(safeCallbackUrl(callbackUrl))}`)
  }
  return {
    id: user.id,
    name: user.name ?? '',
    email: user.email,
    image: user.image,
  }
}
