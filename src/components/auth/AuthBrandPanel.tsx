import { ShieldCheck, Users, Wallet } from 'lucide-react'
import Reveal from '@/components/motion/Reveal'
import SplitText from '@/components/motion/SplitText'
import Stagger from '@/components/motion/Stagger'
import StaggerItem from '@/components/motion/StaggerItem'

const perks = [
  { icon: ShieldCheck, title: 'Safety first', text: 'Trained guides and vetted routes on every trip.' },
  { icon: Users, title: 'Travel together', text: 'Small, friendly groups. Solo travellers welcome.' },
  { icon: Wallet, title: 'Honest pricing', text: 'See the full price before you pay. No surprises.' },
]

// Dark brand side of the sign-in screen: compact header on phones, full panel with perks from lg: up
export default function AuthBrandPanel() {
  return (
    <div className="relative overflow-hidden bg-forest px-gutter pt-28 pb-16 lg:flex lg:items-center lg:px-16 lg:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-24 -top-24 size-72 animate-float rounded-full bg-sunset/25 blur-3xl lg:size-[30rem]" />
        <div className="absolute -bottom-32 -left-20 size-64 animate-float rounded-full bg-sky/15 blur-3xl [animation-delay:-3s] lg:size-[26rem]" />
      </div>
      <div className="relative max-w-lg">
        <Reveal variant="fade">
          <p className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.25em] text-sunset">
            Welcome, Musaafir
          </p>
        </Reveal>
        <SplitText
          as="h1"
          text="Your next safar starts here."
          immediate
          className="font-display text-fluid-h1 font-bold text-sand"
        />
        <Reveal delay={0.25}>
          <p className="mt-4 max-w-md text-fluid-lead text-sand/70">
            Sign in to book trips and keep track of your adventures with us.
          </p>
        </Reveal>
        <Stagger as="ul" delay={0.4} className="mt-10 hidden space-y-5 lg:block">
          {perks.map((perk) => (
            <StaggerItem key={perk.title} as="li" className="flex items-start gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-sunset ring-1 ring-white/10">
                <perk.icon size={20} aria-hidden="true" />
              </span>
              <span>
                <span className="block font-semibold text-sand">{perk.title}</span>
                <span className="block text-base text-sand/60">{perk.text}</span>
              </span>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </div>
  )
}
