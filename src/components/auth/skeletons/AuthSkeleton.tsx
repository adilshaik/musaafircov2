import Skeleton from '@/components/ui/Skeleton'
import TextSkeleton from '@/components/bookings/skeletons/TextSkeleton'

const PERK_COUNT = 3
const FIELD_COUNT = 2

// Loading twin of the sign-in screen: brand panel (perks from lg:) plus the form card
export default function AuthSkeleton() {
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <div className="bg-forest px-gutter pt-28 pb-16 lg:flex lg:items-center lg:px-16 lg:py-32">
        <div className="w-full max-w-lg space-y-4">
          <TextSkeleton dark textClass="text-xs" width="w-36" />
          <TextSkeleton dark textClass="text-fluid-h1" width="w-4/5" />
          <TextSkeleton dark textClass="text-fluid-lead" width="w-3/5" />
          <ul className="mt-10 hidden space-y-5 lg:block">
            {Array.from({ length: PERK_COUNT }).map((_, i) => (
              <li key={i} className="flex items-start gap-4">
                <Skeleton dark className="size-11 shrink-0 rounded-2xl" />
                <div className="flex-1 space-y-2">
                  <TextSkeleton dark textClass="text-base" width="w-1/3" />
                  <TextSkeleton dark textClass="text-base" width="w-4/5" />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="relative -mt-8 flex items-start justify-center rounded-t-3xl bg-sand px-gutter pt-8 pb-12 lg:mt-0 lg:items-center lg:rounded-none lg:pt-32 lg:pb-16">
        <div className="w-full max-w-md space-y-5 rounded-3xl bg-white p-5 shadow-lift sm:p-8">
          <Skeleton className="h-14 w-full rounded-full" />
          <TextSkeleton textClass="text-xs" width="w-24" className="mx-auto" />
          <Skeleton className="h-12 w-full rounded-full" />
          {Array.from({ length: FIELD_COUNT }).map((_, i) => (
            <div key={i} className="space-y-1.5">
              <TextSkeleton textClass="text-sm" width="w-20" />
              <Skeleton className="h-12 w-full rounded-2xl" />
            </div>
          ))}
          <Skeleton className="h-14 w-full rounded-full" />
        </div>
      </div>
    </div>
  )
}
