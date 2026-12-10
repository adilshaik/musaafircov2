import LoadingFrame from '@/components/admin/skeletons/LoadingFrame'
import PageHeaderSkeleton from '@/components/admin/skeletons/PageHeaderSkeleton'
import TableSkeleton from '@/components/admin/skeletons/TableSkeleton'

export default function TermsLoading() {
  return (
    <LoadingFrame>
      <PageHeaderSkeleton description action />
      <TableSkeleton columns={['w-1/3', 'w-24', 'w-1/4', 'w-1/5']} rows={4} />
    </LoadingFrame>
  )
}
