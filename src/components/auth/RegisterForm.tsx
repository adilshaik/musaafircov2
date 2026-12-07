'use client'

import { useActionState, useState } from 'react'
import Input from '@/components/ui/Input'
import Alert from '@/components/ui/Alert'
import SubmitButton from '@/components/ui/SubmitButton'
import { registerAction, type AuthFormState } from '@/lib/auth/actions'

interface RegisterFormProps {
  callbackUrl: string
}

const initialState: AuthFormState = {}

export default function RegisterForm({ callbackUrl }: RegisterFormProps) {
  const [state, formAction] = useActionState(registerAction, initialState)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  return (
    <form action={formAction} className="space-y-4" noValidate>
      <input type="hidden" name="callbackUrl" value={callbackUrl} />
      {state.error && <Alert>{state.error}</Alert>}
      <Input
        label="Full name"
        name="name"
        autoComplete="name"
        placeholder="Priya Sharma"
        value={name}
        onChange={(event) => setName(event.target.value)}
        error={state.fieldErrors?.name?.[0]}
        required
      />
      <Input
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="priya@email.com"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        error={state.fieldErrors?.email?.[0]}
        required
      />
      <Input
        label="Password"
        name="password"
        type="password"
        autoComplete="new-password"
        error={state.fieldErrors?.password?.[0]}
        required
      />
      <Input
        label="Confirm password"
        name="confirmPassword"
        type="password"
        autoComplete="new-password"
        error={state.fieldErrors?.confirmPassword?.[0]}
        required
      />
      <SubmitButton pendingLabel="Creating account...">Create account</SubmitButton>
    </form>
  )
}
