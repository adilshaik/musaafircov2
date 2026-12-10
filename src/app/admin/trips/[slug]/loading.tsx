import BookingCardsSkeleton from '@/components/admin/skeletons/BookingCardsSkeleton'
import LoadingFrame from '@/components/admin/skeletons/LoadingFrame'
import PageHeaderSkeleton from '@/components/admin/skeletons/PageHeaderSkeleton'
import SectionCardSkeleton from '@/components/admin/skeletons/SectionCardSkeleton'
import TextSkeleton from '@/components/admin/skeletons/TextSkeleton'
import Skeleton from '@/components/ui/Skeleton'

export default function TripBookingsLoading() {
  return (
    <LoadingFrame>
      <PageHeaderSkeleton back action />
      <section className="space-y-5">
        <TextSkeleton textClass="font-display text-2xl font-bold" widthClass="w-28" />
        <div className="rounded-3xl bg-white p-5 shadow-soft sm:p-6">
          <div className="grid items-end gap-4 sm:grid-cols-[1fr_1fr_auto]">
            <Skeleton className="h-[4.75rem] rounded-2xl" />
            <Skeleton className="h-[4.75rem] rounded-2xl" />
            <Skeleton className="h-12 w-full rounded-full sm:w-44" />
          </div>
        </div>
        <TextSkeleton textClass="text-sm" widthClass="w-64 max-w-full" />
        <BookingCardsSkeleton />
      </section>
      <section className="space-y-4">
        <TextSkeleton textClass="font-display text-2xl font-bold" widthClass="w-44" />
        <SectionCardSkeleton title={false} fields={2} />
      </section>
    </LoadingFrame>
  )
}
