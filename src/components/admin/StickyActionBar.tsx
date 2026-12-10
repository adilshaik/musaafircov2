import type { ReactNode } from 'react'
import { Check } from 'lucide-react'
import Spinner from '@/components/ui/Spinner'
import { cn } from '@/lib/utils'

interface StickyActionBarProps {
  dirty: boolean
  pending: boolean
  /** Extra context shown before the save state, e.g. a status badge. */
  badge?: ReactNode
  /** Leave-without-saving control; sits beside the status on phones. */
  cancel: ReactNode
  /** Save buttons; share the row equally on phones. */
  children: ReactNode
}

// Save bar pinned to the bottom of the screen (safe-area aware) showing dirty / saving state
export default function StickyActionBar({ dirty, pending, badge, cancel, children }: StickyActionBarProps) {
  return (
    <div className="sticky bottom-0 z-30 -mx-(--gutter) border-t border-stone/15 bg-white/95 px-(--gutter) pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur sm:py-3">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <p role="status" className="order-1 flex min-h-11 flex-1 items-center gap-2 text-sm text-stone">
          {badge}
          {pending ? (
            <>
              <Spinner size="sm" className="text-sunset-dark" />
              Saving…
            </>
          ) : dirty ? (
            <>
              <span aria-hidden="true" className="size-2 rounded-full bg-sunset" />
              <span className="font-semibold text-forest">Unsaved changes</span>
            </>
          ) : (
            <>
              <Check size={16} aria-hidden="true" />
              No changes
            </>
          )}
        </p>
        <div className="order-2 sm:order-3">{cancel}</div>
        <div
          className={cn(
            'order-3 flex w-full gap-2 sm:order-4 sm:w-auto',
            '*:flex-1 sm:*:flex-none'
          )}
        >
          {children}
        </div>
      </div>
    </div>
  )
}
