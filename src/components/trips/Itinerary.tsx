'use client'

import { useState } from 'react'
import { ChevronDown, Utensils, Home } from 'lucide-react'
import type { ItineraryDay } from '@/types/trip'
import { cn } from '@/lib/utils'

interface ItineraryProps {
  days: ItineraryDay[]
}

export default function Itinerary({ days }: ItineraryProps) {
  const [expanded, setExpanded] = useState<Set<number>>(new Set([1]))

  const toggle = (day: number) =>
    setExpanded((prev) => {
      const next = new Set(prev)
      if (next.has(day)) next.delete(day)
      else next.add(day)
      return next
    })

  return (
    <div className="space-y-3">
      {days.map((day) => {
        const isOpen = expanded.has(day.day)
        return (
          <div key={day.day} className="bg-white rounded-2xl overflow-hidden shadow-sm">
            <button
              onClick={() => toggle(day.day)}
              aria-expanded={isOpen}
              className="w-full flex items-center gap-4 p-5 text-left cursor-pointer hover:bg-sand/50 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-sunset/10 flex items-center justify-center shrink-0">
                <span className="font-accent text-sunset text-lg">{day.day}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-stone font-semibold uppercase tracking-wider mb-0.5">
                  Day {day.day}
                </p>
                <p className="font-semibold text-forest wrap-break-word">{day.title}</p>
              </div>
              <ChevronDown
                size={18}
                className={cn(
                  'shrink-0 text-stone transition-transform duration-300',
                  isOpen && 'rotate-180'
                )}
              />
            </button>

            <div
              className={cn(
                'grid transition-[grid-template-rows] duration-300',
                isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
              )}
            >
              <div className="min-h-0 overflow-hidden">
                <div className="space-y-4 border-t border-stone/10 px-5 pb-5">
                  <p className="pt-4 text-sm leading-relaxed text-stone whitespace-pre-line wrap-break-word">
                    {day.description}
                  </p>
                  {day.meals && day.meals.length > 0 && (
                    <p className="flex items-center gap-1.5 text-xs text-stone">
                      <Utensils size={12} />
                      {day.meals.join(' · ')}
                    </p>
                  )}
                  {day.stay && (
                    <p className="flex items-center gap-1.5 text-xs text-stone wrap-break-word">
                      <Home size={12} className="shrink-0" />
                      {day.stay}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
