import type { Metadata } from 'next'
import { Plus } from 'lucide-react'
import AdminEmpty from '@/components/admin/AdminEmpty'
import AdminPageHeader from '@/components/admin/AdminPageHeader'
import TripsTable from '@/components/admin/TripsTable'
import Button from '@/components/ui/Button'
import { requireAdmin } from '@/lib/auth/require-admin'
import { getAllTripsForAdmin } from '@/lib/trips'

export const metadata: Metadata = {
  title: 'Trips',
  robots: { index: false },
}

export default async function AdminTripsPage() {
  await requireAdmin()
  const trips = await getAllTripsForAdmin()

  return (
    <>
      <AdminPageHeader
        title="Trips"
        description="Every trip, including drafts that are hidden from the site."
        actions={
          <Button href="/admin/trips/new" size="sm" leadingIcon={<Plus size={16} aria-hidden="true" />}>
            New trip
          </Button>
        }
      />

      {trips.length === 0 ? (
        <AdminEmpty>No trips yet. Create the first one to see it here.</AdminEmpty>
      ) : (
        <TripsTable trips={trips} />
      )}
    </>
  )
}
