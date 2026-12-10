'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { CheckCircle2, ChevronDown, Send } from 'lucide-react'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Textarea from '@/components/ui/Textarea'
import { submitContactForm } from '@/lib/api'

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Enter a valid email address'),
  phone: z.string().optional(),
  message: z.string().min(10, 'Tell us a bit more (at least 10 characters)'),
  destination: z.string().optional(),
  groupSize: z.string().optional(),
  budget: z.string().optional(),
})

type FormData = z.infer<typeof schema>

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  const onSubmit = async (data: FormData) => {
    setSubmitError(false)
    try {
      await submitContactForm(data)
      setSubmitted(true)
    } catch {
      setSubmitError(true)
    }
  }

  if (submitted) {
    return (
      <div role="status" className="flex flex-col items-center rounded-3xl bg-white px-6 py-14 text-center shadow-soft">
        <span className="mb-6 flex size-16 items-center justify-center rounded-full bg-sunset/10 text-sunset-dark">
          <CheckCircle2 size={34} aria-hidden="true" />
        </span>
        <h2 className="mb-3 font-display text-fluid-h3 font-bold text-forest">Message received!</h2>
        <p className="max-w-sm text-base text-stone">
          We&rsquo;ll get back to you within 24 hours. In the meantime, browse our{' '}
          <Link href="/trips" className="font-semibold text-sunset-dark underline underline-offset-4">
            upcoming trips
          </Link>
          .
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5 rounded-3xl bg-white p-5 shadow-soft sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          label="Your name"
          placeholder="Priya Sharma"
          autoComplete="name"
          error={errors.name?.message}
          {...register('name')}
        />
        <Input
          label="Email"
          type="email"
          placeholder="priya@email.com"
          autoComplete="email"
          inputMode="email"
          error={errors.email?.message}
          {...register('email')}
        />
      </div>

      <Input
        label="Phone (optional)"
        type="tel"
        placeholder="+91 98765 43210"
        autoComplete="tel"
        inputMode="tel"
        {...register('phone')}
      />

      <Textarea
        label="Message"
        placeholder="Tell us about your trip plans, questions, or anything else..."
        error={errors.message?.message}
        {...register('message')}
      />

      <details className="group rounded-2xl border border-stone/20 open:bg-sand">
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 rounded-2xl px-4 font-semibold text-forest focus-ring [&::-webkit-details-marker]:hidden">
          Planning a custom trip? (optional)
          <ChevronDown
            size={20}
            aria-hidden="true"
            className="shrink-0 transition-transform duration-300 group-open:rotate-180"
          />
        </summary>
        <div className="grid gap-5 px-4 pb-5 pt-2 sm:grid-cols-3">
          <Input label="Destination" placeholder="Spiti Valley" {...register('destination')} />
          <Input
            label="Group size"
            type="number"
            inputMode="numeric"
            placeholder="6"
            {...register('groupSize')}
          />
          <Input label="Budget (per person)" placeholder="₹15,000" {...register('budget')} />
        </div>
      </details>

      {submitError && (
        <p role="alert" className="text-sm font-semibold text-red-600">
          Something went wrong sending your message. Please try again or reach us on WhatsApp.
        </p>
      )}

      <Button
        type="submit"
        size="lg"
        loading={isSubmitting}
        className="w-full sm:w-auto"
        trailingIcon={<Send size={18} aria-hidden="true" />}
      >
        {isSubmitting ? 'Sending...' : 'Send message'}
      </Button>
    </form>
  )
}
