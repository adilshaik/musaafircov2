interface StatTileProps {
  label: string
  value: string
  hint?: string
}

export default function StatTile({ label, value, hint }: StatTileProps) {
  return (
    <div className="rounded-3xl bg-white p-5 shadow-[0_8px_30px_rgba(26,36,33,0.08)]">
      <p className="text-xs font-semibold uppercase tracking-wider text-stone">{label}</p>
      <p className="mt-2 font-accent text-4xl text-forest">{value}</p>
      {hint && <p className="mt-1 text-xs text-stone">{hint}</p>}
    </div>
  )
}
