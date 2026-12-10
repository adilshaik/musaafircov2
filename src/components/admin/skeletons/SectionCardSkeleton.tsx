import Skeleton from '@/components/ui/Skeleton'
import TextSkeleton from '@/components/admin/skeletons/TextSkeleton'

interface SectionCardSkeletonProps {
  /** Number of 48px field placeholders. */
  fields?: number
  title?: boolean
}

// Mirrors SectionCard / EditorSection: rounded white card with a heading and stacked fields
export default function SectionCardSkeleton({ fields = 3, title = true }: SectionCardSkeletonProps) {
  return (
    <div className="space-y-5 rounded-3xl bg-white p-5 shadow-soft sm:p-6">
      {title && (
        <div>
          <TextSkeleton textClass="font-display text-xl font-bold" widthClass="w-32" />
          <TextSkeleton textClass="mt-1 text-sm" widthClass="w-3/4 max-w-sm" />
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        {Array.from({ length: fields }).map((_, i) => (
          <div key={i} className="space-y-1.5">
            <TextSkeleton textClass="text-sm" widthClass="w-24" />
            <Skeleton className="h-12 w-full rounded-2xl" />
          </div>
        ))}
      </div>
    </div>
  )
}
