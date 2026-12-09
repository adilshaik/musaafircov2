import type { Metadata } from 'next'
import Link from 'next/link'
import Container from '@/components/layout/Container'
import PageHeader from '@/components/layout/PageHeader'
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
      <PageHeader label="Admin" title="Trips" description="Every trip, including drafts that are hidden from the site." />
      <div className="bg-sand py-10 md:py-16">
        <Container className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/admin/dashboard"
              className="text-sm font-semibold text-sunset-dark underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunset"
            >
              Back to overview
            </Link>
            <Button href="/admin/trips/new" size="sm">
              New trip
            </Button>
          </div>

          {trips.length === 0 ? (
            <div className="rounded-3xl bg-white p-8 text-center text-stone">
              No trips yet. Create the first one to see it here.
            </div>
          ) : (
            <TripsTable trips={trips} />
          )}
        </Container>
      </div>
    </>
  )
}
