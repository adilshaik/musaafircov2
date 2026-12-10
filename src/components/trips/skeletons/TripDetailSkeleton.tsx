import Container from '@/components/layout/Container'
import Skeleton from '@/components/ui/Skeleton'

const NAV_CHIP_COUNT = 5
const FACT_COUNT = 4
const ITINERARY_ROWS = 3

function SectionHeading({ width }: { width: string }) {
  return (
    <div className="mb-6 font-display text-fluid-h3 md:mb-8">
      <Skeleton className={`h-[1.2em] ${width}`} />
    </div>
  )
}

// Loading twin of TripDetail: hero with quick facts, section nav, two-column content and the sticky booking card
export default function TripDetailSkeleton() {
  return (
    <>
      <header className="relative isolate flex min-h-136 h-[85svh] max-h-240 flex-col justify-end overflow-hidden bg-forest">
        <Container className="pt-32 pb-6 sm:pb-8 lg:pb-10">
          <div className="mb-4 flex gap-2 text-xs">
            <Skeleton dark className="h-[2em] w-16 rounded-full" />
            <Skeleton dark className="h-[2em] w-20 rounded-full" />
          </div>
          <div className="max-w-4xl text-fluid-h1">
            <Skeleton dark className="h-[1.15em] w-4/5" />
          </div>
          <div className="mt-3 text-base sm:text-lg">
            <Skeleton dark className="h-[1.4em] w-48 max-w-full" />
          </div>
          <ul className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-8 sm:gap-3 lg:grid-cols-4">
            {Array.from({ length: FACT_COUNT }).map((_, i) => (
              <li key={i} className="glass-dark rounded-2xl p-3.5 ring-1 ring-inset ring-white/15 sm:p-4">
                <div className="text-xs">
                  <Skeleton dark className="h-[1.2em] w-16" />
                </div>
                <div className="mt-1 text-base sm:text-lg">
                  <Skeleton dark className="h-[1.4em] w-24" />
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </header>

      <div className="bg-sand pb-28 lg:pb-0">
        <div className="border-b border-stone/10 glass">
          <Container>
            <div className="flex gap-1 overflow-hidden py-2">
              {Array.from({ length: NAV_CHIP_COUNT }).map((_, i) => (
                <Skeleton key={i} className="h-11 w-24 shrink-0 rounded-full" />
              ))}
            </div>
          </Container>
        </div>

        <Container className="py-10 md:py-16">
          <div className="flex gap-10 xl:gap-16">
            <div className="min-w-0 flex-1 space-y-14 md:space-y-20">
              <section>
                <SectionHeading width="w-1/2 max-w-xs" />
                <div className="max-w-3xl space-y-3 text-fluid-lead">
                  <Skeleton className="h-[1.4em] w-full" />
                  <Skeleton className="h-[1.4em] w-full" />
                  <Skeleton className="h-[1.4em] w-4/5" />
                </div>
              </section>

              <section>
                <SectionHeading width="w-1/3 max-w-[12rem]" />
                <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                  <Skeleton className="aspect-4/3 w-full rounded-3xl" />
                  <Skeleton className="aspect-4/3 w-full rounded-3xl" />
                  <Skeleton className="hidden aspect-4/3 w-full rounded-3xl md:block" />
                </div>
              </section>

              <section>
                <SectionHeading width="w-2/3 max-w-sm" />
                <div className="space-y-3">
                  {Array.from({ length: ITINERARY_ROWS }).map((_, i) => (
                    <Skeleton key={i} className="h-16 w-full rounded-3xl" />
                  ))}
                </div>
              </section>
            </div>

            <aside className="hidden w-80 shrink-0 lg:block xl:w-96">
              <div className="space-y-5 rounded-3xl bg-white p-6 shadow-lift ring-1 ring-forest/5">
                <div>
                  <div className="text-xs">
                    <Skeleton className="h-[1.2em] w-24" />
                  </div>
                  <div className="mt-1 font-accent text-5xl">
                    <Skeleton className="h-[1.1em] w-40" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Skeleton className="h-36 w-full rounded-3xl" />
                  <Skeleton className="h-36 w-full rounded-3xl" />
                </div>
                <Skeleton className="h-12 w-full rounded-full" />
              </div>
            </aside>
          </div>
        </Container>
      </div>
    </>
  )
}
