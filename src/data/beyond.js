// ---------------------------------------------------------------------------
// "Beyond Design" — the personal section at the end of the About page,
// plus the featured trip page it links to.
//
// Anything in [square brackets] is a placeholder for you to replace.
//
// Photos live in public/beyond/. To swap one, drop your photo in that folder
// and change the file name and width/height below (same as projects.js).
// ---------------------------------------------------------------------------

const imagesIn = (folder) => (file, width, height, alt, caption) => ({
  src: `${import.meta.env.BASE_URL}${folder}/${file}`,
  width,
  height,
  alt,
  caption,
})

const photo = imagesIn('beyond')
const trip = imagesIn('beyond/coast-to-coast')

export const beyond = {
  // Section name — shown on the About page, in the menu and on the trip page.
  title: 'Beyond Design',
  intro: 'More about me, outside of design.',

  // The large card at the top of the section. Clicking it opens /about/<slug>.
  featured: {
    slug: 'coast-to-coast',
    when: 'Summer 2026',
    headline: 'Coast to coast by bike',
    summary:
      'From the Space Needle to the Capitol Lawn, 24 men and I dedicated our summer to service and personal development.',
    stats: {
      miles: '4,500',
      days: '67',
      from: 'Seattle, WA',
      to: 'Washington, DC',
    },
    // `cover` is the photo on the card; `hero` is the main photo on the trip page.
    cover: trip(
      'cover.jpg',
      1168,
      773,
      'Four riders in team jerseys cycling through sagebrush beneath the snow-capped Teton Range',
    ),
    hero: trip(
      'team-photo.webp',
      1200,
      800,
      'The team in matching yellow and blue cycling jerseys gathered under a large American flag beside a fire truck',
      'Olathe, Kansas',
    ),
    map: trip(
      'route-map.webp',
      2000,
      1627,
      'Map of the United States tracing the route from Seattle to Washington, DC, with each stop marked along the way',
    ),

    // Story sections on the trip page — rename, add or remove as you like.
    // Each one can also take `media: [...]` photos, same as project sections.
    sections: [
      {
        title: 'Why I Rode',
        body: [
          'In support of The Ability Experience, my team and I rode to raise money and awareness for people with disabilities. We visited local organizations along the way and were able to make a difference for many of them.',
        ],
      },
      {
        title: 'On the Road',
        body: [
          'On average we rode 70–80 miles a day. Many churches and school gyms allowed us to stay the night. After that many miles, the floor felt like a bed. I met so many good people along the way. Their support and encouragement helped me complete the journey.',
        ],
      },
      {
        title: 'The Hardest Day',
        body: [
          'The hardest day by far was the second: 118 miles from Enumclaw to Yakima, Washington, straight through Mount Rainier National Park. This was our first ride that long, and the first 43 miles were straight uphill. We left at 6 a.m., and it was cold and raining. There wasn’t much of a shoulder to ride on, and huge logging trucks were passing us closer than was comfortable.',
          'We had something to prove, and we kept telling ourselves that if we could get through that day, we could get through anything. It was true. At the top there was still snow and it was cold. We stopped to take a picture and were on our way down the other side. The next 75 miles felt like a breeze.',
        ],
      },
    ],

    // Photo gallery at the end of the trip page, roughly west to east.
    // Portraits pair up side by side; the last argument is an optional caption.
    gallery: [
      trip(
        'gallery-mountain-view.webp',
        2000,
        1333,
        'Three riders in team jerseys looking out at a snow-capped mountain through the evergreens',
        'Mount Rainier National Park, Washington',
      ),
      trip(
        'gallery-open-highway.webp',
        1333,
        2000,
        'A line of riders on a rural highway beside golden fields and power lines',
        'Walla Walla, Washington',
      ),
      trip(
        'gallery-misty-road.webp',
        1500,
        2000,
        'Riders in bright yellow jackets on an empty road through misty mountains at dawn',
        'Missoula, Montana',
      ),
      trip(
        'gallery-tetons.webp',
        1575,
        2000,
        'A rider in a team jersey standing in front of the Teton Range',
        'Grand Teton National Park, Wyoming',
      ),
      trip('gallery-route-66.webp', 1500, 2000, 'A rider with a bike beside a giant Illinois Route 66 sign', 'Route 66, Illinois'),
      {
        ...trip(
          'gallery-st-louis.webp',
          877,
          552,
          'The team and hosts gathered in front of the Gateway Arch and the Old Courthouse',
          'St. Louis, Missouri',
        ),
        span: 'half',
      },
      {
        ...trip(
          'gallery-capitol.webp',
          2000,
          1334,
          'Three riders celebrating in front of the U.S. Capitol, one lifted onto the others’ shoulders',
          'The finish — U.S. Capitol, Washington, DC',
        ),
        span: 'half',
      },
    ],
  },

  // Hobby cards: a photo, a short title and a one or two sentence caption.
  items: [
    {
      title: 'Guitar',
      caption: 'This is the best way for me to unwind at the end of the day.',
      image: photo('guitar.jpg', 2000, 1333, 'Playing acoustic guitar on a couch with friends nearby'),
      // Which part of a wide photo stays in the tall card frame ("50% 50%" = centre).
      position: '90% 50%',
    },
    {
      title: 'Snowboarding',
      caption: 'My favorite winter hobby, and a great way to build some resilience.',
      image: photo('snowboarding.webp', 1143, 2000, 'Snowboarding at night on a lit trail, seen from behind beside the terrain park jumps'),
      // Tall phone photo: keep the lower part in frame so the board isn't cut off.
      position: '50% 70%',
    },
    {
      title: 'Fishing',
      caption: 'I typically just go for bass, mostly from the shore. When I get the chance I love to take out the canoe.',
      image: photo('fishing.webp', 1500, 2000, 'Holding up a largemouth bass in a canoe on a sunny, tree-lined lake'),
    },
    {
      title: 'Weightlifting',
      caption:
        'Lifting weights keeps me grounded. I’ve been lifting weights for 8 years in between sports seasons and other commitments.',
      image: photo(
        'weightlifting.webp',
        1500,
        2000,
        'Gym mirror photo with friends, one holding a curl bar, behind a rack of dumbbells',
      ),
    },
  ],
}
