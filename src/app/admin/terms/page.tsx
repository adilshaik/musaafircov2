import type { Metadata } from 'next'
import Link from 'next/link'
import Container from '@/components/layout/Container'
import PageHeader from '@/components/layout/PageHeader'
import TermsTemplatesTable from '@/components/admin/terms/TermsTemplatesTable'
import Button from '@/components/ui/Button'
import { listTermsTemplates } from '@/lib/admin/terms-actions'
import { requireAdmin } from '@/lib/auth/require-admin'

export const metadata: Metadata = {
  title: 'Terms templates',
  robots: { index: false },
}

export default async function AdminTermsPage() {
  await requireAdmin()
  const templates = await listTermsTemplates()

  return (
    <>
      <PageHeader
        label="Admin"
        title="Terms templates"
        description="Reusable booking terms. A trip copies the clauses when you pick a template."
      />
      <div className="bg-sand py-10 md:py-16">
        <Container className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/admin/dashboard"
              className="text-sm font-semibold text-sunset-dark underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset"
            >
              Back to overview
            </Link>
            <Button href="/admin/terms/new" size="sm">
              New template
            </Button>
          </div>

          {templates.length === 0 ? (
            <div className="rounded-3xl bg-white p-8 text-center text-stone">
              No terms templates yet. Create one to reuse the same booking terms across trips.
            </div>
          ) : (
            <TermsTemplatesTable templates={templates} />
          )}
        </Container>
      </div>
    </>
  )
}
