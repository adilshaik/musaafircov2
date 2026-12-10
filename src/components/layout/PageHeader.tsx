import Container from '@/components/layout/Container'
import Reveal from '@/components/motion/Reveal'
import SplitText from '@/components/motion/SplitText'

interface PageHeaderProps {
  label: string
  title: string
  description?: string
}

// Dark page intro with drifting gradient glows, masked title reveal and fluid type
export default function PageHeader({ label, title, description }: PageHeaderProps) {
  return (
    <div className="relative overflow-hidden bg-forest pt-32 pb-12 md:pt-36 md:pb-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-24 -top-24 size-72 animate-float rounded-full bg-sunset/20 blur-3xl md:size-[28rem]" />
        <div className="absolute -bottom-32 -left-16 size-64 animate-float rounded-full bg-sky/10 blur-3xl [animation-delay:-3s] md:size-96" />
      </div>
      <Container className="relative">
        <Reveal variant="fade">
          <p className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.25em] text-sunset">
            {label}
          </p>
        </Reveal>
        <SplitText
          as="h1"
          text={title}
          immediate
          className="font-display text-fluid-h1 font-bold text-sand"
        />
        {description && (
          <Reveal delay={0.25}>
            <p className="mt-4 max-w-xl text-fluid-lead text-sand/70">{description}</p>
          </Reveal>
        )}
      </Container>
    </div>
  )
}
