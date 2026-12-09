import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import TripDetail from '@/components/trips/TripDetail'
import { getTripBySlug } from '@/lib/trips'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const trip = await getTripBySlug(slug)
  if (!trip) return {}
  return {
    title: trip.title,
    description: trip.summary || undefined,
  }
}

export default async function TripDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const trip = await getTripBySlug(slug)
  if (!trip) notFound()

  return <TripDetail trip={trip} />
}
