'use client'

import { useState } from 'react'
import UserDeleteConfirm from '@/components/admin/UserDeleteConfirm'
import UserEditForm from '@/components/admin/UserEditForm'
import Avatar from '@/components/ui/Avatar'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Modal from '@/components/ui/Modal'
import type { AdminUser } from '@/lib/admin/users'
import { formatDateTime } from '@/lib/format'
import { UserRole } from '@/types/roles'

interface UsersTableProps {
  users: AdminUser[]
  currentAdminId: string
}

interface Dialog {
  kind: 'edit' | 'delete'
  user: AdminUser
  open: boolean
}

const CELL =
  'px-4 py-3 max-md:flex max-md:items-center max-md:justify-between max-md:gap-4 max-md:px-0 max-md:py-1.5 max-md:before:text-xs max-md:before:text-stone max-md:before:content-[attr(data-label)]'

export default function UsersTable({ users, currentAdminId }: UsersTableProps) {
  const [dialog, setDialog] = useState<Dialog | null>(null)

  const close = () => setDialog((current) => (current ? { ...current, open: false } : null))

  return (
    <>
      <table className="w-full rounded-3xl bg-white text-left text-sm shadow-[0_8px_30px_rgba(26,36,33,0.08)] max-md:block max-md:bg-transparent max-md:shadow-none">
        <caption className="sr-only">Registered users</caption>
        <thead className="max-md:sr-only">
          <tr className="border-b border-stone/15 text-xs uppercase tracking-wider text-stone">
            {['User', 'Sign-in', 'Role', 'Bookings', 'Joined', 'Actions'].map((header) => (
              <th key={header} scope="col" className="px-4 py-3 font-semibold">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="max-md:block max-md:space-y-3">
          {users.map((user) => {
            const isSelf = user.id === currentAdminId
            return (
              <tr
                key={user.id}
                className="border-b border-stone/10 last:border-0 max-md:block max-md:rounded-3xl max-md:border-0 max-md:bg-white max-md:p-5 max-md:shadow-[0_8px_30px_rgba(26,36,33,0.08)]"
              >
                <th scope="row" className="px-4 py-3 text-left font-normal max-md:block max-md:px-0 max-md:py-1.5">
                  <div className="flex items-center gap-3">
                    <Avatar name={user.name} email={user.email} image={user.image} size={40} className="size-10 shrink-0" />
                    <div className="min-w-0">
                      <p className="flex flex-wrap items-center gap-2 font-semibold text-forest">
                        {user.name}
                        {isSelf && <Badge variant="outline">You</Badge>}
                      </p>
                      <p className="break-all text-stone">{user.email}</p>
                    </div>
                  </div>
                </th>
                <td data-label="Sign-in" className={CELL}>
                  <span className="flex flex-wrap gap-1.5">
                    {user.authMethods.hasGoogle && <Badge variant="stone">Google</Badge>}
                    {user.authMethods.hasPassword && <Badge variant="stone">Password</Badge>}
                  </span>
                </td>
                <td data-label="Role" className={CELL}>
                  <Badge variant={user.role === UserRole.Admin ? 'sunset' : 'default'}>{user.role}</Badge>
                </td>
                <td data-label="Bookings" className={CELL}>
                  {user.bookingsCount}
                </td>
                <td data-label="Joined" className={CELL}>
                  {formatDateTime(user.createdAt)}
                </td>
                <td className="px-4 py-3 max-md:flex max-md:justify-end max-md:px-0 max-md:pb-0 max-md:pt-3">
                  <div className="flex gap-2">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      aria-label={`Edit ${user.name}`}
                      onClick={() => setDialog({ kind: 'edit', user, open: true })}
                    >
                      Edit
                    </Button>
                    {!isSelf && (
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        aria-label={`Delete ${user.name}`}
                        onClick={() => setDialog({ kind: 'delete', user, open: true })}
                      >
                        Delete
                      </Button>
                    )}
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>

      <Modal
        open={dialog?.kind === 'edit' && dialog.open}
        onClose={close}
        title={dialog ? `Edit ${dialog.user.name}` : 'Edit user'}
        size="sm"
      >
        {dialog && (
          <UserEditForm user={dialog.user} isSelf={dialog.user.id === currentAdminId} onDone={close} />
        )}
      </Modal>
      <Modal
        open={dialog?.kind === 'delete' && dialog.open}
        onClose={close}
        title={dialog ? `Delete ${dialog.user.name}?` : 'Delete user?'}
        size="sm"
      >
        {dialog && <UserDeleteConfirm user={dialog.user} onDone={close} />}
      </Modal>
    </>
  )
}
