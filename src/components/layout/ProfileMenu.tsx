'use client'

import { useEffect, useId, useRef, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, m } from 'framer-motion'
import { LogOut } from 'lucide-react'
import Avatar from '@/components/ui/Avatar'
import { getAccountLinks } from '@/components/layout/accountLinks'
import { signOutAction } from '@/lib/auth/actions'
import type { UserRole } from '@/types/roles'

interface ProfileMenuUser {
  name?: string | null
  email?: string | null
  image?: string | null
  role?: UserRole
}

interface ProfileMenuProps {
  user: ProfileMenuUser
}

const itemClasses =
  'flex min-h-11 w-full items-center gap-2 rounded-xl px-3 text-sm font-semibold text-forest transition-colors hover:bg-sand-dark active:bg-sand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset'

export default function ProfileMenu({ user }: ProfileMenuProps) {
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelId = useId()

  useEffect(() => {
    if (!open) return

    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      triggerRef.current?.focus()
    }

    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label="Account menu"
        onClick={() => setOpen((v) => !v)}
        className="flex size-11 items-center justify-center rounded-full transition-transform duration-200 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset focus-visible:ring-offset-2 focus-visible:ring-offset-forest"
      >
        <Avatar
          name={user.name}
          email={user.email}
          image={user.image}
          className="size-9"
        />
      </button>

      <AnimatePresence>
        {open && (
          <m.div
            id={panelId}
            initial={{ opacity: 0, scale: 0.94, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -4 }}
            transition={{ type: 'spring', stiffness: 460, damping: 32 }}
            className="absolute right-0 top-full mt-3 w-64 origin-top-right rounded-3xl bg-white p-2 shadow-lift"
          >
            <div className="px-3 py-2">
              {user.name && (
                <p className="truncate text-sm font-semibold text-forest">{user.name}</p>
              )}
              {user.email && (
                <p className="truncate text-xs text-stone">{user.email}</p>
              )}
            </div>
            <nav aria-label="Account" className="border-t border-stone/10 py-2">
              {getAccountLinks(user.role).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={itemClasses}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <form action={signOutAction} className="border-t border-stone/10 pt-2">
              <button type="submit" className={`${itemClasses} cursor-pointer`}>
                <LogOut size={16} aria-hidden="true" />
                Sign out
              </button>
            </form>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  )
}
