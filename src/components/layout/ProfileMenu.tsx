'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { LogOut } from 'lucide-react'
import Avatar from '@/components/ui/Avatar'
import { signOutAction } from '@/lib/auth/actions'

interface ProfileMenuUser {
  name?: string | null
  email?: string | null
  image?: string | null
}

interface ProfileMenuProps {
  user: ProfileMenuUser
}

export default function ProfileMenu({ user }: ProfileMenuProps) {
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelId = useId()

  useEffect(() => {
    if (!open) return

    const onPointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      triggerRef.current?.focus()
    }

    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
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
        className="rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset focus-visible:ring-offset-2 focus-visible:ring-offset-forest"
      >
        <Avatar
          name={user.name}
          email={user.email}
          image={user.image}
          className="size-9"
        />
      </button>

      {open && (
        <div
          id={panelId}
          className="absolute right-0 top-full mt-3 w-64 rounded-2xl bg-white p-2 shadow-[0_20px_60px_rgba(26,36,33,0.2)]"
        >
          <div className="px-3 py-2">
            {user.name && (
              <p className="truncate text-sm font-semibold text-forest">{user.name}</p>
            )}
            {user.email && (
              <p className="truncate text-xs text-stone">{user.email}</p>
            )}
          </div>
          <form action={signOutAction} className="border-t border-stone/10 pt-2">
            <button
              type="submit"
              className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-forest transition-colors hover:bg-sand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset cursor-pointer"
            >
              <LogOut size={16} aria-hidden="true" />
              Sign out
            </button>
          </form>
        </div>
      )}
    </div>
  )
}
