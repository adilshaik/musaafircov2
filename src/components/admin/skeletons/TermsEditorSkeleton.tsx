import Skeleton from '@/components/ui/Skeleton'
import TextSkeleton from '@/components/admin/skeletons/TextSkeleton'

// Mirrors TermsTemplateEditor: narrow card with name field and clause rows, plus the sticky save bar
export default function TermsEditorSkeleton() {
  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">
      <div className="space-y-6 rounded-3xl bg-white p-5 shadow-soft sm:p-6">
        <div className="space-y-1.5">
          <TextSkeleton textClass="text-sm" widthClass="w-28" />
          <Skeleton className="h-12 rounded-2xl" />
        </div>
        <div className="space-y-3">
          <TextSkeleton textClass="text-sm" widthClass="w-16" />
          <Skeleton className="h-28 rounded-2xl" />
          <Skeleton className="h-28 rounded-2xl" />
          <Skeleton className="h-11 w-full rounded-full sm:w-36" />
        </div>
      </div>
      <div className="sticky bottom-0 -mx-(--gutter) border-t border-stone/15 bg-white/95 px-(--gutter) pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:py-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-11 w-full rounded-full sm:w-36" />
        </div>
      </div>
    </div>
  )
}
