'use client'

import { useState, type FormEvent } from 'react'
import { CheckCircle2, Send } from 'lucide-react'
import Container from '@/components/layout/Container'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Reveal from '@/components/motion/Reveal'

export default function NewsletterCTA() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!email) return
    setSubmitted(true)
  }

  return (
    <section className="bg-sand-dark py-section">
      <Container>
        <Reveal variant="scale" duration={1}>
          <div className="relative isolate overflow-hidden rounded-3xl bg-forest px-5 py-10 text-center shadow-lift sm:px-12 sm:py-16">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
              <div className="absolute -right-16 -top-16 size-64 animate-float rounded-full bg-sunset/30 blur-3xl" />
              <div className="absolute -bottom-20 -left-12 size-64 animate-float rounded-full bg-sky/15 blur-3xl [animation-delay:-3s]" />
            </div>

            <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-sunset">
              Stay in the loop
            </p>
            <h2 className="mx-auto max-w-2xl font-display text-fluid-h2 font-bold text-sand">
              New trips land in your inbox first.
            </h2>
            <p className="mx-auto mb-8 mt-4 max-w-md text-base text-sand/75 sm:text-lg">
              No spam. Just trip announcements, early-bird slots, and the occasional campfire story.
            </p>

            {submitted ? (
              <Reveal variant="scale" duration={0.5}>
                <p
                  role="status"
                  className="inline-flex items-center gap-2 rounded-full bg-sand px-6 py-3 font-semibold text-forest"
                >
                  <CheckCircle2 size={20} aria-hidden="true" className="text-sunset-dark" />
                  You&rsquo;re on the list!
                </p>
              </Reveal>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mx-auto flex max-w-lg flex-col gap-3 sm:flex-row sm:items-start"
              >
                <div className="flex-1 text-left">
                  <Input
                    type="email"
                    name="email"
                    aria-label="Email address"
                    placeholder="your@email.com"
                    autoComplete="email"
                    inputMode="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full sm:w-auto"
                  trailingIcon={<Send size={18} aria-hidden="true" />}
                >
                  Subscribe
                </Button>
              </form>
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
