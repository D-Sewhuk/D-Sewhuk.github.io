// Site-wide details: your name, contact info, About page and resume.

const base = import.meta.env.BASE_URL

export const site = {
  name: 'Deven Sewhuk',
  role: 'Industrial Designer',
  location: 'Nashua, NH',
  email: 'd.sewhuk@gmail.com',
  availability: 'Available for full-time roles from 2027',

  // The site's address, and what a link to the homepage shows when shared on
  // LinkedIn, in a text or on Google: this text, and the covers of these
  // projects side by side. A project's own link shows its cover and tagline.
  url: 'https://devensewhuk.com',
  description: 'Industrial design portfolio — products, process and prototypes.',
  shareProjects: ['the-steer', 'vela', 'sona-tile'],

  // Big heading in the contact footer at the bottom of every page.
  contactHeading: 'Get in touch',

  // Homepage hero headline. Each entry is one headline, split into its lines.
  // With more than one, the hero plays through them once when the site opens
  // and stays on the last. Keep just one for a headline that never changes.
  headlines: [
    ['Pursuing', 'better'],
    ['Driven by', 'improvement'],
    ['Better than', 'yesterday'],
  ],
  intro: 'Industrial designer with a passion for learning.',

  resume: {
    href: `${base}resume.pdf`,
    fileName: 'Deven-Sewhuk-Resume.pdf',
    updated: 'Dec 2026',
  },

  // Leave href empty to hide a link.
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/dsewhuk/' },
    { label: 'Instagram', href: '' },
    { label: 'Behance', href: '' },
  ],

  about: {
    statement: 'Creating products that are better than yesterday’s.',
    portrait: {
      src: `${base}about/portrait.webp`,
      width: 1501,
      height: 2000,
      alt: 'Portrait outdoors in warm afternoon sun, wearing a cream short-sleeve shirt',
      // Which part stays in the wide picture a shared About link shows.
      sharePosition: '50% 20%',
    },
    bio: [
      'I’m a fourth-year industrial design student at Rochester Institute of Technology. I’ve spent my time here building strong leadership, getting involved on my campus, and collaborating with my peers. I love being able to bring my ideas to life for other people. Being able to show others, visually, exactly what I’m thinking is the beauty of design. In my free time, I love to bike, play guitar, snowboard, fish, and weightlift.',
    ],
    capabilities: [
      'Product strategy & research',
      'Competitive benchmarking',
      'Concept sketching',
      'Form development',
      'Rapid prototyping',
      'Soft goods patterning',
      'Human factors',
      'User testing',
      'Visualization & CMF',
    ],
    tools: ['Fusion 360', 'KeyShot','Figma', 'Illustrator', 'Photoshop', 'InDesign', 'Procreate'],
    // `note` and `years` are optional — leave them out and they won't show.
    experience: [
      { role: 'Freelance Industrial Designer', org: 'Medobar LLC', note: 'Beehive startup', years: 'Aug 2026 – Present' },
      { role: '3D Design Shop Monitor', org: 'Rochester Institute of Technology', years: 'Aug 2025 – Present' },
    ],
    education: [{ role: 'BFA Industrial Design', org: 'Rochester Institute of Technology', years: 'Expected May 2027' }],
  },
}
