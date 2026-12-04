import { motion, useReducedMotion, useSpring } from 'framer-motion'
import { useRef } from 'react'

const SPRING = { stiffness: 260, damping: 18, mass: 0.4 }

/**
 * Pulls its child gently toward the mouse pointer. Mouse only — touch and
 * reduced-motion users get a normal, static button.
 */
export default function Magnetic({ children, strength = 0.3, className = '' }) {
  const ref = useRef(null)
  const reduceMotion = useReducedMotion()
  const x = useSpring(0, SPRING)
  const y = useSpring(0, SPRING)

  const onPointerMove = (e) => {
    if (reduceMotion || e.pointerType !== 'mouse' || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }

  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.span
      ref={ref}
      className={`inline-flex ${className}`}
      style={{ x, y }}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
    >
      {children}
    </motion.span>
  )
}
