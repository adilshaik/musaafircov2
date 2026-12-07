'use client'

import { useActionState, useState } from 'react'
import Input from '@/components/ui/Input'
import Alert from '@/components/ui/Alert'
import SubmitButton from '@/components/ui/SubmitButton'
import { credentialsSignInAction, type AuthFormState } from '@/lib/auth/actions'

interface SignInFormProps {
  callbackUrl: string
}

const initialState: AuthFormState = {}

export default function SignInForm({ callbackUrl }: SignInFormProps) {
  const [state, formAction] = useActionState(credentialsSignInAction, initialState)
  const [email, setEmail] = useState('')

  return (
    <form action={formAction} className="space-y-4" noValidate>
      <input type="hidden" name="callbackUrl" value={callbackUrl} />
      {state.error && <Alert>{state.error}</Alert>}
      <Input
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="priya@email.com"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        required
      />
      <Input
        label="Password"
        name="password"
        type="password"
        autoComplete="current-password"
        required
      />
      <SubmitButton pendingLabel="Signing in...">Sign in</SubmitButton>
    </form>
  )
}
