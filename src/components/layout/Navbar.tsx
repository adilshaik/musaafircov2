'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { useSession } from 'next-auth/react'
import { AnimatePresence, m, useMotionValueEvent, useScroll } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import Button from '@/components/ui/Button'
import Avatar from '@/components/ui/Avatar'
import ProfileMenu from '@/components/layout/ProfileMenu'
import { getAccountLinks, getAdminNavLinks } from '@/components/layout/accountLinks'
import useDialogBehavior from '@/components/ui/useDialogBehavior'
import useMediaQuery from '@/components/motion/useMediaQuery'
import { EASE_OUT_EXPO } from '@/components/motion/revealVariants'
import { signOutAction } from '@/lib/auth/actions'

const navLinks = [
  { href: '/trips', label: 'Safar' },
  { href: '/contact', label: 'Log' },
  { href: '/kahaniya', label: 'Kahaniya' },
  { href: '/about', label: 'About' },
]

const listVariants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.06, delayChildren: 0.12 } },
}

const itemVariants = {
  hidden: { opacity: 0, x: 24 },
  shown: { opacity: 1, x: 0, transition: { duration: 0.5, ease: EASE_OUT_EXPO } },
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [openPath, setOpenPath] = useState<string | null>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const pathname = usePathname()
  const { data: session, status } = useSession()
  const isMobile = useMediaQuery('(max-width: 767px)')
  const { scrollY } = useScroll()

  const isHome = pathname === '/'
  const transparent = isHome && !scrolled
  const user = session?.user
  const primaryLinks = [...navLinks, ...getAdminNavLinks(user?.role)]
  const primaryHrefs = new Set(primaryLinks.map((link) => link.href))
  // Keyed to the pathname so any navigation (links, back/forward, sign-out) closes the drawer
  const menuOpen = openPath === pathname
  if (!isMobile && openPath !== null) setOpenPath(null)
  const closeMenu = () => setOpenPath(null)

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0
    setScrolled(latest > 24)
    setHidden(latest > previous && latest > 140)
  })

  useDialogBehavior({ open: menuOpen, onClose: closeMenu, containerRef: panelRef })

  const slideAway = isMobile && hidden && !menuOpen

  useEffect(() => {
    const root = document.documentElement
    if (slideAway) root.style.setProperty('--header-offset', '0px')
    else root.style.removeProperty('--header-offset')
    return () => {
      root.style.removeProperty('--header-offset')
    }
  }, [slideAway])

  return (
    <>
      <m.header
        animate={{ y: slideAway ? '-100%' : '0%' }}
        transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
        className="fixed inset-x-0 top-0 z-40 pt-safe"
      >
        <div
          aria-hidden="true"
          className={cn(
            'absolute inset-0 glass-dark shadow-[0_8px_30px_rgba(26,36,33,0.25)] transition-opacity duration-300',
            transparent ? 'opacity-0' : 'opacity-100'
          )}
        />
        <div className="relative mx-auto max-w-7xl px-gutter 2xl:max-w-[88rem]">
          <div className="flex h-16 items-center justify-between">
            <Link
              href="/"
              className="flex min-h-11 flex-col justify-center leading-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset focus-visible:ring-offset-2 focus-visible:ring-offset-forest rounded-lg"
              onClick={closeMenu}
            >
              <span className="font-accent text-xl tracking-[0.08em] text-sand sm:text-2xl">
                MUSAAFIR <span className="text-sunset">CO</span>
              </span>
              <span className="mt-1 text-[0.58rem] uppercase tracking-[0.28em] text-sand/60">
                Safar • Log • Kahaniya
              </span>
            </Link>

            <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
              {primaryLinks.map((link) => {
                const active = pathname.startsWith(link.href)
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'relative flex min-h-11 items-center rounded-full px-4 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset',
                      active ? 'text-sunset' : 'text-sand/80 hover:text-sand'
                    )}
                  >
                    {link.label}
                    {active && (
                      <m.span
                        layoutId="nav-underline"
                        aria-hidden="true"
                        transition={{ type: 'spring', stiffness: 500, damping: 36 }}
                        className="absolute inset-x-4 bottom-1.5 h-0.5 rounded-full bg-sunset"
                      />
                    )}
                  </Link>
                )
              })}
            </nav>

            <div className="hidden items-center md:flex">
              {status === 'loading' ? (
                <span aria-hidden="true" className="size-9 animate-pulse rounded-full bg-white/10" />
              ) : user ? (
                <ProfileMenu user={user} />
              ) : (
                <Button href="/signin" variant="primary" size="sm">
                  Sign in
                </Button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setOpenPath(pathname)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className="-mr-2 flex size-12 items-center justify-center rounded-full text-sand transition-[background-color,transform] active:scale-90 active:bg-white/10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset md:hidden"
            >
              <Menu size={24} aria-hidden="true" />
            </button>
          </div>
        </div>
      </m.header>

      <AnimatePresence>
        {menuOpen && (
          <m.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 md:hidden"
          >
            <div
              aria-hidden="true"
              onClick={closeMenu}
              className="absolute inset-0 bg-forest/60 backdrop-blur-sm"
            />
            <m.div
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              tabIndex={-1}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 340, damping: 38 }}
              className="absolute inset-y-0 right-0 flex w-[min(100%,26rem)] flex-col overflow-y-auto overscroll-contain bg-forest pt-safe pb-safe pr-safe shadow-[-20px_0_60px_rgba(0,0,0,0.35)] focus:outline-none"
            >
              <div className="flex h-16 shrink-0 items-center justify-between px-5">
                <span className="font-accent text-xl tracking-[0.08em] text-sand">
                  MUSAAFIR <span className="text-sunset">CO</span>
                </span>
                <button
                  type="button"
                  onClick={closeMenu}
                  aria-label="Close menu"
                  className="-mr-2 flex size-12 items-center justify-center rounded-full text-sand transition-[background-color,transform] active:scale-90 active:bg-white/10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset"
                >
                  <X size={24} aria-hidden="true" />
                </button>
              </div>

              <m.nav
                aria-label="Mobile"
                variants={listVariants}
                initial="hidden"
                animate="shown"
                className="flex flex-1 flex-col gap-1 px-4 pb-6"
              >
                {primaryLinks.map((link) => {
                  const active = pathname.startsWith(link.href)
                  return (
                    <m.div key={link.href} variants={itemVariants}>
                      <Link
                        href={link.href}
                        onClick={closeMenu}
                        aria-current={active ? 'page' : undefined}
                        className={cn(
                          'flex min-h-14 items-center rounded-2xl px-4 font-display text-2xl font-semibold transition-colors active:bg-white/10',
                          active ? 'bg-white/5 text-sunset' : 'text-sand hover:bg-white/5'
                        )}
                      >
                        {link.label}
                      </Link>
                    </m.div>
                  )
                })}

                <m.div variants={itemVariants} className="mt-auto border-t border-white/10 pt-5">
                  {status === 'loading' ? (
                    <span aria-hidden="true" className="block h-12 animate-pulse rounded-full bg-white/10" />
                  ) : user ? (
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 px-4">
                        <Avatar
                          name={user.name}
                          email={user.email}
                          image={user.image}
                          className="size-11 shrink-0"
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
                              className="flex min-h-12 items-center rounded-2xl px-4 text-base font-semibold text-sand/80 transition-colors hover:bg-white/5 hover:text-sand active:bg-white/10"
                            >
                              {link.label}
                            </Link>
                          ))}
                      </div>
                      <form action={signOutAction}>
                        <Button type="submit" variant="outlineLight" size="md" fullWidth>
                          Sign out
                        </Button>
                      </form>
                    </div>
                  ) : (
                    <Button href="/signin" variant="primary" size="lg" fullWidth onClick={closeMenu}>
                      Sign in
                    </Button>
                  )}
                </m.div>
              </m.nav>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  )
}
