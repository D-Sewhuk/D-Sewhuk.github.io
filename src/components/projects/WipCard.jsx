import { motion } from 'framer-motion'
import { Link } from 'react-router'
import { reveal } from '../../lib/motion'
import Img from '../media/Img'
import CardCue from './CardCue'

function CropMarks() {
  const corner = 'absolute size-4 border-paper/70 transition-[translate] duration-500 ease-out-expo'
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-3">
      <span className={`${corner} left-0 top-0 border-l border-t group-hover:-translate-x-1 group-hover:-translate-y-1`} />
      <span className={`${corner} right-0 top-0 border-r border-t group-hover:-translate-y-1 group-hover:translate-x-1`} />
      <span className={`${corner} bottom-0 left-0 border-b border-l group-hover:-translate-x-1 group-hover:translate-y-1`} />
      <span className={`${corner} bottom-0 right-0 border-b border-r group-hover:translate-x-1 group-hover:translate-y-1`} />
    </span>
  )
}

/**
 * Wireframe-style, picture-only card for ongoing work on a dark surface.
 * Status, progress and description live on the project page.
 */
export default function WipCard({ project, index }) {
  const { slug, title, cover } = project

  return (
    <motion.article className="group" {...reveal(index * 0.08)}>
      <Link
        to={`/work/${slug}`}
        aria-label={`${title} (work in progress)`}
        className="bg-blueprint block border border-dashed border-white/20 p-3 transition-colors duration-500 hover:border-white/45 md:p-4"
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-ink-3">
          <Img
            src={cover.src}
            alt={cover.alt}
            width={cover.width}
            height={cover.height}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="h-full w-full object-cover opacity-75 grayscale duration-700 ease-out-expo group-hover:scale-[1.02] group-hover:opacity-95"
          />
          <CropMarks />
          <CardCue />
        </div>
      </Link>
    </motion.article>
  )
}
