import Skeleton from '@/components/ui/Skeleton'
import TextSkeleton from '@/components/bookings/skeletons/TextSkeleton'

interface FormSectionSkeletonProps {
  children: React.ReactNode
}

// Loading twin of FormSection: numbered badge, heading and description, then the supplied body
export default function FormSectionSkeleton({ children }: FormSectionSkeletonProps) {
  return (
    <div className="space-y-5 rounded-3xl bg-white p-5 shadow-soft sm:p-8">
      <div className="flex items-start gap-3">
        <Skeleton className="size-9 shrink-0 rounded-full" />
        <div className="min-w-0 flex-1 space-y-2">
          <TextSkeleton textClass="font-display text-xl font-bold sm:text-2xl" width="w-1/2" />
          <TextSkeleton textClass="text-base sm:text-sm" width="w-4/5" />
        </div>
      </div>
      {children}
    </div>
  )
}
