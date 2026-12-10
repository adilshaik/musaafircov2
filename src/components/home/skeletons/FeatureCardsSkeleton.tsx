import Skeleton from '@/components/ui/Skeleton'
import SkeletonText from '@/components/shared/skeletons/SkeletonText'

// Loading twin of the four-up FeatureCard grid (home "why us", about values)
export default function FeatureCardsSkeleton() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="h-full rounded-3xl bg-white p-6 shadow-soft sm:p-7">
          <Skeleton className="mb-5 size-14 rounded-2xl" />
          <SkeletonText lines={['w-3/4']} className="mb-2 font-display text-fluid-h3" />
          <SkeletonText lines={['w-full', 'w-full', 'w-4/5']} className="text-base leading-relaxed" />
        </div>
      ))}
    </div>
  )
}
