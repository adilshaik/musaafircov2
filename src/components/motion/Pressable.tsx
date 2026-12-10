'use client'

import { m, type HTMLMotionProps } from 'framer-motion'

interface PressableProps extends HTMLMotionProps<'div'> {
  lift?: boolean
}

// Gives a custom tappable card a springy press (and optional hover lift); put the link/button inside
export default function Pressable({ lift = false, children, ...props }: PressableProps) {
  return (
    <m.div
      whileTap={{ scale: 0.97 }}
      whileHover={lift ? { y: -4 } : undefined}
      transition={{ type: 'spring', stiffness: 420, damping: 28 }}
      {...props}
    >
      {children}
    </m.div>
  )
}
