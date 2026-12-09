import type { Metadata } from 'next'
import Link from 'next/link'
import Container from '@/components/layout/Container'
import PageHeader from '@/components/layout/PageHeader'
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
      <PageHeader label="Admin" title="New terms template" />
      <div className="bg-sand py-10 md:py-16">
        <Container narrow className="space-y-6">
          <Link
            href="/admin/terms"
            className="inline-block text-sm font-semibold text-sunset-dark underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset"
          >
            Back to templates
          </Link>
          <TermsTemplateEditor />
        </Container>
      </div>
    </>
  )
}
