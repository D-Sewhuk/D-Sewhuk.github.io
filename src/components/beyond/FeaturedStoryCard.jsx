import { motion } from 'framer-motion'
import { Link } from 'react-router'
import { statsLine } from '../../lib/beyond'
import { reveal } from '../../lib/motion'
import Img from '../media/Img'
import { ArrowRight } from '../ui/Icons'

/** Wide card at the top of Beyond Design — opens the trip page. */
export default function FeaturedStoryCard({ story }) {
  const { slug, when, headline, summary, stats, cover } = story

  return (
    <motion.article className="group" {...reveal()}>
      <Link to={`/about/${slug}`} className="grid gap-6 md:grid-cols-12 md:items-end md:gap-8">
        <div className="relative aspect-[16/10] overflow-hidden bg-mist transition-[translate,box-shadow] duration-700 ease-out-expo group-hover:-translate-y-1.5 group-hover:shadow-[0_32px_60px_-32px_rgb(0_0_0/0.5)] md:col-span-8">
          <Img
            src={cover.src}
            alt={cover.alt}
            width={cover.width}
            height={cover.height}
            sizes="(min-width: 768px) 66vw, 100vw"
            className="h-full w-full object-cover duration-[1.2s] ease-out-expo group-hover:scale-[1.03]"
          />
          <span className="eyebrow absolute left-3 top-3 bg-paper/90 px-2.5 py-1 text-ink backdrop-blur md:left-4 md:top-4">
            Featured
          </span>
        </div>

        <div className="md:col-span-4 md:pb-1">
          <p className="eyebrow text-graphite">{when}</p>
          <h3 className="title text-heading mt-3 font-semibold">{headline}</h3>
          <p className="eyebrow mt-4 text-ink">{statsLine(stats)}</p>
          <p className="mt-4 max-w-[46ch] leading-relaxed text-graphite">{summary}</p>
          <span className="mt-6 inline-flex min-h-11 items-center gap-3 font-medium">
            <span
              aria-hidden="true"
              className="flex size-11 items-center justify-center rounded-full border border-ink transition-colors duration-300 group-hover:bg-ink group-hover:text-paper"
            >
              <ArrowRight size={18} />
            </span>
            See more
          </span>
        </div>
      </Link>
    </motion.article>
  )
}
