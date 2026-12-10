'use client'

import { useActionState, useState } from 'react'
import Input from '@/components/ui/Input'
import Alert from '@/components/ui/Alert'
import AuthSubmitButton from '@/components/auth/AuthSubmitButton'
import PasswordField from '@/components/auth/PasswordField'
import { credentialsSignInAction, type AuthFormState } from '@/lib/auth/actions'

interface SignInFormProps {
  callbackUrl: string
}

const initialState: AuthFormState = {}

export default function SignInForm({ callbackUrl }: SignInFormProps) {
  const [state, formAction] = useActionState(credentialsSignInAction, initialState)
  const [email, setEmail] = useState('')

  return (
    <form action={formAction} className="space-y-5" noValidate>
      <input type="hidden" name="callbackUrl" value={callbackUrl} />
      {state.error && <Alert className="animate-fade-in-up">{state.error}</Alert>}
      <Input
        label="Email"
        name="email"
        type="email"
        inputMode="email"
        autoComplete="email"
        autoCapitalize="none"
        spellCheck={false}
        placeholder="priya@email.com"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        required
      />
      <PasswordField
        label="Password"
        name="password"
        autoComplete="current-password"
        required
      />
      <AuthSubmitButton pendingLabel="Signing in…">Sign in</AuthSubmitButton>
    </form>
  )
}
