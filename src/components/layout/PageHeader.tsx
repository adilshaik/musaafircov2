import Container from '@/components/layout/Container'

interface PageHeaderProps {
  label: string
  title: string
  description?: string
}

export default function PageHeader({ label, title, description }: PageHeaderProps) {
  return (
    <div className="bg-forest pt-28 pb-12">
      <Container>
        <p className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.25em] text-sunset">
          {label}
        </p>
        <h1 className="font-display text-3xl font-bold text-sand md:text-5xl">{title}</h1>
        {description && <p className="mt-3 max-w-xl text-sand/60">{description}</p>}
      </Container>
    </div>
  )
}
