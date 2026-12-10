import type { Metadata } from 'next'
import AdminPageHeader from '@/components/admin/AdminPageHeader'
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
      <AdminPageHeader title="New trip" backHref="/admin/trips" backLabel="Back to trips" />
      <TripEditor templates={templates} />
    </>
  )
}
