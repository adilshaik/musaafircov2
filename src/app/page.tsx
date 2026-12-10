import { getFeaturedTrips } from '@/lib/trips'
import { getSiteStats } from '@/lib/stats'
import { getRandomTestimonials, getStorySummary } from '@/lib/reviews/queries'
import Hero from '@/components/home/Hero'
import FeaturedTrips from '@/components/home/FeaturedTrips'
import WhyMusaafir from '@/components/home/WhyMusaafir'
import PopularDestinations from '@/components/home/PopularDestinations'
import CommunityBand from '@/components/home/CommunityBand'
import SafetyGuides from '@/components/home/SafetyGuides'
import Testimonials from '@/components/home/Testimonials'
import NewsletterCTA from '@/components/home/NewsletterCTA'
import DestinationMarquee from '@/components/home/DestinationMarquee'
import StatBand from '@/components/shared/StatBand'
import CTABand from '@/components/shared/CTABand'

export const dynamic = 'force-dynamic'

async function loadFeatured() {
  try {
    return await getFeaturedTrips()
  } catch {
    return []
  }
}

async function loadStats() {
  try {
    return await getSiteStats()
  } catch {
    return []
  }
}

async function loadTestimonials() {
  try {
    return await getRandomTestimonials(10)
  } catch {
    return []
  }
}

async function loadSummary() {
  try {
    return await getStorySummary()
  } catch {
    return { average: null, count: 0 }
  }
}

export default async function HomePage() {
  const [featured, testimonials, summary, stats] = await Promise.all([
    loadFeatured(),
    loadTestimonials(),
    loadSummary(),
    loadStats(),
  ])

  return (
    <>
      <Hero />
      <StatBand stats={stats} />
      <FeaturedTrips trips={featured} />
      <WhyMusaafir />
      <DestinationMarquee />
      <PopularDestinations />
      <CommunityBand />
      <SafetyGuides />
      <Testimonials testimonials={testimonials} summary={summary} />
      <NewsletterCTA />
      <CTABand
        heading="Your next story starts at the trailhead."
        body="Pick a batch, meet your people, and let us handle the logistics and safety."
        primaryLabel="Browse trips"
        primaryHref="/trips"
        secondaryLabel="Talk to us"
        secondaryHref="/contact"
      />
    </>
  )
}
