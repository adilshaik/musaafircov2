import Container from '@/components/layout/Container'
import Skeleton from '@/components/ui/Skeleton'
import SkeletonText from '@/components/shared/skeletons/SkeletonText'

// Loading twin of Hero: full-height forest panel, centred headline, CTAs, search card, trust chips
export default function HomeHeroSkeleton() {
  return (
    <section className="relative isolate flex min-h-svh items-center overflow-hidden bg-forest">
      <Container className="relative pb-28 pt-28 text-center sm:pb-32">
        <div className="mx-auto max-w-4xl">
          <div className="mb-5 flex justify-center text-xs sm:text-sm">
            <Skeleton dark className="h-[1.1em] w-56" />
          </div>
          <div className="mx-auto flex flex-col items-center font-display text-fluid-hero">
            <Skeleton dark className="h-[1.1em] w-4/5" />
          </div>
          <SkeletonText
            lines={['w-full', 'w-3/5']}
            dark
            className="mx-auto mt-5 flex max-w-2xl flex-col items-center text-fluid-lead [&>div]:self-center"
          />
          <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:justify-center sm:gap-4">
            <Skeleton dark className="h-14 w-full rounded-full sm:w-64" />
            <Skeleton dark className="h-14 w-full rounded-full sm:w-40" />
          </div>
          <div className="mx-auto mt-8 grid max-w-3xl gap-3 rounded-3xl bg-white/10 p-4 sm:grid-cols-[1fr_auto] sm:items-end md:mt-10 md:p-5">
            <Skeleton dark className="h-12 w-full" />
            <Skeleton dark className="h-12 w-full rounded-full sm:w-44" />
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-2 sm:gap-3">
            <Skeleton dark className="h-10 w-44 rounded-full" />
            <Skeleton dark className="h-10 w-32 rounded-full" />
          </div>
        </div>
      </Container>
    </section>
  )
}
