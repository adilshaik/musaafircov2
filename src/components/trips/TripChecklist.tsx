import { Check } from 'lucide-react'
import Stagger from '@/components/motion/Stagger'
import StaggerItem from '@/components/motion/StaggerItem'
import { cn } from '@/lib/utils'

interface TripChecklistProps {
  items: string[]
  /** Lay the items out in two columns from sm: up. */
  columns?: boolean
}

export default function TripChecklist({ items, columns = false }: TripChecklistProps) {
  return (
    <Stagger
      as="ul"
      stagger={0.05}
      className={cn('grid gap-3 rounded-3xl bg-white p-5 shadow-soft sm:p-6', columns && 'sm:grid-cols-2')}
    >
      {items.map((item, index) => (
        <StaggerItem key={`${index}-${item}`} as="li" variant="left" className="flex items-start gap-3 text-base text-stone">
          <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-sunset/10 text-sunset-dark">
            <Check size={14} aria-hidden="true" />
          </span>
          <span className="min-w-0 wrap-break-word">{item}</span>
        </StaggerItem>
      ))}
    </Stagger>
  )
}
