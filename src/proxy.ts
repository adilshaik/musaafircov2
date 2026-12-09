import NextAuth from 'next-auth'
import { authConfig } from '@/auth.config'

const { auth } = NextAuth({
  ...authConfig,
  callbacks: {
    authorized({ auth, request }) {
      if (auth) return true
      const { pathname, search } = request.nextUrl
      const signInUrl = new URL('/signin', request.nextUrl)
      signInUrl.searchParams.set('callbackUrl', `${pathname}${search}`)
      return Response.redirect(signInUrl)
    },
  },
})

export const proxy = auth

export const config = {
  matcher: [
    '/trips/:slug/book',
    '/trips/:slug/book/:path*',
    '/admin/:path*',
    '/account/:path*',
    '/post-signin',
    '/bookings/:path*',
  ],
}
