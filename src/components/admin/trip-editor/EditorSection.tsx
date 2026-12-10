import SectionCard from '@/components/admin/SectionCard'

interface EditorSectionProps {
  id: string
  title: string
  description?: string
  children: React.ReactNode
}

export default function EditorSection({ id, title, description, children }: EditorSectionProps) {
  return (
    <section id={`section-${id}`} aria-labelledby={`${id}-heading`} className="scroll-mt-24">
      <SectionCard className="space-y-5">
        <div>
          <h2 id={`${id}-heading`} className="font-display text-xl font-bold text-forest">
            {title}
          </h2>
          {description && <p className="mt-1 text-sm text-stone">{description}</p>}
        </div>
        {children}
      </SectionCard>
    </section>
  )
}
