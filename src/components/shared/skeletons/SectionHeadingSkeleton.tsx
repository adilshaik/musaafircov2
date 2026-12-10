import Skeleton from '@/components/ui/Skeleton'
import SkeletonText from '@/components/shared/skeletons/SkeletonText'
import { cn } from '@/lib/utils'

interface SectionHeadingSkeletonProps {
  titleLines?: string[]
  spacing?: 'default' | 'tight'
}

// Loading twin of SectionHeading (label rule + fluid h2)
export default function SectionHeadingSkeleton({
  titleLines = ['w-4/5', 'w-1/2'],
  spacing = 'default',
}: SectionHeadingSkeletonProps) {
  return (
    <div className={cn('max-w-3xl', spacing === 'tight' ? 'mb-6' : 'mb-10 md:mb-14')}>
      <div className="mb-3 text-xs">
        <Skeleton className="h-[1.1em] w-28" />
      </div>
      <SkeletonText lines={titleLines} className="font-display text-fluid-h2" />
    </div>
  )
}
