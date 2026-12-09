import type { Metadata } from 'next'
import Link from 'next/link'
import Container from '@/components/layout/Container'
import PageHeader from '@/components/layout/PageHeader'
import UsersTable from '@/components/admin/UsersTable'
import Button from '@/components/ui/Button'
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
      <PageHeader label="Admin" title="Users" />
      <div className="bg-sand py-10 md:py-16">
        <Container className="space-y-6">
          <Link
            href="/admin/dashboard"
            className="inline-block text-sm font-semibold text-sunset-dark underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset"
          >
            Back to overview
          </Link>

          <form
            method="get"
            role="search"
            className="grid items-end gap-4 rounded-3xl bg-white p-5 sm:grid-cols-[1fr_auto]"
          >
            <div className="flex flex-col gap-1.5">
              <label htmlFor="user-search" className="text-sm font-semibold text-forest">
                Search by name or email
              </label>
              <input
                id="user-search"
                name="q"
                type="search"
                defaultValue={query}
                maxLength={100}
                className="w-full rounded-2xl border border-stone/30 bg-white px-4 py-3 text-forest placeholder:text-stone/60 focus:outline-none focus:ring-2 focus:ring-sunset"
              />
            </div>
            <div className="flex gap-2">
              <Button type="submit" size="md">
                Search
              </Button>
              {query && (
                <Button href="/admin/users" variant="ghost" size="md">
                  Reset
                </Button>
              )}
            </div>
          </form>

          <p className="text-sm text-stone">
            Showing {first}–{last} of {total} {total === 1 ? 'user' : 'users'}.
          </p>

          {users.length === 0 ? (
            <div className="rounded-3xl bg-white p-8 text-center text-stone">
              {query ? `No users match “${query}”.` : 'No users have registered yet.'}
            </div>
          ) : (
            <UsersTable users={users} currentAdminId={admin.id} />
          )}

          {totalPages > 1 && (
            <nav aria-label="Pagination" className="flex items-center justify-between gap-3">
              {page > 1 ? (
                <Button href={pageHref(page - 1, query)} variant="outline" size="sm">
                  Previous
                </Button>
              ) : (
                <Button type="button" variant="outline" size="sm" disabled>
                  Previous
                </Button>
              )}
              <p className="text-sm text-stone">
                Page {page} of {totalPages}
              </p>
              {page < totalPages ? (
                <Button href={pageHref(page + 1, query)} variant="outline" size="sm">
                  Next
                </Button>
              ) : (
                <Button type="button" variant="outline" size="sm" disabled>
                  Next
                </Button>
              )}
            </nav>
          )}
        </Container>
      </div>
    </>
  )
}
