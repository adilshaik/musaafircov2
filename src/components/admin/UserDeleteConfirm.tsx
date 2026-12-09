'use client'

import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'
import Alert from '@/components/ui/Alert'
import Button from '@/components/ui/Button'
import { deleteUserAction } from '@/lib/admin/user-actions'
import type { AdminUser } from '@/lib/admin/users'

interface UserDeleteConfirmProps {
  user: AdminUser
  onDone: () => void
}

export default function UserDeleteConfirm({ user, onDone }: UserDeleteConfirmProps) {
  const router = useRouter()
  const [error, setError] = useState<string>()
  const [pending, startTransition] = useTransition()

  const confirm = () => {
    setError(undefined)
    startTransition(async () => {
      const result = await deleteUserAction(user.id)
      if (result.ok) {
        onDone()
        router.refresh()
        return
      }
      setError(result.error ?? 'Something went wrong. Please try again.')
    })
  }

  return (
    <div className="space-y-4">
      {error && <Alert>{error}</Alert>}
      <p className="text-sm text-stone">
        <span className="font-semibold text-forest">{user.email}</span> will lose access. Their saved travellers and
        any bookings that are not paid are removed. This cannot be undone.
      </p>
      <div className="flex flex-wrap justify-end gap-3 pt-2">
        <Button type="button" variant="ghost" size="sm" disabled={pending} onClick={onDone}>
          Cancel
        </Button>
        <Button type="button" size="sm" disabled={pending} aria-busy={pending} onClick={confirm}>
          {pending ? 'Deleting…' : 'Delete user'}
        </Button>
      </div>
    </div>
  )
}
