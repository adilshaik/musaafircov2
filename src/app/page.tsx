import { getFeaturedTrips } from '@/lib/trips'
import { testimonials as fallbackTestimonials } from '@/data/testimonials'
import { getRandomTestimonials } from '@/lib/reviews/queries'
import Hero from '@/components/home/Hero'
import FeaturedTrips from '@/components/home/FeaturedTrips'
import WhyMusaafir from '@/components/home/WhyMusaafir'
import PopularDestinations from '@/components/home/PopularDestinations'
import CommunityBand from '@/components/home/CommunityBand'
import SafetyGuides from '@/components/home/SafetyGuides'
import Testimonials from '@/components/home/Testimonials'
import NewsletterCTA from '@/components/home/NewsletterCTA'
import StatBand from '@/components/shared/StatBand'

export const dynamic = 'force-dynamic'

const stats = [
  { value: '60+', label: 'Trips completed' },
  { value: '800+', label: 'Happy travellers' },
  { value: '12', label: 'Max batch size' },
  { value: '100%', label: 'Safety record' },
]

const MIN_REAL_REVIEWS = 3

async function loadTestimonials() {
  try {
    const real = await getRandomTestimonials(10)
    return real.length >= MIN_REAL_REVIEWS ? real : fallbackTestimonials
  } catch {
    return fallbackTestimonials
  }
}

export default async function HomePage() {
  const [featured, testimonials] = await Promise.all([getFeaturedTrips(), loadTestimonials()])

  return (
    <>
      <Hero />
      <StatBand stats={stats} />
      <FeaturedTrips trips={featured} />
      <WhyMusaafir />
      <PopularDestinations />
      <CommunityBand />
      <SafetyGuides />
      <Testimonials testimonials={testimonials} />
      <NewsletterCTA />
    </>
  )
}
