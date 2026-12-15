import { motion, useReducedMotion } from 'framer-motion'
import { useId, useState } from 'react'
import { EASE, reveal } from '../../lib/motion'
import { Plus } from '../ui/Icons'
import Img from './Img'
import { useLightbox } from './LightboxProvider'

/**
 * A multi-page document (a tech pack, a spec sheet) kept out of the way:
 * closed, it's one labelled row; open, its pages show as thumbnails that
 * open full size in the lightbox, where they can be zoomed and paged
 * through on their own. The pages only load once it's first opened.
 */
export default function DocumentPages({ title = 'Document', description, pages = [] }) {
  const [open, setOpen] = useState(false)
  const [opened, setOpened] = useState(false)
  const reduceMotion = useReducedMotion()
  const { open: openLightbox } = useLightbox()
  const panelId = useId()

  if (!pages.length) return null

  const toggle = () => {
    setOpened(true)
    setOpen((o) => !o)
  }

  return (
    <motion.div {...reveal()} className="mt-6 md:mt-10">
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-controls={panelId}
        className="group/doc flex min-h-14 w-full items-center justify-between gap-6 border-y border-line py-4 text-left"
      >
        <span className="min-w-0">
          <span className="flex items-baseline gap-3">
            <span className="eyebrow text-ink">{title}</span>
            <span className="eyebrow text-graphite">
              {pages.length} {pages.length === 1 ? 'page' : 'pages'}
            </span>
          </span>
          {description && <span className="mt-1.5 block text-sm text-graphite">{description}</span>}
        </span>
        <span className="flex shrink-0 items-center gap-2 text-sm text-graphite transition-colors duration-300 group-hover/doc:text-ink">
          {open ? 'Hide' : 'View'}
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
        {opened && (
          <ol className="grid grid-cols-2 gap-x-3 gap-y-6 border-b border-line py-6 sm:grid-cols-3 md:gap-x-4 md:py-8 lg:grid-cols-4">
            {pages.map((page, i) => (
              <li key={page.src}>
                <button
                  type="button"
                  onClick={() => openLightbox(pages, i)}
                  aria-label={`Enlarge page ${i + 1}: ${page.caption ?? page.alt}`}
                  className="group/page block w-full cursor-zoom-in bg-white ring-1 ring-line transition-[translate,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-[0_24px_40px_-28px_rgb(0_0_0/0.45)] focus-visible:-translate-y-1"
                  style={{ aspectRatio: `${page.width} / ${page.height}` }}
                >
                  <Img
                    src={page.src}
                    alt={page.alt}
                    width={page.width}
                    height={page.height}
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                    className="h-full w-full object-contain"
                  />
                </button>
                <p className="mt-2 flex gap-2 text-xs text-graphite md:text-sm">
                  <span className="tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-ink">{page.caption}</span>
                </p>
              </li>
            ))}
          </ol>
        )}
      </motion.div>
    </motion.div>
  )
}
