import Skeleton from '@/components/ui/Skeleton'

// Shown inside the admin layout while any admin route streams in
export default function AdminLoading() {
  return (
    <div aria-busy="true" aria-live="polite" className="space-y-6 md:space-y-8">
      <span className="sr-only">Loading</span>
      <div className="space-y-3">
        <Skeleton className="h-3 w-16" />
        <Skeleton className="h-9 w-2/3 max-w-sm" />
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-28 rounded-3xl" />
        ))}
      </div>
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-36 rounded-3xl" />
        ))}
      </div>
    </div>
  )
}
