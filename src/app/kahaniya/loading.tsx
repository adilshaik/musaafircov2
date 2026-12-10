import PageHeaderSkeleton from '@/components/layout/PageHeaderSkeleton'
import LoadingShell from '@/components/shared/skeletons/LoadingShell'
import StoriesSkeleton from '@/components/stories/skeletons/StoriesSkeleton'

export default function Loading() {
  return (
    <LoadingShell>
      <PageHeaderSkeleton description={false} titleWidth="w-3/5" />
      <StoriesSkeleton />
    </LoadingShell>
  )
}
