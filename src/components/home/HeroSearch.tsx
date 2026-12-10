'use client'

import { useRouter } from 'next/navigation'
import { useState, type FormEvent } from 'react'
import { Search } from 'lucide-react'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'

// Trip finder: stacked full-width field and button on phones, one row from sm
export default function HeroSearch() {
  const router = useRouter()
  const [destination, setDestination] = useState('')

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const query = destination.trim()
    router.push(query ? `/trips?search=${encodeURIComponent(query)}` : '/trips')
  }

  return (
    <form
      role="search"
      aria-label="Find a trip"
      onSubmit={handleSubmit}
      className="glass mx-auto grid max-w-3xl gap-3 rounded-3xl p-4 text-left shadow-lift sm:grid-cols-[1fr_auto] sm:items-end md:p-5"
    >
      <Input
        label="Destination"
        name="destination"
        placeholder="Spiti, Goa, Kedarkantha…"
        autoComplete="off"
        enterKeyHint="search"
        value={destination}
        onChange={(event) => setDestination(event.target.value)}
      />
      <Button type="submit" size="md" leadingIcon={<Search size={18} aria-hidden="true" />}>
        Find my batch
      </Button>
    </form>
  )
}
