import Skeleton from '@/components/ui/Skeleton'
import { cn } from '@/lib/utils'

interface SkeletonTextProps {
  /** Width class per line, e.g. ['w-full', 'w-4/5']. */
  lines: string[]
  /** The real text size/spacing classes (e.g. text-fluid-lead, mt-4); bars track the font size via em heights. */
  className?: string
  dark?: boolean
}

// Text-like placeholder: line heights follow the wrapper's font size so the layout matches the real copy
export default function SkeletonText({ lines, className, dark = false }: SkeletonTextProps) {
  return (
    <div className={cn('space-y-[0.45em]', className)}>
      {lines.map((width, i) => (
        <Skeleton key={i} dark={dark} className={cn('h-[1.1em] max-w-full', width)} />
      ))}
    </div>
  )
}
