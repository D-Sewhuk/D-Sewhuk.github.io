import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { Link, useLocation } from 'react-router'
import { beyond } from '../../data/beyond'
import { site } from '../../data/site'
import { useFocusTrap } from '../../hooks/useFocusTrap'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { EASE, SPRING } from '../../lib/motion'
import { ArrowUpRight, Close, Download } from '../ui/Icons'

const LINKS = [
  { to: '/#work', label: 'Work' },
  { to: '/about', label: 'About' },
  { to: '/about#beyond', label: beyond.title },
]

/** Slide-out menu for phones and small tablets. Swipe right, tap outside or press Esc to close. */
export default function MobileMenu({ open, onClose }) {
  const panelRef = useRef(null)
  const location = useLocation()

  useLockBodyScroll(open)
  useFocusTrap(panelRef, open, onClose)

  // Close after navigating, or if the viewport grows past the mobile breakpoint.
  useEffect(() => {
    onClose()
  }, [location.key, onClose])

  useEffect(() => {
    if (!open) return
    const query = window.matchMedia('(min-width: 768px)')
    const onChange = (e) => e.matches && onClose()
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [open, onClose])

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 md:hidden">
          <motion.div
            className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            ref={panelRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="absolute inset-y-0 right-0 flex w-[min(88vw,420px)] flex-col overflow-y-auto bg-ink text-paper"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={SPRING}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={{ left: 0, right: 0.8 }}
            onDragEnd={(_, info) => {
              if (info.offset.x > 80 || info.velocity.x > 500) onClose()
            }}
          >
            <div className="flex h-16 shrink-0 items-center justify-between px-5">
              <span className="eyebrow text-ash">Menu</span>
              <button
                type="button"
                data-autofocus
                onClick={onClose}
                className="-mr-2.5 flex size-11 items-center justify-center"
                aria-label="Close menu"
              >
                <Close size={22} />
              </button>
            </div>

            <nav aria-label="Mobile" className="px-5 pt-6">
              <ul className="border-t border-white/10">
                {LINKS.map((link, i) => (
                  <motion.li
                    key={link.to}
                    className="border-b border-white/10"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, ease: EASE, delay: 0.12 + i * 0.06 }}
                  >
                    <Link to={link.to} className="flex items-baseline justify-between py-5" onClick={onClose}>
                      <span className="text-[2.5rem] font-medium leading-none tracking-tight">{link.label}</span>
                      <span className="eyebrow text-ash">0{i + 1}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <motion.div
              className="mt-auto space-y-3 px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-10"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.28 }}
            >
              <a
                href={site.resume.href}
                download={site.resume.fileName}
                className="flex items-center justify-between border border-white/15 px-4 py-4"
              >
                <span>
                  <span className="block font-medium">Download résumé</span>
                  <span className="eyebrow mt-1 block text-ash">PDF · Updated {site.resume.updated}</span>
                </span>
                <Download size={20} />
              </a>
              <a href={`mailto:${site.email}`} className="btn btn-light w-full justify-between">
                {site.email}
                <ArrowUpRight size={18} />
              </a>
              <p className="eyebrow pt-4 text-ash">{site.availability}</p>
            </motion.div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
