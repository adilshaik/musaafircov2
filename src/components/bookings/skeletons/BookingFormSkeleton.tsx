import Skeleton from '@/components/ui/Skeleton'
import FormSectionSkeleton from '@/components/bookings/skeletons/FormSectionSkeleton'
import PriceCardSkeleton from '@/components/bookings/skeletons/PriceCardSkeleton'
import SummaryBarSkeleton from '@/components/bookings/skeletons/SummaryBarSkeleton'

// Loading twin of BookingForm: form sections, sticky price card from lg:, summary bar below
export default function BookingFormSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-17 w-full rounded-2xl" />
      <div className="grid items-start gap-6 lg:grid-cols-3 lg:gap-8">
        <div className="space-y-6 lg:col-span-2">
          <FormSectionSkeleton>
            <Skeleton className="h-24 w-full rounded-2xl" />
            <div className="grid gap-3 sm:grid-cols-2">
              <Skeleton className="h-16 w-full rounded-2xl" />
              <Skeleton className="h-16 w-full rounded-2xl" />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <Skeleton className="h-12 w-full rounded-full" />
              <Skeleton className="h-12 w-full rounded-full" />
            </div>
          </FormSectionSkeleton>
          <FormSectionSkeleton>
            <Skeleton className="h-72 w-full rounded-2xl" />
            <Skeleton className="h-14 w-full rounded-2xl" />
          </FormSectionSkeleton>
        </div>
        <div className="hidden lg:sticky lg:top-24 lg:block">
          <PriceCardSkeleton />
        </div>
        <SummaryBarSkeleton />
      </div>
    </div>
  )
}
