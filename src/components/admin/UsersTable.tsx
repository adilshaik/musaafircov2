'use client'

import { useState } from 'react'
import UserDeleteConfirm from '@/components/admin/UserDeleteConfirm'
import UserEditForm from '@/components/admin/UserEditForm'
import Avatar from '@/components/ui/Avatar'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Modal from '@/components/ui/Modal'
import {
  ACTION_CELL_CLASSES,
  BODY_CLASSES,
  CELL_CLASSES,
  HEAD_CELL_CLASSES,
  HEAD_CLASSES,
  HEAD_ROW_CLASSES,
  ROW_CLASSES,
  ROW_HEADER_CLASSES,
  TABLE_CLASSES,
} from '@/components/admin/tableKit'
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

export default function UsersTable({ users, currentAdminId }: UsersTableProps) {
  const [dialog, setDialog] = useState<Dialog | null>(null)

  const close = () => setDialog((current) => (current ? { ...current, open: false } : null))

  return (
    <>
      <table role="table" className={TABLE_CLASSES}>
        <caption className="sr-only">Registered users</caption>
        <thead role="rowgroup" className={HEAD_CLASSES}>
          <tr role="row" className={HEAD_ROW_CLASSES}>
            {['User', 'Sign-in', 'Role', 'Bookings', 'Joined', 'Actions'].map((header) => (
              <th key={header} role="columnheader" scope="col" className={HEAD_CELL_CLASSES}>
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className={BODY_CLASSES}>
          {users.map((user) => {
            const isSelf = user.id === currentAdminId
            return (
              <tr key={user.id} role="row" className={ROW_CLASSES}>
                <th role="rowheader" scope="row" className={ROW_HEADER_CLASSES}>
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
                <td role="cell" data-label="Sign-in" className={CELL_CLASSES}>
                  <span className="flex flex-wrap gap-1.5">
                    {user.authMethods.hasGoogle && <Badge variant="stone">Google</Badge>}
                    {user.authMethods.hasPassword && <Badge variant="stone">Password</Badge>}
                  </span>
                </td>
                <td role="cell" data-label="Role" className={CELL_CLASSES}>
                  <Badge variant={user.role === UserRole.Admin ? 'sunset' : 'default'}>{user.role}</Badge>
                </td>
                <td role="cell" data-label="Bookings" className={CELL_CLASSES}>
                  {user.bookingsCount}
                </td>
                <td role="cell" data-label="Joined" className={CELL_CLASSES}>
                  {formatDateTime(user.createdAt)}
                </td>
                <td role="cell" className={ACTION_CELL_CLASSES}>
                  <div className="grid grid-cols-2 gap-2 md:flex md:justify-end">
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
