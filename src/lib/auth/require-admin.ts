import 'server-only'
import { redirect } from 'next/navigation'
import { auth } from '@/auth'
import { sql } from '@/lib/db'
import { UserRole } from '@/types/roles'
import type { AuthedUser } from '@/lib/auth/require-user'

/**
 * Returns the signed-in admin, or sends everyone else to the home page. Call at
 * the start of every admin page, query and action. The token role is only a
 * hint: the database row must still say admin on every call, so a demotion
 * revokes access immediately and a stale token never keeps it.
 */
export async function requireAdmin(): Promise<AuthedUser> {
  const session = await auth()
  const user = session?.user
  if (!user?.id || user.role !== UserRole.Admin) redirect('/')
  const rows = (await sql`
    SELECT email FROM users WHERE id = ${user.id}::uuid AND role = ${UserRole.Admin}::text
  `) as { email: string }[]
  const email = rows[0]?.email
  if (!email) redirect('/')
  return { id: user.id, name: user.name ?? '', email, image: user.image }
}
