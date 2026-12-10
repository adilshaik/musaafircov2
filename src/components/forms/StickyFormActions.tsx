import { cn } from '@/lib/utils'

interface StickyFormActionsProps {
  children: React.ReactNode
  className?: string
}

// Action row pinned to the bottom of a scrolling sheet on mobile (safe-area aware); inline from sm: up
export default function StickyFormActions({ children, className }: StickyFormActionsProps) {
  return (
    <div
      className={cn(
        'sticky bottom-0 z-10 -mx-4 -mb-[max(1rem,env(safe-area-inset-bottom))] flex flex-col-reverse gap-3 border-t border-stone/10 bg-white/95 px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur',
        'sm:static sm:mx-0 sm:mb-0 sm:flex-row sm:justify-end sm:border-0 sm:bg-transparent sm:p-0 sm:backdrop-blur-none',
        className
      )}
    >
      {children}
    </div>
  )
}
