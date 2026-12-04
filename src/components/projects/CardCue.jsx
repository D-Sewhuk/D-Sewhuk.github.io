import { ArrowUpRight } from '../ui/Icons'

/** Small arrow in the corner of a picture-only card: appears on hover, always shown on touch. */
export default function CardCue() {
  return (
    <span
      aria-hidden="true"
      className="absolute bottom-3 right-3 flex size-11 translate-y-1 items-center justify-center rounded-full bg-paper/90 text-ink opacity-0 backdrop-blur transition-[opacity,translate] duration-500 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100 group-has-[:focus-visible]:translate-y-0 group-has-[:focus-visible]:opacity-100 touch:translate-y-0 touch:opacity-100 md:bottom-4 md:right-4"
    >
      <ArrowUpRight size={18} />
    </span>
  )
}
