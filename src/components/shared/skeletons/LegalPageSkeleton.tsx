import Container from '@/components/layout/Container'
import Skeleton from '@/components/ui/Skeleton'
import LoadingShell from '@/components/shared/skeletons/LoadingShell'
import SkeletonText from '@/components/shared/skeletons/SkeletonText'

const SECTION_COUNT = 5

// Loading twin of LegalPage: narrow forest header, then numbered headings with paragraph lines
export default function LegalPageSkeleton() {
  return (
    <LoadingShell>
      <div className="bg-forest pt-32 pb-12 md:pt-40 md:pb-20">
        <Container narrow>
          <div className="mb-4 text-xs">
            <Skeleton dark className="h-[1.1em] w-24" />
          </div>
          <SkeletonText lines={['w-4/5']} dark className="mb-5 font-display text-fluid-h1" />
          <SkeletonText lines={['w-full', 'w-3/5']} dark className="text-fluid-lead" />
          <div className="mt-6 text-xs">
            <Skeleton dark className="h-[1.1em] w-40" />
          </div>
        </Container>
      </div>

      <div className="bg-sand py-12 md:py-20">
        <Container narrow>
          <div className="space-y-10 md:space-y-14">
            {Array.from({ length: SECTION_COUNT }).map((_, i) => (
              <div key={i}>
                <SkeletonText lines={['w-2/3']} className="mb-4 font-display text-fluid-h3" />
                <SkeletonText
                  lines={['w-full', 'w-full', 'w-11/12', 'w-4/5']}
                  className="text-base leading-7 sm:text-[1.0625rem] sm:leading-8"
                />
              </div>
            ))}
          </div>
        </Container>
      </div>
    </LoadingShell>
  )
}
