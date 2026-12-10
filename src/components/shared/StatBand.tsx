import Container from '@/components/layout/Container'
import CountUp from '@/components/motion/CountUp'
import Stagger from '@/components/motion/Stagger'
import StaggerItem from '@/components/motion/StaggerItem'
import { cn } from '@/lib/utils'

interface Stat {
  value: number
  label: string
  prefix?: string
  suffix?: string
  decimals?: number
  description?: string
}

interface StatBandProps {
  stats: Stat[]
  dark?: boolean
}

const columnClasses: Record<number, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-2 md:divide-x md:divide-stone/20',
  3: 'grid-cols-2 md:grid-cols-3 md:divide-x md:divide-stone/20',
  4: 'grid-cols-2 md:grid-cols-4 md:divide-x md:divide-stone/20',
}

// Animated figures band; renders nothing when there are no real numbers to show
export default function StatBand({ stats, dark = false }: StatBandProps) {
  if (stats.length === 0) return null
  const labelColor = dark ? 'text-sand/70' : 'text-stone'

  return (
    <div className={dark ? 'bg-forest-light' : 'bg-sand-dark'}>
      <Container>
        <Stagger
          className={cn(
            'grid gap-y-2 py-6 sm:py-10 md:gap-y-0',
            columnClasses[Math.min(stats.length, 4)]
          )}
        >
          {stats.map((stat) => (
            <StaggerItem
              key={stat.label}
              className={cn(
                'flex flex-col items-center px-3 py-4 text-center sm:px-6',
                stats.length === 3 && 'last:col-span-2 md:last:col-span-1'
              )}
            >
              <span className="font-accent text-4xl leading-none text-sunset tabular-nums sm:text-5xl md:text-6xl">
                <CountUp
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  decimals={stat.decimals}
                />
              </span>
              <span className={`mt-2 text-xs font-semibold uppercase tracking-wider ${labelColor}`}>
                {stat.label}
              </span>
              {stat.description ? (
                <span className={`mt-2 hidden max-w-40 text-xs leading-relaxed sm:block ${labelColor}`}>
                  {stat.description}
                </span>
              ) : null}
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </div>
  )
}
