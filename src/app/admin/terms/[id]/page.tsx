import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Container from '@/components/layout/Container'
import PageHeader from '@/components/layout/PageHeader'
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
      <PageHeader label="Admin" title={template.name} />
      <div className="bg-sand py-10 md:py-16">
        <Container narrow className="space-y-6">
          <Link
            href="/admin/terms"
            className="inline-block text-sm font-semibold text-sunset-dark underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset"
          >
            Back to templates
          </Link>
          <TermsTemplateEditor key={template.id} template={template} />
        </Container>
      </div>
    </>
  )
}
