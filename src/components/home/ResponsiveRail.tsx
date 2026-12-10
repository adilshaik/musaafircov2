import { Children, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface ResponsiveRailProps {
  children: ReactNode
  label: string
  columnsClassName: string
  itemClassName?: string
}

// Pure-CSS layout: edge-bleeding snap rail below lg, grid from lg up. Must sit on a sand background.
export default function ResponsiveRail({
  children,
  label,
  columnsClassName,
  itemClassName = 'w-[82%] sm:w-[46%]',
}: ResponsiveRailProps) {
  return (
    <div
      role="region"
      aria-label={label}
      tabIndex={0}
      className={cn(
        '-mx-(--gutter) flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain scroll-px-(--gutter) px-(--gutter) pb-4 scrollbar-none focus-ring sm:gap-6',
        'lg:mx-0 lg:grid lg:snap-none lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0',
        columnsClassName
      )}
    >
      {Children.map(children, (child) => (
        <div className={cn('shrink-0 snap-start lg:w-auto', itemClassName)}>{child}</div>
      ))}
    </div>
  )
}
