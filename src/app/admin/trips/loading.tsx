import LoadingFrame from '@/components/admin/skeletons/LoadingFrame'
import PageHeaderSkeleton from '@/components/admin/skeletons/PageHeaderSkeleton'
import TableSkeleton from '@/components/admin/skeletons/TableSkeleton'

export default function TripsLoading() {
  return (
    <LoadingFrame>
      <PageHeaderSkeleton description action />
      <TableSkeleton columns={['w-1/4', 'w-24', 'w-24', 'w-24', 'w-24', 'w-20', 'w-1/5']} />
    </LoadingFrame>
  )
}
