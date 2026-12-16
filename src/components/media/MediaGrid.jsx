import { motion } from 'framer-motion'
import { groupMedia } from '../../lib/projects'
import { reveal } from '../../lib/motion'
import BeforeAfterSlider from './BeforeAfterSlider'
import DocumentPages from './DocumentPages'
import Figure from './Figure'
import ImageGrid from './ImageGrid'
import ImageRow from './ImageRow'
import ImageSequence from './ImageSequence'
import InfoTable from './InfoTable'
import Slideshow from './Slideshow'

const HALF = '(min-width: 768px) 50vw, 100vw'
const FULL = '100vw'

/**
 * Lays out a section's media: portrait images pair up side by side on
 * desktop, landscape images, before/after sliders and sketch grids run full
 * width, `span: 'bleed'` images run almost edge to edge, `row`s stay side by side,
 * `sequence`s show numbered panels in order,
 * and everything else stacks into one column on phones.
 */
export default function MediaGrid({ media, onOpen, className = '' }) {
  const rows = groupMedia(media)
  if (!rows.length) return null

  return (
    <div className={`flex flex-col gap-4 md:gap-6 ${className}`}>
      {rows.map((row, i) => {
        if (row.kind === 'pair') {
          // Both frames take the narrower photo's shape so the row lines up.
          const ratio = Math.min(...row.items.map((item) => item.width / item.height))
          return (
            <div key={i} className="grid gap-4 md:grid-cols-2 md:gap-6">
              {row.items.map((item) => (
                <Figure key={item.src} image={item} ratio={ratio} sizes={HALF} onOpen={() => onOpen(item)} />
              ))}
            </div>
          )
        }

        const [item] = row.items
        if (row.kind === 'single-half') {
          return (
            <div key={i} className="md:ml-auto md:w-[calc(50%-0.75rem)]">
              <Figure image={item} sizes={HALF} onOpen={() => onOpen(item)} />
            </div>
          )
        }

        if (item.type === 'slideshow') {
          return <Slideshow key={i} items={item.items} caption={item.caption} onOpen={onOpen} />
        }

        if (item.type === 'table') {
          return <InfoTable key={i} title={item.title} rows={item.rows} />
        }

        if (item.type === 'document') {
          return <DocumentPages key={i} title={item.title} description={item.description} pages={item.pages} />
        }

        if (item.type === 'grid') {
          return <ImageGrid key={i} items={item.items} caption={item.caption} onOpen={onOpen} />
        }

        if (item.type === 'row') {
          return <ImageRow key={i} items={item.items} caption={item.caption} onOpen={onOpen} />
        }

        if (item.type === 'sequence') {
          return <ImageSequence key={i} items={item.items} caption={item.caption} onOpen={onOpen} />
        }

        if (item.span === 'bleed') {
          // Almost edge to edge; a square crop of the centre on phones, where a wide
          // frame would leave the subject tiny.
          return (
            <Figure
              key={i}
              image={item}
              sizes={FULL}
              onOpen={() => onOpen(item)}
              className="bleed"
              frameClassName="aspect-square md:aspect-[var(--ar)]"
            />
          )
        }

        if (item.type === 'compare') {
          return (
            <motion.div key={i} {...reveal()}>
              <BeforeAfterSlider {...item} onExpand={() => onOpen(item.before)} />
            </motion.div>
          )
        }

        return <Figure key={i} image={item} sizes={FULL} onOpen={() => onOpen(item)} />
      })}
    </div>
  )
}
