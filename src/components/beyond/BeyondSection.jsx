import { beyond } from '../../data/beyond'
import { useLightbox } from '../media/LightboxProvider'
import SectionHeader from '../projects/SectionHeader'
import FeaturedStoryCard from './FeaturedStoryCard'
import HobbyCard from './HobbyCard'

/** Personal section at the end of the About page, just above the contact footer. */
export default function BeyondSection() {
  const { open } = useLightbox()
  const { title, intro, featured, items } = beyond
  // Only cards with a photo go into the lightbox; cards without one show a grey box.
  const withPhotos = items.filter((item) => item.image)
  const photos = withPhotos.map((item) => ({ ...item.image, caption: item.title }))

  return (
    <section
      id="beyond"
      aria-labelledby="beyond-heading"
      className="shell mt-24 scroll-mt-16 pb-24 md:mt-36 md:scroll-mt-20 md:pb-40"
    >
      <SectionHeader id="beyond-heading" title={title} count={items.length + (featured ? 1 : 0)}>
        {intro}
      </SectionHeader>

      {featured && <FeaturedStoryCard story={featured} />}

      {items.length > 0 && (
        <ul className="mt-16 grid gap-x-6 gap-y-12 sm:grid-cols-2 md:mt-24 lg:grid-cols-4 lg:gap-x-8">
          {items.map((item, i) => (
            <li key={item.title}>
              <HobbyCard item={item} index={i} onOpen={() => open(photos, withPhotos.indexOf(item))} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
