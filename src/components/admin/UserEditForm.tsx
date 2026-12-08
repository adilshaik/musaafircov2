'use client'

import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'
import Alert from '@/components/ui/Alert'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { updateUserAction } from '@/lib/admin/user-actions'
import type { AdminUser } from '@/lib/admin/users'
import { UserRole } from '@/types/roles'

interface UserEditFormProps {
  user: AdminUser
  isSelf: boolean
  onDone: () => void
}

const SELECT_CLASSES =
  'w-full rounded-2xl border border-stone/30 bg-white px-4 py-3 text-forest focus:outline-none focus:ring-2 focus:ring-sunset disabled:opacity-60'

export default function UserEditForm({ user, isSelf, onDone }: UserEditFormProps) {
  const router = useRouter()
  const [name, setName] = useState(user.name)
  const [email, setEmail] = useState(user.email)
  const [role, setRole] = useState<UserRole>(user.role)
  const [error, setError] = useState<string>()
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({})
  const [pending, startTransition] = useTransition()

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(undefined)
    setFieldErrors({})
    startTransition(async () => {
      const result = await updateUserAction(user.id, { name, email, role })
      if (result.ok) {
        onDone()
        router.refresh()
        return
      }
      setError(result.error)
      setFieldErrors(result.fieldErrors ?? {})
    })
  }

  return (
    <form onSubmit={submit} className="space-y-4" noValidate>
      {error && <Alert>{error}</Alert>}
      <Input
        label="Name"
        id={`user-name-${user.id}`}
        value={name}
        onChange={(event) => setName(event.target.value)}
        error={fieldErrors.name?.[0]}
        maxLength={80}
        required
      />
      <Input
        label="Email"
        id={`user-email-${user.id}`}
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        error={fieldErrors.email?.[0]}
        maxLength={254}
        required
      />
      <div className="flex flex-col gap-1.5">
        <label htmlFor={`user-role-${user.id}`} className="text-sm font-semibold text-forest">
          Role
        </label>
        <select
          id={`user-role-${user.id}`}
          value={role}
          onChange={(event) => setRole(event.target.value === UserRole.Admin ? UserRole.Admin : UserRole.User)}
          disabled={isSelf}
          aria-invalid={fieldErrors.role ? true : undefined}
          aria-describedby={fieldErrors.role || isSelf ? `user-role-note-${user.id}` : undefined}
          className={SELECT_CLASSES}
        >
          <option value={UserRole.User}>User</option>
          <option value={UserRole.Admin}>Admin</option>
        </select>
        {fieldErrors.role ? (
          <p id={`user-role-note-${user.id}`} role="alert" className="text-xs text-red-600">
            {fieldErrors.role[0]}
          </p>
        ) : (
          isSelf && (
            <p id={`user-role-note-${user.id}`} className="text-xs text-stone">
              You cannot change your own role.
            </p>
          )
        )}
      </div>
      <div className="flex flex-wrap justify-end gap-3 pt-2">
        <Button type="button" variant="ghost" size="sm" disabled={pending} onClick={onDone}>
          Cancel
        </Button>
        <Button type="submit" size="sm" disabled={pending} aria-busy={pending}>
          {pending ? 'Saving…' : 'Save changes'}
        </Button>
      </div>
    </form>
  )
}
