import LoadingFrame from '@/components/admin/skeletons/LoadingFrame'
import PageHeaderSkeleton from '@/components/admin/skeletons/PageHeaderSkeleton'
import StatTilesSkeleton from '@/components/admin/skeletons/StatTilesSkeleton'
import TableSkeleton from '@/components/admin/skeletons/TableSkeleton'
import TextSkeleton from '@/components/admin/skeletons/TextSkeleton'
import Skeleton from '@/components/ui/Skeleton'

export default function DashboardLoading() {
  return (
    <LoadingFrame>
      <PageHeaderSkeleton />
      <StatTilesSkeleton />
      <section className="space-y-4">
        <TextSkeleton textClass="font-display text-2xl font-bold" widthClass="w-16" />
        {Array.from({ length: 2 }).map((_, i) => (
          <div key={i} className="space-y-4 rounded-3xl bg-white p-5 shadow-soft sm:p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0 space-y-2">
                <TextSkeleton textClass="font-display text-xl font-bold" widthClass="w-56 max-w-full" />
                <Skeleton className="h-6 w-32 rounded-full" />
              </div>
              <Skeleton className="h-11 w-full rounded-full sm:w-40" />
            </div>
            <TableSkeleton columns={['w-1/5', 'w-1/5', 'w-1/5', 'w-1/5', 'w-1/5']} rows={2} />
          </div>
        ))}
      </section>
    </LoadingFrame>
  )
}
