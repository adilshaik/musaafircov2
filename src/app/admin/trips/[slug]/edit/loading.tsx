import EditorSkeleton from '@/components/admin/skeletons/EditorSkeleton'
import LoadingFrame from '@/components/admin/skeletons/LoadingFrame'
import PageHeaderSkeleton from '@/components/admin/skeletons/PageHeaderSkeleton'

export default function EditTripLoading() {
  return (
    <LoadingFrame>
      <PageHeaderSkeleton back />
      <EditorSkeleton />
    </LoadingFrame>
  )
}
