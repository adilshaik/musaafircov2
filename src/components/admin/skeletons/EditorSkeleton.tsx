import Skeleton from '@/components/ui/Skeleton'
import SectionCardSkeleton from '@/components/admin/skeletons/SectionCardSkeleton'

// Mirrors TripEditor: view tabs (below xl), section chips, form sections, xl preview column and the sticky save bar
export default function EditorSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-13 rounded-full xl:hidden" />
      <div className="grid items-start gap-8 xl:grid-cols-2">
        <div className="space-y-6">
          <div className="flex gap-2 overflow-hidden">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-11 w-24 shrink-0 rounded-full" />
            ))}
          </div>
          <SectionCardSkeleton fields={7} />
          <SectionCardSkeleton fields={3} />
          <SectionCardSkeleton fields={4} />
        </div>
        <div className="hidden overflow-hidden rounded-3xl border border-stone/15 bg-sand xl:block">
          <Skeleton className="h-8 rounded-none" />
          <Skeleton className="h-72 rounded-none" />
          <div className="space-y-4 p-6">
            <Skeleton className="h-6 w-2/3" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </div>
        </div>
      </div>
      <div className="sticky bottom-0 -mx-(--gutter) border-t border-stone/15 bg-white/95 px-(--gutter) pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:py-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Skeleton className="h-5 w-32" />
          <div className="flex w-full gap-2 sm:w-auto">
            <Skeleton className="h-11 flex-1 rounded-full sm:w-28 sm:flex-none" />
            <Skeleton className="h-11 flex-1 rounded-full sm:w-36 sm:flex-none" />
          </div>
        </div>
      </div>
    </div>
  )
}
