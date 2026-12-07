'use client'

import { useState } from 'react'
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

export default function AuthForm({ callbackUrl }: AuthFormProps) {
  const [mode, setMode] = useState<Mode>('signin')

  return (
    <div>
      <div
        role="tablist"
        aria-label="Authentication mode"
        className="mb-6 grid grid-cols-2 rounded-full bg-sand-dark p-1"
      >
        {tabs.map((tab) => (
          <button
            key={tab.mode}
            type="button"
            role="tab"
            id={`auth-tab-${tab.mode}`}
            aria-selected={mode === tab.mode}
            aria-controls="auth-panel"
            onClick={() => setMode(tab.mode)}
            className={cn(
              'rounded-full px-4 py-2 text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset',
              mode === tab.mode ? 'bg-white text-forest shadow-sm' : 'text-stone hover:text-forest'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div id="auth-panel" role="tabpanel" aria-labelledby={`auth-tab-${mode}`}>
        {mode === 'signin' ? (
          <SignInForm callbackUrl={callbackUrl} />
        ) : (
          <RegisterForm callbackUrl={callbackUrl} />
        )}
      </div>
    </div>
  )
}
