import LoadingFrame from '@/components/admin/skeletons/LoadingFrame'
import PageHeaderSkeleton from '@/components/admin/skeletons/PageHeaderSkeleton'
import TableSkeleton from '@/components/admin/skeletons/TableSkeleton'
import TextSkeleton from '@/components/admin/skeletons/TextSkeleton'
import Skeleton from '@/components/ui/Skeleton'

export default function UsersLoading() {
  return (
    <LoadingFrame>
      <PageHeaderSkeleton description />
      <div className="rounded-3xl bg-white p-5 shadow-soft sm:p-6">
        <div className="grid items-end gap-3 sm:grid-cols-[1fr_auto]">
          <Skeleton className="h-[4.75rem] rounded-2xl" />
          <Skeleton className="h-12 w-full rounded-full sm:w-32" />
        </div>
      </div>
      <TextSkeleton textClass="text-sm" widthClass="w-48" />
      <TableSkeleton columns={['w-1/4', 'w-1/6', 'w-20', 'w-20', 'w-1/6', 'w-1/5']} />
      <div className="grid grid-cols-2 items-center gap-3 sm:grid-cols-[1fr_auto_1fr]">
        <Skeleton className="order-first col-span-2 mx-auto h-5 w-28 sm:order-none sm:col-span-1" />
        <Skeleton className="h-12 rounded-full" />
        <Skeleton className="h-12 rounded-full sm:col-start-3" />
      </div>
    </LoadingFrame>
  )
}
