'use client'

import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'
import Alert from '@/components/ui/Alert'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Select from '@/components/ui/Select'
import { updateUserAction } from '@/lib/admin/user-actions'
import type { AdminUser } from '@/lib/admin/users'
import { UserRole } from '@/types/roles'

interface UserEditFormProps {
  user: AdminUser
  isSelf: boolean
  onDone: () => void
}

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
      <Select
        label="Role"
        id={`user-role-${user.id}`}
        value={role}
        onChange={(event) => setRole(event.target.value === UserRole.Admin ? UserRole.Admin : UserRole.User)}
        disabled={isSelf}
        error={fieldErrors.role?.[0]}
        hint={isSelf ? 'You cannot change your own role.' : undefined}
      >
        <option value={UserRole.User}>User</option>
        <option value={UserRole.Admin}>Admin</option>
      </Select>
      <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
        <Button type="button" variant="ghost" size="sm" className="max-sm:w-full" disabled={pending} onClick={onDone}>
          Cancel
        </Button>
        <Button type="submit" size="sm" className="max-sm:w-full" loading={pending}>
          {pending ? 'Saving…' : 'Save changes'}
        </Button>
      </div>
    </form>
  )
}
