import Container from '@/components/layout/Container'
import Skeleton from '@/components/ui/Skeleton'
import LoadingShell from '@/components/shared/skeletons/LoadingShell'
import SectionHeadingSkeleton from '@/components/shared/skeletons/SectionHeadingSkeleton'
import StatBandSkeleton from '@/components/shared/skeletons/StatBandSkeleton'
import HomeHeroSkeleton from '@/components/home/skeletons/HomeHeroSkeleton'
import FeaturedTripsSkeleton from '@/components/home/skeletons/FeaturedTripsSkeleton'
import FeatureCardsSkeleton from '@/components/home/skeletons/FeatureCardsSkeleton'

// Home-page loading state; also the fallback for routes without their own loading.tsx
export default function Loading() {
  return (
    <LoadingShell>
      <HomeHeroSkeleton />
      <StatBandSkeleton />
      <FeaturedTripsSkeleton />
      <section className="bg-sand-dark py-section">
        <Container>
          <SectionHeadingSkeleton titleLines={['w-full', 'w-3/5']} />
          <FeatureCardsSkeleton />
        </Container>
      </section>
      <section className="bg-sand py-section">
        <Container>
          <SectionHeadingSkeleton titleLines={['w-3/4']} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="aspect-4/5 w-full rounded-3xl" />
            ))}
          </div>
        </Container>
      </section>
    </LoadingShell>
  )
}
