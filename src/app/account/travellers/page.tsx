import type { Metadata } from 'next'
import Container from '@/components/layout/Container'
import PageHeader from '@/components/layout/PageHeader'
import SavedTravellersManager from '@/components/travellers/SavedTravellersManager'
import { getDefaultBookingFormConfig } from '@/data/booking-forms'
import { requireUser } from '@/lib/auth/require-user'
import { listSavedTravellers, MAX_SAVED_TRAVELLERS } from '@/lib/travellers/queries'

export const metadata: Metadata = {
  title: 'Saved travellers',
  robots: { index: false },
}

export default async function SavedTravellersPage() {
  const user = await requireUser('/account/travellers')
  const [travellers, config] = await Promise.all([
    listSavedTravellers(user.id),
    getDefaultBookingFormConfig(),
  ])

  return (
    <>
      <PageHeader
        label="Account"
        title="Saved travellers"
        description="The people you travel with, ready to pick when you book."
      />
      <div className="bg-sand py-10 md:py-16">
        <Container narrow>
          <SavedTravellersManager
            travellers={travellers}
            fields={config.travellerFields}
            limit={MAX_SAVED_TRAVELLERS}
          />
        </Container>
      </div>
    </>
  )
}
