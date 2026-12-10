import { cn } from '@/lib/utils'

interface SkeletonProps {
  dark?: boolean
  className?: string
}

// Shimmering placeholder block; size it with className (dark for forest backgrounds)
export default function Skeleton({ dark = false, className }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn('rounded-xl', dark ? 'skeleton-dark' : 'skeleton', className)}
    />
  )
}
