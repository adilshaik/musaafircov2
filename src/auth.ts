import NextAuth from 'next-auth'
import Credentials from 'next-auth/providers/credentials'
import Google from 'next-auth/providers/google'
import bcrypt from 'bcryptjs'
import { authConfig } from '@/auth.config'
import { signInSchema } from '@/lib/auth/schemas'
import { getUserByEmail, upsertGoogleUser } from '@/lib/auth/users'

// Valid bcrypt hash of a throwaway string, compared against when the user is
// missing so response time does not reveal which emails are registered.
const DUMMY_HASH = '$2b$12$c3SkyHdvzRCR3X2NkaznIun1GddRI3Nv9c9xjpF6IUsNWLevZzNTy'

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Google,
    Credentials({
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        const parsed = signInSchema.safeParse(credentials)
        if (!parsed.success) return null
        const user = await getUserByEmail(parsed.data.email)
        const valid = await bcrypt.compare(
          parsed.data.password,
          user?.passwordHash ?? DUMMY_HASH,
        )
        if (!user || !user.passwordHash || !valid) return null
        return {
          id: user.id,
          name: user.name,
          email: user.email,
          image: user.image,
        }
      },
    }),
  ],
  callbacks: {
    ...authConfig.callbacks,
    async signIn({ user, account, profile }) {
      if (account?.provider !== 'google') return true
      if (!profile?.email_verified || !profile.email || !account.providerAccountId) {
        return false
      }
      const dbUser = await upsertGoogleUser({
        googleId: account.providerAccountId,
        email: profile.email,
        name: profile.name ?? profile.email,
        image: typeof profile.picture === 'string' ? profile.picture : null,
      }).catch((error: unknown) => {
        console.error('[auth] Google user upsert failed:', error)
        return null
      })
      if (!dbUser) return false
      // Auth.js passes this same user object to the jwt callback; replace the
      // Google sub with our own id.
      user.id = dbUser.id
      return true
    },
    jwt({ token, user }) {
      if (user?.id) token.id = user.id
      // A token without our id must not yield a session that looks signed in.
      return typeof token.id === 'string' ? token : null
    },
    session({ session, token }) {
      if (typeof token.id === 'string') session.user.id = token.id
      return session
    },
  },
})
