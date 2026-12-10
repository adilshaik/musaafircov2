import type { Metadata } from 'next'
import AdminPageHeader from '@/components/admin/AdminPageHeader'
import FounderEditor from '@/components/admin/founder/FounderEditor'
import { requireAdmin } from '@/lib/auth/require-admin'
import { getFounderProfile } from '@/lib/founder'

export const metadata: Metadata = {
  title: 'About / Founder',
  robots: { index: false },
}

export default async function AdminAboutPage() {
  await requireAdmin()
  const profile = await getFounderProfile()

  return (
    <>
      <AdminPageHeader
        title="About / Founder"
        description="Mr. Singh's profile as shown on the About page."
      />
      <FounderEditor profile={profile} />
    </>
  )
}
