import { motion } from 'framer-motion'
import { Link } from 'react-router'
import { reveal } from '../../lib/motion'
import Img from '../media/Img'
import CardCue from './CardCue'

/**
 * Completed-project card: just the cover image (all the words live on the
 * project page). Lifts on hover and opens the project.
 */
export default function ProjectCard({ project }) {
  const { slug, title, cover } = project

  return (
    <motion.article className="group" {...reveal()}>
      <Link to={`/work/${slug}`} aria-label={title} className="block focus-visible:outline-offset-8">
        <div className="relative aspect-[4/3] overflow-hidden bg-mist transition-[translate,box-shadow] duration-700 ease-out-expo group-hover:-translate-y-1.5 group-hover:shadow-[0_32px_60px_-32px_rgb(0_0_0/0.5)]">
          <Img
            src={cover.src}
            alt={cover.alt}
            width={cover.width}
            height={cover.height}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="h-full w-full object-cover duration-[1.2s] ease-out-expo group-hover:scale-[1.04]"
          />
          <CardCue />
        </div>
      </Link>
    </motion.article>
  )
}
