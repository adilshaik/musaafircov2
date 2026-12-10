import type { Metadata } from 'next'
import { Plus } from 'lucide-react'
import AdminEmpty from '@/components/admin/AdminEmpty'
import AdminPageHeader from '@/components/admin/AdminPageHeader'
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
      <AdminPageHeader
        title="Terms templates"
        description="Reusable booking terms. A trip copies the clauses when you pick a template."
        actions={
          <Button href="/admin/terms/new" size="sm" leadingIcon={<Plus size={16} aria-hidden="true" />}>
            New template
          </Button>
        }
      />

      {templates.length === 0 ? (
        <AdminEmpty>No terms templates yet. Create one to reuse the same booking terms across trips.</AdminEmpty>
      ) : (
        <TermsTemplatesTable templates={templates} />
      )}
    </>
  )
}
