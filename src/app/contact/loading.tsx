import Container from '@/components/layout/Container'
import PageHeaderSkeleton from '@/components/layout/PageHeaderSkeleton'
import Skeleton from '@/components/ui/Skeleton'
import LoadingShell from '@/components/shared/skeletons/LoadingShell'

export default function Loading() {
  return (
    <LoadingShell>
      <PageHeaderSkeleton titleWidth="w-4/5" />
      <div className="bg-sand py-section">
        <Container className="space-y-10 md:space-y-14">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex min-h-20 items-center gap-4 rounded-3xl bg-white p-4 shadow-soft">
                <Skeleton className="size-12 shrink-0 rounded-2xl" />
                <div className="min-w-0 flex-1 space-y-2">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-3 w-3/4" />
                </div>
              </div>
            ))}
          </div>
          <div className="grid items-start gap-8 lg:grid-cols-5 lg:gap-12">
            <div className="space-y-5 rounded-3xl bg-white p-6 shadow-soft sm:p-8 lg:col-span-3">
              <div className="grid gap-5 sm:grid-cols-2">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
              </div>
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-36 w-full" />
              <Skeleton className="h-14 w-full rounded-full sm:w-48" />
            </div>
            <Skeleton dark className="h-64 w-full rounded-3xl bg-forest lg:col-span-2" />
          </div>
        </Container>
      </div>
    </LoadingShell>
  )
}
