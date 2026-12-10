'use client'

import { m } from 'framer-motion'
import { Fragment } from 'react'
import usePrefersReducedMotion from '@/components/motion/usePrefersReducedMotion'
import useScrollReveal from '@/components/motion/useScrollReveal'
import { EASE_OUT_EXPO } from '@/components/motion/revealVariants'
import { cn } from '@/lib/utils'

type SplitTag = 'h1' | 'h2' | 'h3' | 'h4' | 'p'

interface SplitTextProps {
  text: string
  as?: SplitTag
  by?: 'word' | 'char'
  delay?: number
  stagger?: number
  immediate?: boolean
  className?: string
}

const tags = { h1: m.h1, h2: m.h2, h3: m.h3, h4: m.h4, p: m.p }

// Static class names (Tailwind must see them literally): 70ms steps for the CSS-only immediate mode
const WORD_DELAYS = [
  '[animation-delay:0ms]', '[animation-delay:70ms]', '[animation-delay:140ms]', '[animation-delay:210ms]',
  '[animation-delay:280ms]', '[animation-delay:350ms]', '[animation-delay:420ms]', '[animation-delay:490ms]',
  '[animation-delay:560ms]', '[animation-delay:630ms]', '[animation-delay:700ms]', '[animation-delay:770ms]',
  '[animation-delay:840ms]', '[animation-delay:910ms]', '[animation-delay:980ms]', '[animation-delay:1050ms]',
  '[animation-delay:1120ms]', '[animation-delay:1190ms]', '[animation-delay:1260ms]', '[animation-delay:1330ms]',
  '[animation-delay:1400ms]', '[animation-delay:1470ms]', '[animation-delay:1540ms]', '[animation-delay:1610ms]',
]
const DELAY_STEP = 0.07

const maskClasses = 'inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom'

// Masked word-by-word heading reveal. `immediate` is pure CSS (visible in SSR, no JS, always per word);
// otherwise words animate when scrolled into view (also per char with by="char").
export default function SplitText({
  text,
  as = 'h2',
  by = 'word',
  delay = 0,
  stagger,
  immediate = false,
  className,
}: SplitTextProps) {
  const reduce = usePrefersReducedMotion()
  const Tag = tags[as]
  const { ref, state } = useScrollReveal<HTMLElement>(true)
  const step = stagger ?? (by === 'word' ? DELAY_STEP : 0.025)
  const words = text.split(' ')

  const unit = {
    hidden: reduce ? { opacity: 0 } : { y: '110%', opacity: 0 },
    shown: {
      y: 0,
      opacity: 1,
      transition: { duration: reduce ? 0.01 : 0.8, ease: EASE_OUT_EXPO },
    },
  }

  const container = {
    hidden: {},
    shown: { transition: { staggerChildren: reduce ? 0 : step, delayChildren: delay } },
  }

  if (immediate) {
    const offset = Math.round(delay / DELAY_STEP)
    return (
      <Tag aria-label={text} className={className}>
        {words.map((word, wi) => (
          <Fragment key={`${word}-${wi}`}>
            <span aria-hidden="true" className="inline-block whitespace-nowrap">
              <span className={maskClasses}>
                <span
                  className={cn(
                    'inline-block animate-split-rise',
                    WORD_DELAYS[Math.min(wi + offset, WORD_DELAYS.length - 1)]
                  )}
                >
                  {word}
                </span>
              </span>
            </span>
            {wi < words.length - 1 ? ' ' : null}
          </Fragment>
        ))}
      </Tag>
    )
  }

  return (
    <Tag
      ref={ref}
      aria-label={text}
      variants={container}
      initial={false}
      animate={state}
      className={className}
    >
      {words.map((word, wi) => (
        <Fragment key={`${word}-${wi}`}>
          <span aria-hidden="true" className="inline-block whitespace-nowrap">
            <span className={maskClasses}>
              {by === 'word' ? (
                <m.span variants={unit} className="inline-block will-change-transform">
                  {word}
                </m.span>
              ) : (
                Array.from(word).map((char, ci) => (
                  <m.span key={ci} variants={unit} className="inline-block will-change-transform">
                    {char}
                  </m.span>
                ))
              )}
            </span>
          </span>
          {wi < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </Tag>
  )
}
