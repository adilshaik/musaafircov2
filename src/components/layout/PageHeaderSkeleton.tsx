import Container from '@/components/layout/Container'
import Skeleton from '@/components/ui/Skeleton'
import { cn } from '@/lib/utils'

interface PageHeaderSkeletonProps {
  /** Mirror PageHeader's optional description line. */
  description?: boolean
  /** Width of the title bar, e.g. 'w-2/3'. */
  titleWidth?: string
}

// Loading twin of PageHeader: same padding and type scale, so the page does not jump when content arrives
export default function PageHeaderSkeleton({ description = true, titleWidth = 'w-3/5' }: PageHeaderSkeletonProps) {
  return (
    <div className="relative overflow-hidden bg-forest pt-32 pb-12 md:pt-36 md:pb-20">
      <Container className="relative">
        <div className="mb-3 text-xs">
          <Skeleton dark className="h-[1.1em] w-20" />
        </div>
        <div className="text-fluid-h1">
          <Skeleton dark className={cn('h-[1.15em] max-w-full', titleWidth)} />
        </div>
        {description && (
          <div className="mt-4 max-w-xl space-y-2 text-fluid-lead">
            <Skeleton dark className="h-[1.2em] w-full" />
            <Skeleton dark className="h-[1.2em] w-4/5" />
          </div>
        )}
      </Container>
    </div>
  )
}
