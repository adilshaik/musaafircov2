import { useId } from 'react'
import Reveal from '@/components/motion/Reveal'

interface FormSectionProps {
  title: string
  description?: string
  /** Shows a numbered badge so the form reads as a sequence of steps. */
  step?: number
  children: React.ReactNode
}

export default function FormSection({ title, description, step, children }: FormSectionProps) {
  const headingId = useId()
  return (
    <Reveal variant="up" duration={0.6}>
      <section
        aria-labelledby={headingId}
        className="space-y-5 rounded-3xl bg-white p-5 shadow-soft sm:p-8"
      >
        <div className="flex items-start gap-3">
          {step !== undefined && (
            <span
              aria-hidden="true"
              className="flex size-9 shrink-0 items-center justify-center rounded-full bg-forest font-accent text-lg text-sand"
            >
              {step}
            </span>
          )}
          <div className="min-w-0">
            <h2 id={headingId} className="font-display text-xl font-bold text-forest sm:text-2xl">
              {title}
            </h2>
            {description && <p className="mt-1 text-base text-stone sm:text-sm">{description}</p>}
          </div>
        </div>
        {children}
      </section>
    </Reveal>
  )
}
