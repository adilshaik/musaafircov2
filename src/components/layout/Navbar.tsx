'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import Button from '@/components/ui/Button'
import Avatar from '@/components/ui/Avatar'
import ProfileMenu from '@/components/layout/ProfileMenu'
import { getAccountLinks, getAdminNavLinks } from '@/components/layout/accountLinks'
import { signOutAction } from '@/lib/auth/actions'

const navLinks = [
  { href: '/trips', label: 'Safar' },
  { href: '/contact', label: 'Log' },
  { href: '/about', label: 'Kahaniya' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [openPath, setOpenPath] = useState<string | null>(null)
  const pathname = usePathname()
  const { data: session, status } = useSession()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isHome = pathname === '/'
  const transparent = isHome && !scrolled
  const user = session?.user
  const primaryLinks = [...navLinks, ...getAdminNavLinks(user?.role)]
  const primaryHrefs = new Set(primaryLinks.map((link) => link.href))
  // Keyed to the pathname so any navigation (links, back/forward, sign-out) closes the drawer
  const menuOpen = openPath === pathname
  const closeMenu = () => setOpenPath(null)

  return (
    <header
      className={cn(
        'fixed top-0 inset-x-0 z-40 transition-all duration-300',
        transparent
          ? 'bg-transparent'
          : 'bg-forest/95 backdrop-blur-md shadow-md'
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none" onClick={closeMenu}>
            <span
              className={cn(
                'font-accent text-xl tracking-[0.08em] transition-colors',
                transparent ? 'text-white' : 'text-sand'
              )}
            >
              MUSAAFIR <span className="text-sunset">CO</span>
            </span>
            <span className="mt-1 text-[0.58rem] uppercase tracking-[0.28em] text-white/40">
              Safar • Log • Kahaniya
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {primaryLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'px-4 py-2 rounded-full text-sm font-semibold transition-colors',
                  pathname.startsWith(link.href)
                    ? 'text-sunset'
                    : transparent
                      ? 'text-white/80 hover:text-white'
                      : 'text-sand/80 hover:text-sand'
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center">
            {status === 'loading' ? (
              <span
                aria-hidden="true"
                className="size-9 rounded-full bg-white/10 animate-pulse"
              />
            ) : user ? (
              <ProfileMenu user={user} />
            ) : (
              <Button href="/signin" variant="primary" size="sm">
                Sign in
              </Button>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpenPath(menuOpen ? null : pathname)}
            aria-label="Toggle menu"
            className={cn(
              'md:hidden p-2 rounded-full transition-colors cursor-pointer',
              transparent
                ? 'text-white hover:bg-white/10'
                : 'text-sand hover:bg-white/10'
            )}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="md:hidden bg-forest border-t border-white/10">
          <nav className="flex flex-col px-4 py-4 gap-1">
            {primaryLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className={cn(
                  'px-4 py-3 rounded-2xl text-sm font-semibold transition-colors',
                  pathname.startsWith(link.href)
                    ? 'text-sunset bg-white/5'
                    : 'text-sand/80 hover:text-sand hover:bg-white/5'
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-3 border-t border-white/10 pt-4">
              {status === 'loading' ? (
                <span
                  aria-hidden="true"
                  className="block h-10 rounded-full bg-white/10 animate-pulse"
                />
              ) : user ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-3 px-4">
                    <Avatar
                      name={user.name}
                      email={user.email}
                      image={user.image}
                      className="size-10 shrink-0"
                    />
                    <div className="min-w-0">
                      {user.name && (
                        <p className="truncate text-sm font-semibold text-sand">{user.name}</p>
                      )}
                      {user.email && (
                        <p className="truncate text-xs text-sand/60">{user.email}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-col gap-1">
                    {getAccountLinks(user.role)
                      .filter((link) => !primaryHrefs.has(link.href))
                      .map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={closeMenu}
                        className="rounded-2xl px-4 py-3 text-sm font-semibold text-sand/80 transition-colors hover:bg-white/5 hover:text-sand"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                  <form action={signOutAction}>
                    <Button type="submit" variant="outline" size="sm" fullWidth className="border-sand/40 text-sand hover:bg-sand hover:text-forest">
                      Sign out
                    </Button>
                  </form>
                </div>
              ) : (
                <Button href="/signin" variant="primary" size="sm" fullWidth onClick={closeMenu}>
                  Sign in
                </Button>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
