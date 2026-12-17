import { motion } from 'framer-motion'
import { useEffect } from 'react'
import { pageTitle } from '../../lib/meta'
import { EASE } from '../../lib/motion'

/**
 * Wraps every route so pages fade/rise in and fade out on navigation.
 * `title` names the page in the browser tab ("About — Deven Sewhuk");
 * leave it out on the homepage.
 */
export default function Page({ children, className = '', title }) {
  useEffect(() => {
    document.title = pageTitle(title)
  }, [title])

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
