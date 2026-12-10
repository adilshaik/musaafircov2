'use client'

import { useActionState, useState } from 'react'
import Input from '@/components/ui/Input'
import Alert from '@/components/ui/Alert'
import AuthSubmitButton from '@/components/auth/AuthSubmitButton'
import PasswordField from '@/components/auth/PasswordField'
import { registerAction, type AuthFormState } from '@/lib/auth/actions'

interface RegisterFormProps {
  callbackUrl: string
}

const initialState: AuthFormState = {}
const EMAIL_PATTERN = /^\S+@\S+\.\S+$/
const MIN_PASSWORD_LENGTH = 8

export default function RegisterForm({ callbackUrl }: RegisterFormProps) {
  const [state, formAction] = useActionState(registerAction, initialState)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [emailTouched, setEmailTouched] = useState(false)
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')

  const emailInvalid = emailTouched && email !== '' && !EMAIL_PATTERN.test(email)
  const confirmMatches = confirm !== '' && confirm === password
  const confirmMismatch = confirm !== '' && password.length >= MIN_PASSWORD_LENGTH && confirm !== password

  return (
    <form action={formAction} className="space-y-5" noValidate>
      <input type="hidden" name="callbackUrl" value={callbackUrl} />
      {state.error && <Alert className="animate-fade-in-up">{state.error}</Alert>}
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
        inputMode="email"
        autoComplete="email"
        autoCapitalize="none"
        spellCheck={false}
        placeholder="priya@email.com"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        onBlur={() => setEmailTouched(true)}
        error={state.fieldErrors?.email?.[0] ?? (emailInvalid ? 'Enter a valid email address.' : undefined)}
        required
      />
      <PasswordField
        label="Password"
        name="password"
        autoComplete="new-password"
        hint={`At least ${MIN_PASSWORD_LENGTH} characters.`}
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        error={state.fieldErrors?.password?.[0]}
        required
      />
      <PasswordField
        label="Confirm password"
        name="confirmPassword"
        autoComplete="new-password"
        value={confirm}
        onChange={(event) => setConfirm(event.target.value)}
        valid={confirmMatches}
        error={state.fieldErrors?.confirmPassword?.[0] ?? (confirmMismatch ? 'Passwords do not match.' : undefined)}
        required
      />
      <AuthSubmitButton pendingLabel="Creating account…">Create account</AuthSubmitButton>
    </form>
  )
}
