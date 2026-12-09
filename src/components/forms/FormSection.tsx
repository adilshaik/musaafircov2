import { useId } from 'react'

interface FormSectionProps {
  title: string
  description?: string
  children: React.ReactNode
}

export default function FormSection({ title, description, children }: FormSectionProps) {
  const headingId = useId()
  return (
    <section
      aria-labelledby={headingId}
      className="space-y-5 rounded-3xl bg-white p-6 shadow-[0_20px_60px_rgba(26,36,33,0.08)] sm:p-8"
    >
      <div>
        <h2 id={headingId} className="font-display text-2xl font-bold text-forest">
          {title}
        </h2>
        {description && <p className="mt-1 text-sm text-stone">{description}</p>}
      </div>
      {children}
    </section>
  )
}
