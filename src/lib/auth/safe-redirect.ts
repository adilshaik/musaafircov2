// Where a user lands after signing in when nothing sent them here to return
// somewhere specific (e.g. the header's Sign in button). That page picks the
// destination by role: admins to the dashboard, everyone else to the home page.
export const DEFAULT_SIGN_IN_REDIRECT = '/post-signin'

const AUTH_PATHS = ['/signin', '/api/auth']

function isAuthPath(path: string): boolean {
  const pathname = path.split(/[?#]/)[0]
  return AUTH_PATHS.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  )
}

export function safeCallbackUrl(
  raw: string | null | undefined,
  fallback = '/',
): string {
  if (!raw || !raw.startsWith('/') || raw.startsWith('//')) return fallback
  if (raw.includes('\\') || /[\u0000-\u001f]/.test(raw)) return fallback
  if (isAuthPath(raw)) return fallback
  return raw
}
