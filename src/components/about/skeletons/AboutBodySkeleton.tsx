import Container from '@/components/layout/Container'
import Skeleton from '@/components/ui/Skeleton'
import SectionHeadingSkeleton from '@/components/shared/skeletons/SectionHeadingSkeleton'
import SkeletonText from '@/components/shared/skeletons/SkeletonText'
import FeatureCardsSkeleton from '@/components/home/skeletons/FeatureCardsSkeleton'
import StatBandSkeleton from '@/components/shared/skeletons/StatBandSkeleton'

const paragraph = ['w-full', 'w-full', 'w-11/12', 'w-3/5']

// Loading twin of the About body: stats, mission two-column with photo, values, founder portrait + text
export default function AboutBodySkeleton() {
  return (
    <>
      <StatBandSkeleton />

      <section className="bg-sand py-section">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <SectionHeadingSkeleton spacing="tight" titleLines={['w-full', 'w-3/5']} />
              <div className="space-y-4 text-base leading-relaxed sm:text-lg">
                <SkeletonText lines={paragraph} />
                <SkeletonText lines={paragraph.slice(0, 3)} />
                <SkeletonText lines={paragraph} />
              </div>
            </div>
            <Skeleton className="aspect-4/5 w-full rounded-3xl" />
          </div>
        </Container>
      </section>

      <section className="bg-sand-dark py-section">
        <Container>
          <SectionHeadingSkeleton titleLines={['w-3/4']} />
          <FeatureCardsSkeleton />
        </Container>
      </section>

      <section className="bg-sand py-section">
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-5 lg:gap-16">
            <Skeleton className="mx-auto aspect-4/5 w-full max-w-md rounded-3xl lg:col-span-2 lg:max-w-none" />
            <div className="lg:col-span-3">
              <SectionHeadingSkeleton spacing="tight" titleLines={['w-2/3']} />
              <div className="space-y-4 text-base leading-relaxed sm:text-lg">
                <SkeletonText lines={paragraph} />
                <SkeletonText lines={paragraph} />
                <SkeletonText lines={paragraph.slice(0, 3)} />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
