import { motion } from 'framer-motion'
import { reveal } from '../../lib/motion'
import Img from './Img'

/**
 * A large set of sketch pages as even tiles — two across on phones, up to
 * four on desktop. Each page sits whole on white and opens full size in the
 * lightbox, where it can be zoomed.
 */
export default function ImageGrid({ items = [], caption, onOpen }) {
  if (!items.length) return null

  return (
    <motion.figure {...reveal()}>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-4">
        {items.map((item) => (
          <li key={item.src}>
            <button
              type="button"
              onClick={() => onOpen(item)}
              aria-label={`Enlarge image: ${item.alt}`}
              className="group/tile block aspect-square w-full cursor-zoom-in bg-white p-2 ring-1 ring-line transition-[translate,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-[0_24px_40px_-28px_rgb(0_0_0/0.45)] focus-visible:-translate-y-1 md:p-3"
            >
              <Img
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                className="h-full w-full object-contain"
              />
            </button>
          </li>
        ))}
      </ul>
      {caption && <figcaption className="mt-3 text-sm text-graphite">{caption}</figcaption>}
    </motion.figure>
  )
}
