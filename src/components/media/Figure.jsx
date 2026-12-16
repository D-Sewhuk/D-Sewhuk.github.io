import { motion } from 'framer-motion'
import { reveal } from '../../lib/motion'
import { Expand } from '../ui/Icons'
import Img from './Img'

/**
 * A captioned image that opens in the lightbox. Keeps its aspect ratio while loading.
 * Never taller than the screen: a tall one narrows and centres instead.
 * `frameClassName` replaces the frame's shape with classes; the photo's own
 * ratio is available to them as `--ar`.
 */
export default function Figure({ image, onOpen, ratio, priority = false, sizes, className = '', frameClassName }) {
  const natural = `${image.width} / ${image.height}`
  // Widest the frame can be while staying within --media-max-h tall.
  const fit = frameClassName ? undefined : { maxWidth: `calc(var(--media-max-h) * ${ratio ?? image.width / image.height})` }
  return (
    <motion.figure className={`${fit ? 'mx-auto w-full' : ''} ${className}`} style={fit} {...(priority ? {} : reveal())}>
      <button
        type="button"
        onClick={onOpen}
        className={`group/fig relative block w-full cursor-zoom-in overflow-hidden bg-mist ${frameClassName ?? ''}`}
        style={frameClassName ? { '--ar': natural } : { aspectRatio: ratio ? String(ratio) : natural }}
        aria-label={`Enlarge image: ${image.alt}`}
      >
        <Img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={sizes}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          className="h-full w-full object-cover duration-[1.2s] ease-out-expo group-hover/fig:scale-[1.015]"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-3 right-3 flex size-9 items-center justify-center rounded-full bg-paper/85 text-ink opacity-0 backdrop-blur transition-opacity duration-300 group-hover/fig:opacity-100 group-focus-visible/fig:opacity-100 touch:opacity-100"
        >
          <Expand size={15} />
        </span>
      </button>
      {image.caption && <figcaption className="mt-3 text-sm text-graphite">{image.caption}</figcaption>}
    </motion.figure>
  )
}
