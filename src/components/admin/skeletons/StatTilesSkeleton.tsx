import Skeleton from '@/components/ui/Skeleton'
import TextSkeleton from '@/components/admin/skeletons/TextSkeleton'

// Mirrors the three StatTiles on the overview page
export default function StatTilesSkeleton() {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="rounded-3xl bg-white p-5 shadow-soft">
          <TextSkeleton textClass="text-xs" widthClass="w-24" />
          <Skeleton className="mt-2 h-10 w-20 rounded-md" />
          <TextSkeleton textClass="mt-1 text-xs" widthClass="w-4/5" />
        </div>
      ))}
    </div>
  )
}
