import type { Metadata } from 'next'
import Link from 'next/link'
import Container from '@/components/layout/Container'
import PageHeader from '@/components/layout/PageHeader'
import TripEditor from '@/components/admin/trip-editor/TripEditor'
import { listTermsTemplates } from '@/lib/admin/terms-actions'
import { requireAdmin } from '@/lib/auth/require-admin'

export const metadata: Metadata = {
  title: 'New trip',
  robots: { index: false },
}

export default async function NewTripPage() {
  await requireAdmin()
  const templates = await listTermsTemplates()

  return (
    <>
      <PageHeader label="Admin" title="New trip" />
      <div className="bg-sand py-10 md:py-16">
        <Container className="space-y-6">
          <Link
            href="/admin/trips"
            className="inline-block text-sm font-semibold text-sunset-dark underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset"
          >
            Back to trips
          </Link>
          <TripEditor templates={templates} />
        </Container>
      </div>
    </>
  )
}
