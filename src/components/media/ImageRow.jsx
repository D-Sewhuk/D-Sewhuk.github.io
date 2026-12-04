import Figure from './Figure'

/**
 * A few photos side by side at the same height, each shown whole: wider
 * photos get more of the row. Each one opens full size in the lightbox.
 */
export default function ImageRow({ items = [], caption, onOpen }) {
  if (!items.length) return null

  return (
    <div>
      <div className="flex items-start gap-3 md:gap-6">
        {items.map((item) => (
          <div key={item.src} className="min-w-0" style={{ flex: `${item.width / item.height} 1 0%` }}>
            <Figure image={item} sizes="(min-width: 768px) 50vw, 60vw" onOpen={() => onOpen(item)} />
          </div>
        ))}
      </div>
      {caption && <p className="mt-3 text-sm text-graphite">{caption}</p>}
    </div>
  )
}
