'use client'

import { useState } from 'react'
import { m } from 'framer-motion'
import { cn } from '@/lib/utils'
import SignInForm from '@/components/auth/SignInForm'
import RegisterForm from '@/components/auth/RegisterForm'

type Mode = 'signin' | 'register'

interface AuthFormProps {
  callbackUrl: string
}

const tabs: { mode: Mode; label: string }[] = [
  { mode: 'signin', label: 'Sign in' },
  { mode: 'register', label: 'Create account' },
]

const PILL_SPRING = { type: 'spring', stiffness: 420, damping: 34 } as const

export default function AuthForm({ callbackUrl }: AuthFormProps) {
  const [mode, setMode] = useState<Mode>('signin')

  return (
    <div>
      <div
        role="tablist"
        aria-label="Authentication mode"
        className="mb-6 grid grid-cols-2 rounded-full bg-sand-dark p-1"
      >
        {tabs.map((tab) => {
          const active = mode === tab.mode
          return (
            <button
              key={tab.mode}
              type="button"
              role="tab"
              id={`auth-tab-${tab.mode}`}
              aria-selected={active}
              aria-controls="auth-panel"
              onClick={() => setMode(tab.mode)}
              className={cn(
                'relative min-h-11 cursor-pointer rounded-full px-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset',
                active ? 'text-forest' : 'text-stone hover:text-forest'
              )}
            >
              {active && (
                <m.span
                  layoutId="auth-tab-pill"
                  transition={PILL_SPRING}
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-white shadow-soft"
                />
              )}
              <span className="relative">{tab.label}</span>
            </button>
          )
        })}
      </div>

      <div
        key={mode}
        id="auth-panel"
        role="tabpanel"
        aria-labelledby={`auth-tab-${mode}`}
        className="animate-fade-in-up"
      >
        {mode === 'signin' ? (
          <SignInForm callbackUrl={callbackUrl} />
        ) : (
          <RegisterForm callbackUrl={callbackUrl} />
        )}
      </div>
    </div>
  )
}
