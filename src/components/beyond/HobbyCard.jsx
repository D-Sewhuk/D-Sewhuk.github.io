import { motion } from 'framer-motion'
import { reveal } from '../../lib/motion'
import Img from '../media/Img'
import { Expand } from '../ui/Icons'

/**
 * Photo, title and short caption. The photo opens in the lightbox.
 * With no image, an empty grey box holds the photo's place.
 */
export default function HobbyCard({ item, index, onOpen }) {
  const { title, caption, image, position } = item

  return (
    <motion.figure {...reveal(index * 0.06)}>
      {image ? (
        <button
          type="button"
          onClick={onOpen}
          className="group/fig relative block aspect-[4/5] w-full cursor-zoom-in overflow-hidden bg-mist"
          aria-label={`Enlarge photo: ${title}`}
        >
          <Img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            style={position ? { objectPosition: position } : undefined}
            className="h-full w-full object-cover duration-[1.2s] ease-out-expo group-hover/fig:scale-[1.03]"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-3 right-3 flex size-9 items-center justify-center rounded-full bg-paper/85 text-ink opacity-0 backdrop-blur transition-opacity duration-300 group-hover/fig:opacity-100 group-focus-visible/fig:opacity-100 touch:opacity-100"
          >
            <Expand size={15} />
          </span>
        </button>
      ) : (
        <div aria-hidden="true" className="aspect-[4/5] w-full bg-mist" />
      )}
      <figcaption className="mt-4">
        <h3 className="title text-lg font-semibold md:text-xl">{title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-graphite md:text-base">{caption}</p>
      </figcaption>
    </motion.figure>
  )
}
