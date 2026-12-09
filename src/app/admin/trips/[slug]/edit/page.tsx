import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Container from '@/components/layout/Container'
import PageHeader from '@/components/layout/PageHeader'
import TripEditor from '@/components/admin/trip-editor/TripEditor'
import { listTermsTemplates } from '@/lib/admin/terms-actions'
import { requireAdmin } from '@/lib/auth/require-admin'
import { getTripForAdmin } from '@/lib/trips'

interface EditTripPageProps {
  params: Promise<{ slug: string }>
}

export const metadata: Metadata = {
  title: 'Edit trip',
  robots: { index: false },
}

export default async function EditTripPage({ params }: EditTripPageProps) {
  await requireAdmin()
  const { slug } = await params
  const [trip, templates] = await Promise.all([getTripForAdmin(slug), listTermsTemplates()])
  if (!trip) notFound()

  return (
    <>
      <PageHeader label="Admin" title={trip.title} />
      <div className="bg-sand py-10 md:py-16">
        <Container className="space-y-6">
          <Link
            href="/admin/trips"
            className="inline-block text-sm font-semibold text-sunset-dark underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset"
          >
            Back to trips
          </Link>
          <TripEditor key={trip.slug} trip={trip} templates={templates} />
        </Container>
      </div>
    </>
  )
}
