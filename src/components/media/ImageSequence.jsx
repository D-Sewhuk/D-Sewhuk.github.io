import { pad } from '../../lib/projects'
import Figure from './Figure'

/**
 * Photos that tell a story in order, as equal panels: two across on phones,
 * three on larger screens, read left to right. Each panel is numbered, with
 * its own caption beside the number if it has one, and opens in the lightbox.
 */
export default function ImageSequence({ items = [], caption, onOpen }) {
  if (!items.length) return null
  // Every panel takes the narrowest photo's shape so the rows line up.
  const ratio = Math.min(...items.map((item) => item.width / item.height))

  return (
    <figure>
      <ol className="grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-3 md:gap-x-6 md:gap-y-10">
        {items.map((item, i) => (
          <li key={item.src}>
            <Figure
              image={{ ...item, caption: undefined }}
              ratio={ratio}
              sizes="(min-width: 768px) 33vw, 50vw"
              onOpen={() => onOpen(item)}
            />
            <p className="mt-3 flex gap-3 text-sm">
              <span className="eyebrow pt-0.5 text-graphite">{pad(i + 1)}</span>
              {item.caption && <span className="text-steel">{item.caption}</span>}
            </p>
          </li>
        ))}
      </ol>
      {caption && <figcaption className="mt-4 text-sm text-graphite">{caption}</figcaption>}
    </figure>
  )
}
