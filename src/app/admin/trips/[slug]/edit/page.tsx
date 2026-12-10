import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import AdminPageHeader from '@/components/admin/AdminPageHeader'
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
      <AdminPageHeader title={trip.title} backHref="/admin/trips" backLabel="Back to trips" />
      <TripEditor key={trip.slug} trip={trip} templates={templates} />
    </>
  )
}
