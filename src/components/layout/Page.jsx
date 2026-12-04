import { motion } from 'framer-motion'
import { EASE } from '../../lib/motion'

/** Wraps every route so pages fade/rise in and fade out on navigation. */
export default function Page({ children, className = '' }) {
  return (
    <motion.main
      id="main"
      tabIndex={-1}
      className={`outline-none ${className}`}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } }}
      exit={{ opacity: 0, y: -8, transition: { duration: 0.25, ease: 'easeIn' } }}
    >
      {children}
    </motion.main>
  )
}
