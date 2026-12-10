import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import AdminPageHeader from '@/components/admin/AdminPageHeader'
import TermsTemplateEditor from '@/components/admin/terms/TermsTemplateEditor'
import { getTermsTemplate } from '@/lib/admin/terms-actions'
import { requireAdmin } from '@/lib/auth/require-admin'

interface EditTermsTemplatePageProps {
  params: Promise<{ id: string }>
}

export const metadata: Metadata = {
  title: 'Edit terms template',
  robots: { index: false },
}

export default async function EditTermsTemplatePage({ params }: EditTermsTemplatePageProps) {
  await requireAdmin()
  const { id } = await params
  const template = await getTermsTemplate(id)
  if (!template) notFound()

  return (
    <>
      <AdminPageHeader title={template.name} backHref="/admin/terms" backLabel="Back to templates" />
      <div className="mx-auto w-full max-w-3xl">
        <TermsTemplateEditor key={template.id} template={template} />
      </div>
    </>
  )
}
