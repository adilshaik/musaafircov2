import LoadingFrame from '@/components/admin/skeletons/LoadingFrame'
import PageHeaderSkeleton from '@/components/admin/skeletons/PageHeaderSkeleton'
import TermsEditorSkeleton from '@/components/admin/skeletons/TermsEditorSkeleton'

export default function EditTermsLoading() {
  return (
    <LoadingFrame>
      <PageHeaderSkeleton back />
      <TermsEditorSkeleton />
    </LoadingFrame>
  )
}
