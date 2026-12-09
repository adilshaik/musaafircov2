import type { LucideIcon } from 'lucide-react'

interface TripSectionProps {
  title: string
  icon?: LucideIcon
  children: React.ReactNode
}

export default function TripSection({ title, icon: Icon, children }: TripSectionProps) {
  return (
    <section>
      <h2 className="mb-6 flex items-center gap-2 font-display text-2xl font-bold text-forest">
        {Icon && <Icon size={22} className="text-sunset" aria-hidden="true" />}
        {title}
      </h2>
      {children}
    </section>
  )
}
