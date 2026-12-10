import type { ReactNode } from 'react'
import { ArrowRight, Mail, MessageCircle } from 'lucide-react'
import Container from '@/components/layout/Container'
import Button from '@/components/ui/Button'
import Reveal from '@/components/motion/Reveal'
import SplitText from '@/components/motion/SplitText'
import { cn } from '@/lib/utils'

interface CTABandProps {
  heading: string
  body: string
  primaryLabel: string
  primaryHref?: string
  primaryOnClick?: () => void
  secondaryLabel?: string
  secondaryHref?: string
  dark?: boolean
}

function externalProps(href: string) {
  return href.startsWith('http')
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : {}
}

function SecondaryIcon({ href }: { href: string }): ReactNode {
  const Icon = href.startsWith('mailto:') ? Mail : MessageCircle
  return <Icon size={18} aria-hidden="true" />
}

// Full-bleed call-to-action with floating gradient glows (transform-only motion)
export default function CTABand({
  heading,
  body,
  primaryLabel,
  primaryHref,
  primaryOnClick,
  secondaryLabel,
  secondaryHref,
  dark = true,
}: CTABandProps) {
  const arrow = <ArrowRight size={18} aria-hidden="true" />

  return (
    <div className={cn('relative isolate overflow-hidden', dark ? 'bg-forest' : 'bg-sand-dark')}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-24 top-0 size-72 animate-float rounded-full bg-sunset/25 blur-3xl md:size-[26rem]" />
        <div className="absolute -right-20 bottom-0 size-64 animate-float rounded-full bg-sky/15 blur-3xl [animation-delay:-3.5s] md:size-96" />
        <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-black/10" />
      </div>
      <Container className="py-section text-center">
        <SplitText
          text={heading}
          className={cn(
            'font-display text-fluid-h2 font-bold',
            dark ? 'text-sand' : 'text-forest'
          )}
        />
        <Reveal delay={0.15}>
          <p
            className={cn(
              'mx-auto mt-4 max-w-xl text-fluid-lead',
              dark ? 'text-sand/75' : 'text-forest/70'
            )}
          >
            {body}
          </p>
        </Reveal>
        <Reveal delay={0.3} className="mt-8 flex flex-col flex-wrap justify-center gap-3 sm:flex-row sm:gap-4">
          {primaryOnClick ? (
            <Button size="lg" onClick={primaryOnClick} trailingIcon={arrow}>
              {primaryLabel}
            </Button>
          ) : primaryHref ? (
            <Button size="lg" href={primaryHref} trailingIcon={arrow} {...externalProps(primaryHref)}>
              {primaryLabel}
            </Button>
          ) : null}
          {secondaryLabel && secondaryHref && (
            <Button
              size="lg"
              href={secondaryHref}
              variant={dark ? 'outlineLight' : 'outline'}
              leadingIcon={<SecondaryIcon href={secondaryHref} />}
              {...externalProps(secondaryHref)}
            >
              {secondaryLabel}
            </Button>
          )}
        </Reveal>
      </Container>
    </div>
  )
}
