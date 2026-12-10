import LoadingFrame from '@/components/admin/skeletons/LoadingFrame'
import PageHeaderSkeleton from '@/components/admin/skeletons/PageHeaderSkeleton'
import TextSkeleton from '@/components/admin/skeletons/TextSkeleton'
import Skeleton from '@/components/ui/Skeleton'

function FieldSkeleton({ heightClass }: { heightClass: string }) {
  return (
    <div className="space-y-1.5">
      <TextSkeleton textClass="text-sm" widthClass="w-24" />
      <Skeleton className={`${heightClass} w-full rounded-2xl`} />
    </div>
  )
}

export default function AdminAboutLoading() {
  return (
    <LoadingFrame>
      <PageHeaderSkeleton description />
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="space-y-6">
          <div className="space-y-6 rounded-3xl bg-white p-5 shadow-soft sm:p-6">
            <FieldSkeleton heightClass="h-12" />
            <FieldSkeleton heightClass="h-12" />
            <FieldSkeleton heightClass="h-56" />
            <div className="space-y-3">
              <TextSkeleton textClass="text-sm" widthClass="w-32" />
              <Skeleton className="h-12 w-full rounded-2xl" />
              <Skeleton className="h-11 w-full rounded-full sm:w-36" />
            </div>
          </div>
          <div className="space-y-3 rounded-3xl bg-white p-5 shadow-soft sm:p-6">
            <FieldSkeleton heightClass="h-12" />
            <Skeleton className="aspect-4/3 w-full rounded-2xl" />
          </div>
          <div className="space-y-3 rounded-3xl bg-white p-5 shadow-soft sm:p-6">
            <TextSkeleton textClass="text-sm" widthClass="w-24" />
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="flex flex-col gap-3 rounded-2xl bg-sand p-3 sm:flex-row sm:items-start sm:p-4">
                <Skeleton className="h-12 w-full rounded-2xl sm:flex-1" />
                <Skeleton className="size-16 shrink-0 rounded-xl" />
              </div>
            ))}
            <Skeleton className="h-11 w-full rounded-full sm:w-36" />
          </div>
        </div>
        <aside className="hidden lg:block">
          <div className="overflow-hidden rounded-3xl bg-white shadow-soft">
            <Skeleton className="aspect-4/3 w-full rounded-none" />
            <div className="space-y-3 p-5">
              <Skeleton className="h-6 w-2/3" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
            </div>
          </div>
        </aside>
      </div>
      <div className="sticky bottom-0 -mx-(--gutter) border-t border-stone/15 bg-white/95 px-(--gutter) pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:py-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-11 w-full rounded-full sm:w-36" />
        </div>
      </div>
    </LoadingFrame>
  )
}
