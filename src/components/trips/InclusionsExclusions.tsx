import { Check, X } from 'lucide-react'
import Stagger from '@/components/motion/Stagger'
import StaggerItem from '@/components/motion/StaggerItem'
import { cn } from '@/lib/utils'

interface InclusionsExclusionsProps {
  inclusions: string[]
  exclusions: string[]
}

interface ListCardProps {
  title: string
  items: string[]
  included: boolean
}

function ListCard({ title, items, included }: ListCardProps) {
  const Icon = included ? Check : X
  return (
    <div className="rounded-3xl bg-white p-5 shadow-soft sm:p-6">
      <h3 className="mb-4 font-display text-xl font-semibold text-forest">{title}</h3>
      <Stagger as="ul" stagger={0.05} className="space-y-3">
        {items.map((item, index) => (
          <StaggerItem key={`${index}-${item}`} as="li" variant="left" className="flex items-start gap-3 text-base text-stone">
            <span
              className={cn(
                'mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full',
                included ? 'bg-forest/10 text-forest' : 'bg-red-50 text-red-600'
              )}
            >
              <Icon size={14} aria-hidden="true" />
            </span>
            <span className="min-w-0 wrap-break-word">{item}</span>
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  )
}

export default function InclusionsExclusions({ inclusions, exclusions }: InclusionsExclusionsProps) {
  const both = inclusions.length > 0 && exclusions.length > 0

  return (
    <div className={cn('grid gap-4 sm:gap-6', both && 'md:grid-cols-2')}>
      {inclusions.length > 0 && <ListCard title="What’s included" items={inclusions} included />}
      {exclusions.length > 0 && <ListCard title="Not included" items={exclusions} included={false} />}
    </div>
  )
}
