// Shared motion tokens so every animation feels like the same system.

export const EASE = [0.16, 1, 0.3, 1]

export const SPRING = { type: 'spring', stiffness: 380, damping: 38, mass: 0.9 }

/** Fade-and-rise as an element scrolls into view. */
export const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '0px 0px -10% 0px' },
  transition: { duration: 0.9, ease: EASE, delay },
})
