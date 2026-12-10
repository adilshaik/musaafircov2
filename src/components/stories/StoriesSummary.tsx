import { Star } from 'lucide-react'
import Reveal from '@/components/motion/Reveal'
import CountUp from '@/components/motion/CountUp'
import StarRating from '@/components/reviews/StarRating'

interface StoriesSummaryProps {
  average: number
  count: number
}

export default function StoriesSummary({ average, count }: StoriesSummaryProps) {
  return (
    <Reveal variant="scale">
      <p className="inline-flex flex-wrap items-center gap-x-4 gap-y-2 rounded-3xl bg-white px-5 py-4 shadow-soft">
        <Star size={24} aria-hidden="true" className="fill-sunset text-sunset" />
        <span className="font-accent text-4xl leading-none text-forest">
          <CountUp value={average} decimals={1} />
        </span>
        <StarRating rating={Math.round(average)} size={16} />
        <span className="text-sm font-semibold text-stone">
          {count} {count === 1 ? 'review' : 'reviews'}
        </span>
      </p>
    </Reveal>
  )
}
