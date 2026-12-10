import Skeleton from '@/components/ui/Skeleton'
import { cn } from '@/lib/utils'

interface TextSkeletonProps {
  /** The real text classes of the line being mirrored; the bar scales with its font size. */
  textClass: string
  widthClass: string
  className?: string
}

// Placeholder bar sized in em so it follows the type scale of the text it stands in for
export default function TextSkeleton({ textClass, widthClass, className }: TextSkeletonProps) {
  return (
    <div className={cn(textClass, 'leading-snug', className)}>
      <Skeleton className={cn('h-[1.15em] rounded-md', widthClass)} />
    </div>
  )
}
