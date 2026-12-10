import Skeleton from '@/components/ui/Skeleton'
import TextSkeleton from '@/components/admin/skeletons/TextSkeleton'
import { cn } from '@/lib/utils'

interface TableSkeletonProps {
  /** Width class for each column, mirroring the real table's proportions; the first is the row header. */
  columns: string[]
  rows?: number
}

// Table from md up, stacked cards below, matching the breakpoints of the real admin tables
export default function TableSkeleton({ columns, rows = 5 }: TableSkeletonProps) {
  return (
    <>
      <div className="hidden overflow-clip rounded-3xl bg-white shadow-soft md:block">
        <div className="flex items-center gap-4 border-b border-stone/15 px-4 py-3">
          {columns.map((width, i) => (
            <TextSkeleton key={i} textClass="text-xs" widthClass="w-3/4" className={cn(width, 'shrink-0')} />
          ))}
        </div>
        {Array.from({ length: rows }).map((_, row) => (
          <div key={row} className="flex items-center gap-4 border-b border-stone/10 px-4 py-3 last:border-0">
            {columns.map((width, i) => (
              <div key={i} className={cn(width, 'shrink-0')}>
                {i === 0 ? (
                  <div className="flex items-center gap-3">
                    <Skeleton className="size-10 shrink-0 rounded-full" />
                    <div className="min-w-0 flex-1 space-y-2">
                      <TextSkeleton textClass="text-sm" widthClass="w-3/4" />
                      <TextSkeleton textClass="text-sm" widthClass="w-1/2" />
                    </div>
                  </div>
                ) : (
                  <TextSkeleton textClass="text-sm" widthClass="w-2/3" />
                )}
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="space-y-3 md:hidden">
        {Array.from({ length: Math.min(rows, 4) }).map((_, row) => (
          <div key={row} className="rounded-3xl bg-white p-5 shadow-soft">
            <div className="flex items-center gap-3 py-1.5">
              <Skeleton className="size-10 shrink-0 rounded-full" />
              <div className="min-w-0 flex-1 space-y-2">
                <TextSkeleton textClass="text-sm" widthClass="w-2/3" />
                <TextSkeleton textClass="text-sm" widthClass="w-1/2" />
              </div>
            </div>
            {columns.slice(1, 4).map((_, i) => (
              <div key={i} className="flex items-center justify-between gap-4 py-1.5">
                <TextSkeleton textClass="text-xs" widthClass="w-16" />
                <TextSkeleton textClass="text-sm" widthClass="w-20" />
              </div>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-stone/10 pt-3">
              <Skeleton className="h-11 rounded-full" />
              <Skeleton className="h-11 rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
