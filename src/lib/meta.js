// Each page's title, description and share picture. The browser tab uses the
// title; at build time scripts/prerender.mjs bakes all three into a separate
// HTML file per page, so a link shared on LinkedIn, in a text or on Google
// shows that page's own preview.
import { beyond } from '../data/beyond'
import { projects } from '../data/projects'
import { site } from '../data/site'

/** "Tech Backpack — Deven Sewhuk"; the homepage gets the portfolio title. */
export const pageTitle = (name) => (name ? `${name} — ${site.name}` : `${site.name} — Industrial Design Portfolio`)

/** Every page with its own address: path, title, description and share image. */
export function sharedPages() {
  const story = beyond.featured
  const homeImages = site.shareProjects.map((slug) => projects.find((p) => p.slug === slug)?.cover).filter(Boolean)
  return [
    { path: '/', title: pageTitle(), description: site.description, image: homeImages },
    { path: '/about', title: pageTitle('About'), description: site.about.statement, image: site.about.portrait },
    ...(story
      ? [{ path: `/about/${story.slug}`, title: pageTitle(story.headline), description: story.summary, image: story.cover }]
      : []),
    ...projects.map((project) => ({
      path: `/work/${project.slug}`,
      title: pageTitle(project.title),
      description: project.tagline ?? site.description,
      image: project.cover,
    })),
  ]
}
