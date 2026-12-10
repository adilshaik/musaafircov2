import Container from '@/components/layout/Container'
import Skeleton from '@/components/ui/Skeleton'
import TextSkeleton from '@/components/bookings/skeletons/TextSkeleton'
import { BOOKING_STEP_LABELS } from '@/components/bookings/bookingStepLabels'

// Loading twin of the BookingSteps band
export default function BookingStepsSkeleton() {
  return (
    <div className="relative -mt-6 bg-forest pb-8 md:-mt-12 md:pb-12">
      <Container narrow>
        <ul className="flex items-start">
          {BOOKING_STEP_LABELS.map((label) => (
            <li key={label} className="flex flex-1 flex-col items-center gap-2">
              <Skeleton dark className="size-8 rounded-full" />
              <TextSkeleton dark textClass="text-xs leading-tight" width="w-16" />
            </li>
          ))}
        </ul>
      </Container>
    </div>
  )
}
