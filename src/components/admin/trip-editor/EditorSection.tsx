interface EditorSectionProps {
  id: string
  title: string
  description?: string
  children: React.ReactNode
}

export default function EditorSection({ id, title, description, children }: EditorSectionProps) {
  return (
    <section
      aria-labelledby={`${id}-heading`}
      className="space-y-5 rounded-3xl bg-white p-5 shadow-[0_8px_30px_rgba(26,36,33,0.08)] sm:p-6"
    >
      <div>
        <h2 id={`${id}-heading`} className="font-display text-xl font-bold text-forest">
          {title}
        </h2>
        {description && <p className="mt-1 text-sm text-stone">{description}</p>}
      </div>
      {children}
    </section>
  )
}
