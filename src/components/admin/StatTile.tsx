import CountUp from '@/components/motion/CountUp'

interface StatTileProps {
  label: string
  value: number
  prefix?: string
  decimals?: number
  hint?: string
}

export default function StatTile({ label, value, prefix, decimals, hint }: StatTileProps) {
  return (
    <div className="h-full rounded-3xl bg-white p-5 shadow-soft">
      <p className="text-xs font-semibold uppercase tracking-wider text-stone">{label}</p>
      <p className="mt-2 font-accent text-4xl text-forest">
        <CountUp value={value} prefix={prefix} decimals={decimals} duration={1.1} />
      </p>
      {hint && <p className="mt-1 text-xs text-stone">{hint}</p>}
    </div>
  )
}
