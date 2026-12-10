import type { Variants } from 'framer-motion'

export type RevealVariant =
  | 'up'
  | 'down'
  | 'left'
  | 'right'
  | 'fade'
  | 'scale'
  | 'blur'
  | 'mask'

export const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1]

const OFFSET = 32

const hiddenStates: Record<RevealVariant, Record<string, string | number>> = {
  up: { opacity: 0, y: OFFSET },
  down: { opacity: 0, y: -OFFSET },
  left: { opacity: 0, x: -OFFSET },
  right: { opacity: 0, x: OFFSET },
  fade: { opacity: 0 },
  scale: { opacity: 0, scale: 0.92 },
  blur: { opacity: 0, y: 16, filter: 'blur(12px)' },
  mask: { opacity: 0, clipPath: 'inset(100% 0% 0% 0% round 24px)', scale: 1.06 },
}

const shownStates: Record<RevealVariant, Record<string, string | number>> = {
  up: { opacity: 1, y: 0 },
  down: { opacity: 1, y: 0 },
  left: { opacity: 1, x: 0 },
  right: { opacity: 1, x: 0 },
  fade: { opacity: 1 },
  scale: { opacity: 1, scale: 1 },
  blur: { opacity: 1, y: 0, filter: 'blur(0px)' },
  mask: { opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 24px)', scale: 1 },
}

// Builds hidden/shown variants; with reduced motion only opacity animates
export function buildRevealVariants(
  variant: RevealVariant,
  reduce: boolean,
  duration: number,
  delay: number
): Variants {
  return {
    hidden: reduce ? { opacity: 0 } : hiddenStates[variant],
    shown: {
      ...(reduce ? { opacity: 1 } : shownStates[variant]),
      transition: { duration: reduce ? 0.01 : duration, delay, ease: EASE_OUT_EXPO },
    },
  }
}
