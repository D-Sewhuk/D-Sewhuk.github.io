# Industrial Design Portfolio

React + Vite + Tailwind CSS v4 + framer-motion. Built to feel equally native on a desktop monitor and a phone.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the production build locally
```

## Where to edit

| What | File |
| --- | --- |
| Projects (all content, images, order) | `src/data/projects.js` |
| Name, email, hero headline, About page, resume, socials | `src/data/site.js` |
| Project images | `public/projects/<slug>/` |
| Beyond Design (hobbies + bike trip page) | `src/data/beyond.js`, photos in `public/beyond/` |
| Resume PDF | `public/resume.pdf` |
| Colours, type scale, spacing tokens | `src/index.css` (`@theme`) |

### Adding a project

1. Create `public/projects/<your-slug>/` and drop your images in (`.jpg`, `.webp`, `.png`, `.avif`).
2. In `src/data/projects.js`, copy an existing project object and change its `slug`, text and image paths.
3. `status: 'complete'` puts it in **Selected Work**. `status: 'in-progress'` puts it in **In Progress** — add a `progress` block (`phase`, `percent`, `next`, `updated`).

Each project page has three optional sections — `challenge`, `process`, `solution` — and each accepts:

- `lead` — one large opening sentence
- `body` — paragraphs
- `stats` (`{ value, label }`) or `specs` (`{ label, value }`)
- `media` — images and before/after sliders, laid out automatically:
  portrait images pair up side by side, landscape images run full width, everything stacks on phones.

Image entries need their real pixel `width` and `height` (this reserves space so the page doesn't jump while loading). Add `full: '/path/to/huge.jpg'` to serve a higher-resolution file in the lightbox only.

### Beyond Design

The personal section at the end of the About page (just above the contact footer). Edit `src/data/beyond.js`:

- `title` — the section name, also used in the menu.
- `featured` — the large bike-trip card and its page at `/about/coast-to-coast`: headline, stats (miles, days, start, finish), cover photo, route map, story `sections` and `gallery`.
- `items` — hobby cards: `title`, `caption` and `image`.

Anything in `[square brackets]` is a placeholder to replace.

### Preparing photos

Camera and phone photos are often 5–15 MB. Shrink them before adding them to the site:

```bash
npm run photo -- "C:/path/to/IMG_1234.jpeg" public/beyond/my-photo.webp
```

It fixes rotation, resizes to fit within 2000 px, saves a compressed WebP, strips hidden metadata (including GPS location), and prints the width and height to put in the data file.

### Placeholders

The images in `public/` are generated stand-ins. Regenerate them with `npm run placeholders`, or just overwrite them with your own work.

## What's inside

```
src/
  data/           projects.js, site.js — the only files you normally touch
  lib/            project helpers + shared motion tokens
  hooks/          scroll memory, focus trap, scroll lock
  components/
    layout/       Header, MobileMenu (slide-out), Footer, Page transition
    projects/     ProjectCard, WipCard, SectionHeader
    media/        Figure, MediaGrid, Lightbox (+ provider), BeforeAfterSlider
    ui/           Magnetic button, StatusBadge, ProgressMeter, Icons
  pages/          Home, ProjectPage, About, NotFound
```

## Interaction notes

- **Lightbox** — desktop: click or scroll to zoom, drag to pan, click outside / `Esc` to close, `←` `→` to browse. Touch: pinch or double-tap to zoom, swipe down to close, swipe sideways to browse.
- **Before/after slider** — mouse drag anywhere, touch swipe sideways (vertical swipes still scroll the page), tap to jump, arrow keys / `Home` / `End`.
- **Cards** — lift and reveal metadata on hover; on touch devices the `+` button reveals it.
- All motion respects the OS "reduce motion" setting.

## Deploying

Any static host works (Vercel, Netlify, Cloudflare Pages). Because the site uses client-side routes (`/work/...`, `/about`), configure the host to serve `index.html` for unknown paths. For GitHub Pages under a sub-path, set `base: '/repo-name/'` in `vite.config.js` — all image and resume paths already follow it.

`npm run build` also runs `scripts/prerender.mjs`, which gives every page (listed in `src/lib/meta.js`) its own HTML file, title, description and 1200 × 630 share picture in `dist/share/`. That way a link shared on LinkedIn, in a text or on Google shows a proper preview and loads without a "not found" status. A new project gets one automatically from its cover and tagline; `url` and `shareProjects` in `src/data/site.js` set the site's address and the homepage picture.
