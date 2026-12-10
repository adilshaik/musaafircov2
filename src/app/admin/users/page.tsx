import type { Metadata } from 'next'
import { Search } from 'lucide-react'
import AdminEmpty from '@/components/admin/AdminEmpty'
import AdminPageHeader from '@/components/admin/AdminPageHeader'
import Pagination from '@/components/admin/Pagination'
import SectionCard from '@/components/admin/SectionCard'
import UsersTable from '@/components/admin/UsersTable'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { listUsersForAdmin } from '@/lib/admin/users'
import { requireAdmin } from '@/lib/auth/require-admin'

interface AdminUsersPageProps {
  searchParams: Promise<{ page?: string | string[]; q?: string | string[] }>
}

export const metadata: Metadata = {
  title: 'Users',
  robots: { index: false },
}

function firstValue(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value
}

function pageHref(page: number, query: string): string {
  const params = new URLSearchParams()
  if (query) params.set('q', query)
  if (page > 1) params.set('page', String(page))
  const search = params.toString()
  return search ? `/admin/users?${search}` : '/admin/users'
}

export default async function AdminUsersPage({ searchParams }: AdminUsersPageProps) {
  const admin = await requireAdmin()
  const params = await searchParams
  const query = (firstValue(params.q) ?? '').trim().slice(0, 100)
  const requestedPage = Number(firstValue(params.page))

  const { users, total, page, pageSize, totalPages } = await listUsersForAdmin({
    page: requestedPage,
    query,
  })
  const first = total === 0 ? 0 : (page - 1) * pageSize + 1
  const last = (page - 1) * pageSize + users.length

  return (
    <>
      <AdminPageHeader title="Users" description="Search registered users, change roles, or remove accounts." />

      <SectionCard>
        <form method="get" role="search" className="grid items-end gap-3 sm:grid-cols-[1fr_auto]">
          <Input
            label="Search by name or email"
            id="user-search"
            name="q"
            type="search"
            defaultValue={query}
            maxLength={100}
          />
          <div className="grid grid-cols-2 gap-2 sm:flex">
            <Button type="submit" leadingIcon={<Search size={18} aria-hidden="true" />}>
              Search
            </Button>
            {query && (
              <Button href="/admin/users" variant="ghost">
                Reset
              </Button>
            )}
          </div>
        </form>
      </SectionCard>

      <p className="text-sm text-stone" role="status">
        Showing {first}–{last} of {total} {total === 1 ? 'user' : 'users'}.
      </p>

      {users.length === 0 ? (
        <AdminEmpty>{query ? `No users match “${query}”.` : 'No users have registered yet.'}</AdminEmpty>
      ) : (
        <UsersTable users={users} currentAdminId={admin.id} />
      )}

      {totalPages > 1 && <Pagination page={page} totalPages={totalPages} hrefFor={(target) => pageHref(target, query)} />}
    </>
  )
}
