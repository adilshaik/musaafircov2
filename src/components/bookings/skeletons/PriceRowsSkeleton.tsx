import TextSkeleton from '@/components/bookings/skeletons/TextSkeleton'

// Loading twin of PriceBreakdown rows and total
export default function PriceRowsSkeleton() {
  return (
    <div className="space-y-3">
      {['w-2/5', 'w-1/3'].map((width) => (
        <div key={width} className="flex justify-between gap-4">
          <TextSkeleton textClass="text-base sm:text-sm" width={width} className="flex-1" />
          <TextSkeleton textClass="text-base sm:text-sm" width="w-16" />
        </div>
      ))}
      <div className="flex items-baseline justify-between gap-4 border-t border-dashed border-stone/25 pt-4">
        <TextSkeleton textClass="text-base" width="w-12" />
        <TextSkeleton textClass="font-accent text-4xl sm:text-3xl" width="w-28" />
      </div>
    </div>
  )
}
