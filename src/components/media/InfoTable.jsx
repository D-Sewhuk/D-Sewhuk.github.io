import { motion, useReducedMotion } from 'framer-motion'
import { useId, useState } from 'react'
import { EASE, reveal } from '../../lib/motion'
import { Plus } from '../ui/Icons'

/**
 * A quiet, collapsible table — a parts list or spec sheet tucked in next to
 * the images it explains. Closed, it's one labelled row; open, each entry
 * shows a name and a short description. Lines up with the section's text.
 */
export default function InfoTable({ title = 'Details', rows = [] }) {
  const [open, setOpen] = useState(false)
  const reduceMotion = useReducedMotion()
  const panelId = useId()

  if (!rows.length) return null

  return (
    <motion.div {...reveal()} className="my-6 md:my-10 md:grid md:grid-cols-12 md:gap-8">
      <div className="md:col-span-8 md:col-start-5 lg:col-span-7 lg:col-start-5">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={panelId}
          className="group/table flex min-h-14 w-full items-center justify-between gap-6 border-y border-line py-4 text-left"
        >
          <span className="flex items-baseline gap-3">
            <span className="eyebrow text-ink">{title}</span>
            <span className="eyebrow text-graphite">{rows.length}</span>
          </span>
          <span className="flex items-center gap-2 text-sm text-graphite transition-colors duration-300 group-hover/table:text-ink">
            {open ? 'Hide' : 'Show all'}
            <Plus size={16} className={`transition-transform duration-300 ${open ? 'rotate-45' : ''}`} />
          </span>
        </button>

        <motion.div
          id={panelId}
          initial={false}
          animate={open ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.5, ease: EASE }}
          className="overflow-hidden"
          inert={!open}
        >
          <dl className="divide-y divide-line border-b border-line">
            {rows.map((row) => (
              <div key={row.label} className="grid gap-1.5 py-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-4">
                <dt className="eyebrow pt-0.5 text-graphite">{row.label}</dt>
                <dd className="text-sm leading-relaxed text-ink md:text-base">{row.value}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </motion.div>
  )
}
