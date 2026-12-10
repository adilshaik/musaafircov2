import Skeleton from '@/components/ui/Skeleton'
import TextSkeleton from '@/components/admin/skeletons/TextSkeleton'

interface PageHeaderSkeletonProps {
  back?: boolean
  description?: boolean
  action?: boolean
}

// Mirrors AdminPageHeader: optional back link, label, title, description and action button
export default function PageHeaderSkeleton({ back = false, description = false, action = false }: PageHeaderSkeletonProps) {
  return (
    <div className="space-y-2">
      {back && (
        <div className="flex min-h-11 items-center">
          <Skeleton className="h-4 w-28 rounded-md" />
        </div>
      )}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0 flex-1">
          <TextSkeleton textClass="text-xs tracking-[0.25em]" widthClass="w-14" />
          <TextSkeleton textClass="mt-1 font-display text-3xl font-bold md:text-4xl" widthClass="w-2/3 max-w-sm" />
          {description && <TextSkeleton textClass="mt-2 text-base" widthClass="w-full max-w-md" />}
        </div>
        {action && <Skeleton className="h-11 w-full rounded-full sm:w-36" />}
      </div>
    </div>
  )
}
