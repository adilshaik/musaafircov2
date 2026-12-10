import type { Metadata } from 'next'
import AdminPageHeader from '@/components/admin/AdminPageHeader'
import TermsTemplateEditor from '@/components/admin/terms/TermsTemplateEditor'
import { requireAdmin } from '@/lib/auth/require-admin'

export const metadata: Metadata = {
  title: 'New terms template',
  robots: { index: false },
}

export default async function NewTermsTemplatePage() {
  await requireAdmin()

  return (
    <>
      <AdminPageHeader title="New terms template" backHref="/admin/terms" backLabel="Back to templates" />
      <div className="mx-auto w-full max-w-3xl">
        <TermsTemplateEditor />
      </div>
    </>
  )
}
