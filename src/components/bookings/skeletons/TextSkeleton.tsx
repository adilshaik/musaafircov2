import Skeleton from '@/components/ui/Skeleton'
import { cn } from '@/lib/utils'

interface TextSkeletonProps {
  /** The real text classes (size, leading) so the bar tracks the root font size. */
  textClass: string
  width?: string
  dark?: boolean
  className?: string
}

// One line of loading text sized in em from the real type class
export default function TextSkeleton({ textClass, width = 'w-full', dark = false, className }: TextSkeletonProps) {
  return (
    <div className={cn(textClass, className)}>
      <Skeleton dark={dark} className={cn('h-[1.15em] max-w-full', width)} />
    </div>
  )
}
