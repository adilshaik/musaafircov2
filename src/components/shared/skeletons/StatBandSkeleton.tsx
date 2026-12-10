import Container from '@/components/layout/Container'
import Skeleton from '@/components/ui/Skeleton'

// Loading twin of StatBand (four figures); the real band may render fewer or none
export default function StatBandSkeleton() {
  return (
    <div className="bg-sand-dark">
      <Container>
        <div className="grid grid-cols-2 gap-y-2 py-6 sm:py-10 md:grid-cols-4 md:gap-y-0 md:divide-x md:divide-stone/20">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex flex-col items-center px-3 py-4 sm:px-6">
              <div className="font-accent text-4xl leading-none sm:text-5xl md:text-6xl">
                <Skeleton className="h-[1em] w-24" />
              </div>
              <div className="mt-2 text-xs">
                <Skeleton className="h-[1.1em] w-24" />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  )
}
