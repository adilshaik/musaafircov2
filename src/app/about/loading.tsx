import PageHeaderSkeleton from '@/components/layout/PageHeaderSkeleton'
import LoadingShell from '@/components/shared/skeletons/LoadingShell'
import AboutBodySkeleton from '@/components/about/skeletons/AboutBodySkeleton'

export default function Loading() {
  return (
    <LoadingShell>
      <PageHeaderSkeleton titleWidth="w-4/5" />
      <AboutBodySkeleton />
    </LoadingShell>
  )
}
