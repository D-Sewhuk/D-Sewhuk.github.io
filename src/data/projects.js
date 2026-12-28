// ---------------------------------------------------------------------------
// All portfolio projects live here. Array order = display order.
//
// To add a project:
//   1. Put its images in  public/projects/<slug>/
//   2. Copy one of the objects below, give it a new `slug`, and edit.
//   3. `status: 'complete'` shows it under Selected Work,
//      `status: 'in-progress'` shows it in the In Progress section.
//
// Every section (challenge / process / solution) is optional. Add
// `stages: [{ title: 'Paper Modeling', ... }]` for extra sections between
// Process and Final Solution. A section can hold titled parts under it with
// `subsections: [{ title, lead, body, media }, ...]` (numbered 03.1, 03.2…).
// Every section's `media` list accepts:
//   - an image:        img('file.jpg', width, height, 'Alt text', 'Caption')
//   - a before/after:  { type: 'compare', before: img(...), after: img(...),
//                        beforeLabel, afterLabel, caption }
//                      — add `startOnBefore: true` to open on the first image
//                      and uncover the second by dragging left to right;
//                      `hideLabels: true` removes the Before / After tags
//   - a sketch grid:   { type: 'grid', items: [img(...), ...], caption }
//                      — lots of pages as small tiles that open full size
//   - a slideshow:     { type: 'slideshow', items: [img(...), ...], caption }
//                      — a row of photos visitors flip through. Every slide
//                      takes the narrowest photo's shape; add `position: '60% 50%'`
//                      to a wider photo to choose which part stays in frame.
//   - a table:         { type: 'table', title, rows: [{ label, value }, ...] }
//                      — a collapsible list (parts, specs) under the text column
//   - a row:           { type: 'row', items: [img(...), ...], caption }
//                      — a few photos side by side at one height, none cropped
//   - a sequence:      { type: 'sequence', items: [img(...), ...], caption }
//                      — photos that tell a story in order, as numbered equal
//                      panels, three across (two on phones); an image's own
//                      caption shows beside its number
//   - a document:      { type: 'document', title, description, pages: [img(...), ...] }
//                      — pages of a PDF (a tech pack) saved as images, closed
//                      by default; give each page a caption for its title
// Portrait images sit side by side in pairs; landscape images run full width.
// Add `span: 'full'` or `span: 'half'` to an image to override that, or
// `span: 'bleed'` to run a wide image almost edge to edge as a section's hero.
// `full` on an image is an optional higher-resolution file for the lightbox.
// ---------------------------------------------------------------------------

/**
 * @typedef {{ src: string, width: number, height: number, alt: string,
 *   caption?: string, full?: string, span?: 'full' | 'half' | 'bleed', position?: string }} Image
 * @typedef {{ type: 'compare', before: Image, after: Image,
 *   beforeLabel?: string, afterLabel?: string, caption?: string, startOnBefore?: boolean, hideLabels?: boolean }} Compare
 * @typedef {{ lead?: string, body?: string[], media?: (Image | Compare)[],
 *   stats?: { value: string, label: string }[],
 *   specs?: { label: string, value: string }[],
 *   subsections?: { title: string, lead?: string, body?: string[], media?: (Image | Compare)[] }[] }} Section
 * @typedef {{
 *   slug: string, status: 'complete' | 'in-progress', title: string,
 *   tagline?: string, year: string, discipline: string,
 *   tools?: string[], cover: Image, hero?: Image,
 *   sectionTitles?: { challenge?: string, process?: string, solution?: string },
 *   progress?: { phase: string, percent: number, next?: string, updated?: string,
 *     note?: string },
 *   sections: { challenge?: Section, process?: Section,
 *     stages?: (Section & { title: string })[], solution?: Section },
 * }} Project
 */

/** Returns a helper that builds image entries for public/projects/<slug>/ */
const imagesFor = (slug) => (file, width, height, alt, caption) => ({
  src: `${import.meta.env.BASE_URL}projects/${slug}/${file}`,
  width,
  height,
  alt,
  caption,
})

const steer = imagesFor('the-steer')
const sona = imagesFor('sona-tile')
const posture = imagesFor('posture-guard')
const morph = imagesFor('morph')
const hive = imagesFor('smart-hive')
const vela = imagesFor('vela')

/** @type {Project[]} */
export const projects = [
  {
    slug: 'sona-tile',
    status: 'complete',
    title: 'Sona Tile',
    tagline: 'A smart home hub that runs on local networks.',
    year: '2025',
    discipline: 'Consumer Electronics',
    tools: ['Sketching', 'Modeling', 'Fusion 360', 'KeyShot'],
    cover: sona(
      'cover.webp',
      1200,
      900,
      'A render of Sona Tile: a glossy white cover that curves up to one corner, marked with an S-shaped sound-wave logo, over a dark base with vent slots',
    ),
    hero: sona(
      'hero.webp',
      1600,
      900,
      'Sona Tile from above: a frosted white cover with an S-shaped sound-wave logo, curving over a slim dark base',
    ),
    sections: {
      challenge: {
        lead: 'People don’t trust smart home devices.',
        body: [
          'They’ve built up a reputation of being a breach of personal privacy. People unplug their speaker, cover the camera, or say “she’s listening” when guests come over. They can’t tell when a device is actually listening, so they don’t trust it.',
        ],
      },
      process: {
        lead: 'Designing for ambient integration.',
        body: [
          'When people invite technology into their living rooms, they shouldn’t have to sacrifice the warmth of their home. I focused on designing a hub that disappears into the background until it is needed.',
        ],
        media: [
          sona(
            'ideation-01.webp',
            2000,
            1440,
            'Pen sketch of a person seen from behind in a gallery, hands clasped, looking at a wall hung with small tile forms of different shapes, beside two shelves holding more forms',
            'Ideation sketch',
          ),
          {
            type: 'row',
            caption: 'Form exploration',
            items: [
              sona(
                'ideation-02.webp',
                2000,
                1458,
                'Pen sketch of nine thin tile forms in perspective: flat slabs, panels that curve up at one edge, a wavy sheet, a slab with a long slot cut into its face, and a shallow pyramid',
              ),
              sona(
                'ideation-03.webp',
                2000,
                1452,
                'Pen sketch of seven chunkier tile forms with hatched sides: rounded blocks, a half-cylinder, a peaked prism, a faceted star-shaped dome, and a stepped base with a notch cut into one side',
              ),
            ],
          },
          {
            type: 'row',
            items: [
              sona(
                'sketch-01.webp',
                2000,
                1500,
                'Marker sketch of Sona Tile: the curved cover over its dark base from the front, the base from behind with a keyhole mount, an exploded view of the parts, and the S logo with the name Sona Tile',
                'Concept sketch',
              ),
              sona(
                'logo.webp',
                512,
                512,
                'The Sona Tile logo: a white S whose middle breaks into vertical sound-wave bars, on a gray background',
                'Logo',
              ),
            ],
          },
          sona(
            'cad-01.webp',
            1990,
            1445,
            'Sona Tile open in Fusion 360: the curved tile cover and the flat tile base shown apart, with the electronics as simple blocks beside them and a parts list that includes an ESP32 microcontroller, microphone, speaker, LiPo battery and LED ring',
            'CAD model in Fusion 360',
          ),
          sona(
            'exploded-01.webp',
            2000,
            1239,
            'Exploded view of Sona Tile in Fusion 360: the curved cover at the top, an LED ring and the electronic modules floating in the middle, and the dark base at the bottom',
            'Exploded view of the components',
          ),
          sona(
            'layout-01.webp',
            1249,
            937,
            'Diagram of how the parts are arranged inside Sona Tile: the LiPo battery in the middle; the LED housing at the lower left with the IR transmitter, BME680 sensor, RF module and charging module around it; and the air quality sensor, relay module, MEMS mic, amplifier and two speakers at the upper right',
            'Parts layout',
          ),
          {
            type: 'table',
            title: 'Components',
            rows: [
              {
                label: 'ESP32 Microcontroller',
                value: 'The brain of the system. Handles all processing and controls the sensors.',
              },
              {
                label: 'LiPo Battery',
                value: 'Power supply. Provides rechargeable power so the device can run wirelessly.',
              },
              {
                label: 'Relay Module',
                value: 'Allows Sona Tile to control external devices, such as lights, fans and appliances.',
              },
              {
                label: 'BME680 Environmental Sensor',
                value: 'A 4-in-1 sensor that measures temperature, humidity, pressure and gas levels.',
              },
              { label: 'MEMS Microphone', value: 'Audio input. Captures voice commands or sound triggers.' },
              {
                label: 'IR Transmitter',
                value: 'Sends and receives infrared signals to communicate with legacy smart devices.',
              },
              { label: 'Speakers (2)', value: 'Audio output for the device.' },
              { label: 'TP4056 Charging Module', value: 'Charges the LiPo battery through a USB-C connector.' },
              { label: 'LED Housing', value: 'Visual feedback. Displays status indicators synced to voice detection.' },
              {
                label: 'Air Quality Sensor',
                value: 'Environmental feedback. Detects VOCs and CO₂ to monitor room air quality.',
              },
              { label: 'RF Transmitter/Receiver', value: 'Communicates remotely with legacy devices over radio waves.' },
              { label: 'PAM8403 Amplifier Board', value: 'Boosts the audio signal.' },
            ],
          },
          {
            type: 'row',
            items: [
              sona(
                'print-01.webp',
                1500,
                1125,
                'The first 3D-printed scale prototype of Sona Tile in slate blue, its curved cover sweeping up to one corner, with vent slots on the side underneath',
                'First 3D-printed scale prototype',
              ),
              sona(
                'context-01.webp',
                822,
                932,
                'Sona Tile mounted on the wall of a bright home office, above a wooden desk with a laptop and lamp, beside a pink armchair and a tall potted plant',
              ),
            ],
          },
        ],
      },
      solution: {
        lead: 'Quiet contours.',
        body: [
          'By moving the device off crowded countertops and onto the wall, the hub takes on a clean, low-profile form. It reads more as a piece of minimalist art than a piece of technology, sitting naturally alongside framed photos and room decor.',
        ],
        media: [
          sona(
            'final-01.webp',
            1691,
            1071,
            'The final Sona Tile render: a glossy white cover with an S-shaped sound-wave logo, curving up to one corner over a dark base with vent slots on two sides',
          ),
        ],
      },
    },
  },

  {
    slug: 'the-steer',
    status: 'complete',
    title: 'The Steer',
    tagline: 'A practical truck for everyday use.',
    year: '2025',
    discipline: 'Transportation',
    tools: ['Sketching', 'Foam and clay modeling', 'CAD (Fusion 360)', '3D printing', 'Laser cutting'],
    cover: steer('cover.webp', 1203, 902, 'The Steer: a painted metallic blue model pickup truck with black wheels, on a white background'),
    sectionTitles: { challenge: 'The Problem' },
    sections: {
      challenge: {
        lead: 'Pickup trucks have gotten too big, too expensive, and too complicated for everyday use.',
        body: [
          'Their core utility has been left behind. While automakers focus on high-end luxury trims and massive footprints, everyday drivers lack an affordable, compact truck built for practical hauling.',
        ],
      },
      process: {
        lead: 'How can I take the timeless beauty of old trucks and bring it to life in a new body?',
        body: ['Sketching helped me define key angles for the truck’s body. Modeling confirmed my vision.'],
        // Newest work last: earlier steps are added to the front of this list.
        media: [
          steer(
            'sketches.webp',
            1446,
            669,
            'Preliminary pencil sketches of the truck: front, side, rear and top views, plus studies of wheel placement, windshield angle and front and rear shape, with notes',
            'Preliminary sketches',
          ),
          steer(
            'final-sketch.webp',
            1482,
            574,
            'Final orthographic sketch of the truck, with front, side, rear and top views lined up on construction lines',
            'Final sketch, used for reference while modeling',
          ),
          steer(
            'foam-early.webp',
            1500,
            2000,
            'A small, early pink foam model of the truck held in one hand, showing the carved front end and bumper',
            'Early foam model',
          ),
          steer(
            'foam-early-rear.webp',
            1500,
            2000,
            'Rear three-quarter view of the early foam model in hand, with the wheel arches sketched on in pencil',
          ),
          {
            type: 'slideshow',
            caption: 'Modeling Process',
            items: [
              steer(
                'foam-base.webp',
                1500,
                2000,
                'The truck roughed out in pink foam blocks on MDF wheel stands and a gridded board, in the model shop',
              ),
              steer(
                'clay-rough.webp',
                1500,
                2000,
                'Front view of the first rough clay block-out of the truck, on its stands on an outdoor table',
              ),
              steer(
                'clay-01.webp',
                1500,
                2000,
                'Front view of the truck sculpted in clay, on wooden stands over a gridded board, with tool marks still showing',
              ),
              steer('primer-booth.webp', 1500, 2000, 'The truck body in gray primer, propped on stands in the spray booth'),
              steer(
                'primed.webp',
                1500,
                2000,
                'Top view of the truck body primed gray on a workbench, beside a ruler and the paper side-view drawings it was shaped from',
              ),
              steer('painting.webp', 1500, 2000, 'The truck body freshly painted metallic blue, propped on stands in a spray booth'),
            ],
          },
          {
            type: 'row',
            items: [
              steer(
                'wheels-cad.webp',
                1000,
                742,
                'CAD model of the wheel on a dark grid: an assembled tire with a chevron tread and a six-spoke rim, beside a separate ribbed ring and a sketched circle',
              ),
              steer('wheels.webp', 1500, 2000, 'Two 3D-printed gray wheels with treaded tires and six-spoke rims'),
            ],
          },
        ],
      },
      solution: {
        lead: 'A concept of what the truck might look like.',
        media: [
          steer(
            'final-01.webp',
            1500,
            1125,
            'The model pickup truck with gray wheels on a black shelf, beside a small blue form study on a stand',
          ),
        ],
      },
    },
  },

  {
    slug: 'vela',
    status: 'complete',
    title: 'Tech Backpack',
    tagline: 'A backpack made to carry a mobile workstation.',
    year: '2026',
    discipline: 'Soft Goods',
    tools: ['Sketching', 'Patterning', 'Paper modeling', 'Muslin modeling', 'Sewing'],
    cover: vela(
      'cover.webp',
      2000,
      1500,
      'The finished navy tech backpack on white, seen from the front three-quarter with its flat front pocket and the zipper running over the top',
    ),
    // Rename any standard section heading for this project only.
    sectionTitles: { process: 'Planning', solution: 'Final Product' },
    sections: {
      challenge: {
        lead: 'It’s near impossible for a backpack to look subtle and still hold a laptop this big.',
        body: [
          'Most backpacks on the current market that will hold a laptop this large look bulky and awkward. The few that don’t are highly priced.',
        ],
      },
      process: {
        media: [
          vela(
            'sketches-01.webp',
            1073,
            1425,
            'A page of ten pencil sketches exploring backpack shapes: flap tops, a roll top, zippered shells and mesh side pockets',
          ),
          vela(
            'sketches-02.webp',
            571,
            781,
            'A second page of backpack sketches, including an insulated food compartment and a slide-out lunchbox',
          ),
          vela(
            'sketches-03.webp',
            1420,
            1098,
            'Orthographic pencil drawing of one backpack design, showing the front, back, both sides, top and bottom',
          ),
          vela(
            'sketches-04.webp',
            1408,
            1061,
            'Three-quarter pencil sketch of the backpack with a water bottle tucked into its side pocket',
          ),
        ],
      },
      // Extra sections after Process, in order.
      stages: [
        {
          title: 'Paper Modeling',
          media: [
            vela(
              'paper-model-worn.webp',
              1500,
              2000,
              'Side view of the paper model being worn over a gray hoodie, showing how far it sits off the back',
            ),
            vela(
              'paper-model-01.webp',
              1500,
              2000,
              'Full-size paper model of the backpack body, built from white paper and masking tape, standing on a cutting mat',
            ),
          ],
        },
        {
          title: 'First Muslin Prototype',
          media: [
            vela(
              'model-01-pattern.webp',
              2000,
              1302,
              'Labeled paper pattern pieces laid out on a table: gussets, main body panels, shoulder straps, pockets and the laptop pocket',
            ),
            vela(
              'model-01.webp',
              2000,
              1331,
              'The sewn first model in two pieces: a boxy laptop pocket on the left and the main body with shoulder straps on the right',
            ),
          ],
        },
        {
          title: 'Second Muslin Prototype',
          media: [
            vela(
              'model-02-pattern.webp',
              2000,
              1432,
              'Revised paper pattern pieces for the second model laid out on a gridded cutting mat, each one labeled',
            ),
            vela(
              'model-02-pinned.webp',
              2000,
              1500,
              'Paper pattern pieces pinned onto fabric before cutting: front pocket, side panel, bottom pocket and the top and bottom gussets',
            ),
            vela('model-02-worn.webp', 1500, 2000, 'Back view of the second model being worn over a maroon hoodie'),
            vela('model-02.webp', 1500, 2000, 'The second model lying on a white backdrop, showing its boxy shape and front panel'),
          ],
        },
        {
          title: 'Third Prototype',
          // Two by two: portrait photos pair up, left to right, then the next row.
          media: [
            vela(
              'prototype-03-01.webp',
              1500,
              2000,
              'The shoulder straps sewn from gray diamond-patterned fabric, laid flat on a cutting mat with black buckles at their ends and loose gray webbing',
            ),
            vela(
              'prototype-03-02.webp',
              1500,
              2000,
              'Back of the third prototype lying on a white backdrop, with the patterned shoulder straps sewn on over a cream canvas lining',
            ),
            vela(
              'prototype-03-03.webp',
              1500,
              2000,
              'Side view of the third prototype standing upright, showing a shoulder strap’s cream underside and the gray webbing and buckle at its end',
            ),
            vela(
              'prototype-03-04.webp',
              1326,
              1925,
              'Mirror photo of the third prototype being worn over a black T-shirt, seen from behind',
            ),
          ],
        },
      ],
      solution: {
        media: [
          vela(
            'final-01.webp',
            2000,
            1500,
            'The finished navy backpack from two angles: the front with its zippered top and flat front pocket, and the back with padded straps and a laptop sliding into its sleeve',
          ),
          {
            // More angles, side by side under the main photo.
            type: 'row',
            items: [
              vela(
                'final-02.webp',
                1500,
                2000,
                'Side view of the finished navy backpack standing on a bed, showing its slim profile and the gray lining along the strap edge',
              ),
              vela(
                'final-03.webp',
                1500,
                2000,
                'Back three-quarter view of the finished backpack on a bed, with a laptop tucked into the back sleeve and the shoulder straps draped down',
              ),
              vela(
                'final-04.webp',
                1500,
                2000,
                'Close view of the laptop sleeve on the back of the finished backpack, with a large laptop sliding out of the navy pocket against the gray padded panel',
              ),
            ],
          },
          {
            // Closed by default; its pages open in their own lightbox.
            type: 'document',
            title: 'Tech pack',
            description: 'Colorways, flats, bill of materials, measurements and construction details.',
            pages: [
              ['Colorways', 'Navy, black and beige colorways with color swatches, beside photos of the finished navy backpack from the front and back'],
              ['Front views', 'Line drawings of the front with and without the front pocket, noting the top stitching'],
              ['Rear views', 'Line drawings of the back with and without the shoulder straps, calling out the handle, padded laptop pocket, strap assembly, top stitching and X-box stitches where the webbing attaches'],
              ['Side views', 'Line drawings of the left and right sides, calling out the overlapping zipper pocket, laptop pocket, overlap point and webbing attachment'],
              ['Top and bottom views', 'Line drawings of the top and bottom, calling out the handle, shoulder straps, zipper pocket, laptop pocket and top stitching'],
              ['Interior views', 'Line drawings of the front, back and gusset interiors, showing the pockets and bias-taped seams'],
              ['Bill of materials', 'Bill of materials table listing fabrics, bias tape, zipper, webbing, strap adjusters, EVA foam padding and thread with suppliers and quantities, plus a colorway summary table'],
              ['Front measurements', 'Front line drawings dimensioned in inches: 18.5 in tall, 14.5 in wide at the top and 13 in at the base, with a 10.5 in square front pocket'],
              ['Rear measurements', 'Rear line drawings dimensioned in inches, including the 16 in laptop pocket panel and the spacing of its quilted stitch lines'],
              ['Side measurements', 'Side line drawings dimensioned in inches: 9 in deep overall, with a 5 in gusset and 2.5 in zipper panels'],
              ['Top and bottom measurements', 'Top and bottom line drawings dimensioned in inches: 14.5 in wide and 9 in deep, with a 5 in handle'],
              ['Inside measurements', 'Interior panel and gusset drawings dimensioned in inches, including a 16 by 14.5 in pocket and a 26 in zipper gusset'],
              ['Shoulder strap measurements', 'Flat pattern of one shoulder strap dimensioned in inches: 21 in across the top and 19 in down the side'],
              ['Construction details', 'Sewing operations tables for the straps, interior and outer shell, each with a description, stitches per inch, seam allowance and special instructions'],
              ['Labels', 'Front and interior drawings marking the logo and brand label positions, with care label and brand label specifications'],
            ].map(([caption, alt], i) => {
              const n = String(i + 1).padStart(2, '0')
              return vela(`tech-pack/page-${n}.webp`, 2400, 1855, `Tech pack page ${i + 1}: ${alt}`, caption)
            }),
          },
        ],
      },
    },
  },

  {
    slug: 'morph',
    status: 'complete',
    title: 'Morph',
    tagline: 'Headphones with replaceable, interchangeable parts, made modular to give them a longer life.',
    year: '2025',
    discipline: 'Sustainable Electronics',
    sectionTitles: { challenge: 'The Problem' },
    cover: morph(
      'cover.webp',
      1872,
      1404,
      'Morph headphones in black with one yellow ear cup, hanging on a black stand against a gray backdrop',
    ),
    hero: morph(
      'hero.webp',
      2000,
      1500,
      'Morph prototypes laid out on a black table: foam ear cushions, 3D-printed rings, red and black headbands, two cardboard and foam mockups, a finished black and yellow pair, and two ear cups',
    ),
    sections: {
      challenge: {
        lead: 'Headphones notoriously have a shorter life than most people hope.',
        body: [
          'Ear pads wear away and electronic components break. When they do, the whole thing is scrapped. Morph headphones allow the user to replace parts and extend the life of their device.',
        ],
      },
      process: {
        lead: 'Focusing on the user.',
        body: ['Quality and comfort without compromising personal style. Each component can be customized by the user, and replaced later on.'],
        media: [
          {
            type: 'slideshow',
            caption: 'Early Prototyping',
            items: [
              morph(
                'ear-pads-01.webp',
                1500,
                2000,
                'Round and oval white foam ear pads, each set with four magnets, beside paper templates marking the magnet positions, on a wooden workbench',
              ),
              morph(
                'foam-forms-01.webp',
                1248,
                1664,
                'Round and oval ear cup forms carved from purple foam on a workbench, with recesses cut for the internal parts',
              ),
              morph(
                'foam-cups-01.webp',
                1240,
                1653,
                'A row of rounded ear cups shaped from purple foam on a workbench, some flipped to show the circular recess on the back',
              ),
              morph(
                'foam-cups-02.webp',
                1020,
                1360,
                'Oval and rounded ear cups carved from purple foam, lined up in a column on a workbench',
              ),
              {
                ...morph(
                  'prototype-01.webp',
                  2000,
                  1500,
                  'An early Morph prototype: a cardboard headband lined with white foam ending in a 3D-printed plate with two magnets, beside a matching magnetic plate on a purple foam ear cup',
                ),
                position: '60% 50%',
              },
              morph(
                'assembled-01.webp',
                1500,
                2000,
                'The full headphone prototype on a white backdrop: a cardboard headband lined with white foam, holding purple foam ear cups with white foam cushions',
              ),
              morph(
                'detached-01.webp',
                1500,
                2000,
                'The headphone prototype with both ear cups detached, showing the 3D-printed magnetic mounts at the ends of the headband and on the back of each purple foam ear cup',
              ),
              morph(
                'headbands-01.webp',
                1080,
                1440,
                'Two 3D-printed headbands on a workbench: a black one with blue tape on its ear mounts, and a translucent yellow one',
              ),
            ],
          },
        ],
      },
      stages: [
        {
          title: 'Final Prototype',
          media: [
            {
              ...morph(
                'final-prototype-01.webp',
                2000,
                1176,
                'The final Morph prototype on a black headphone stand: a black headband with cushioned black ear pads, one ear cup black and the other bright yellow',
              ),
              span: 'bleed',
            },
            {
              type: 'row',
              items: [
                morph(
                  'final-01.webp',
                  2000,
                  1500,
                  'The final Morph set from above: a black headband with four interchangeable ear cups below it, two oval and two round, in black and yellow',
                ),
                morph(
                  'mount-detail-01.webp',
                  1500,
                  2000,
                  'Close-up of the end of the black headband: a round mount with a recessed socket and a small magnet, beside a detached yellow ear cup with its matching mount',
                ),
              ],
            },
          ],
        },
      ],
      solution: {
        media: [
          morph(
            'render-01.webp',
            800,
            593,
            'A render of black Morph headphones floating over a gray backdrop, with a yellow ring inside one ear cushion',
          ),
          {
            type: 'row',
            caption: 'Renders by Tommy Thiel',
            items: [
              morph(
                'exploded-01.webp',
                1920,
                1422,
                'Exploded render of a Morph ear cup: the black fabric ear cushion, the orange ear cup with its connector port, a yellow mounting ring, and the round black mount at the end of the headband',
              ),
              morph(
                'attach-01.webp',
                1920,
                1422,
                'Render of an assembled Morph ear cup seen from the back, with a yellow mount at its center, beside the matching yellow connector on the end of the black headband',
              ),
            ],
          },
        ],
      },
    },
  },

  {
    slug: 'smart-hive',
    status: 'in-progress',
    title: 'Smart Hive',
    tagline: 'A beehive designed to eliminate the early hurdles of beekeeping.',
    year: '2026',
    discipline: 'Agriculture',
    tools: ['Sketching', 'Adobe Suite', 'Low-fidelity foam modeling'],
    progress: {
      phase: 'Developing',
      percent: 60,
      updated: 'Dec 2026',
      note: 'My most exciting work yet, and my senior capstone project.',
    },
    cover: hive(
      'cover.webp',
      1920,
      1440,
      'Marker sketch of two Smart Hive concepts: a long box with its angled lid propped open to show rows of frames inside, and the same hive closed with a peaked roof and handles along its side',
    ),
    sections: {
      challenge: {
        lead: '60–70% of new beekeepers quit within two years.',
        body: [
          'Beekeeping comes with a large initial investment, a steep learning curve, and strenuous lifting. Many new beekeepers don’t make it past these barriers.',
        ],
      },
      process: {
        lead: 'How might we eliminate the steep learning curve and strenuous lifting of hive management to help new beekeepers thrive long-term?',
        body: [
          'Dealing with a living colony comes with its challenges: the design must revolve around bee behavior just as much as the beekeeper. Once finalized, the hive must be shipped, so the weight and size of materials are equally important.',
        ],
        media: [
          {
            type: 'grid',
            items: [
              hive(
                'sketch-01.webp',
                981,
                1283,
                'Exploded sketch of a standard hive with labeled parts, from the outer cover down to the stand and bottom board, plus three ideas for lifting boxes',
              ),
              hive(
                'sketch-02.webp',
                972,
                1269,
                'Sketches of reaching frames through a side window, a post-mounted lift, sliding boxes, and a stack of boxes labeled 30, 45 and 90 lbs',
              ),
              hive(
                'sketch-03.webp',
                937,
                1228,
                'Sketches of shallow, medium and deep frame sizes, hinged and folding frames, and tangential and radial honey extractors',
              ),
              hive('sketch-04.webp', 975, 1293, 'Sketches of an uncapping tray, a frame track, a spinning extractor and a heated frame stand'),
              hive('sketch-17.webp', 1547, 1114, 'The long hive on legs with its lid open, showing the row of frames inside'),
            ],
          },
        ],
      },
      stages: [
        {
          title: 'Proposed Concepts',
          // Each concept gets its own heading and a numbered photo sequence.
          // Add `lead` or `body` to one for text under its heading; one left
          // empty shows a "work in progress" note.
          subsections: [
            {
              title: 'Horizontal Hive',
              media: [
                {
                  type: 'sequence',
                  items: [
                    hive(
                      'horizontal-01.webp',
                      1500,
                      2000,
                      'Pink foam model of the horizontal hive closed on a table, with hands lifting the lid at one end',
                    ),
                    hive(
                      'horizontal-02.webp',
                      1500,
                      2000,
                      'The lid lifted open on its hinge, showing a row of frames hanging side by side inside the box, with a hand reaching for one',
                    ),
                    hive(
                      'horizontal-03.webp',
                      1500,
                      2000,
                      'With the lid held open, a hand lifts a single frame straight up out of the box',
                    ),
                  ],
                },
              ],
            },
            {
              title: 'Modular Hive',
              media: [
                {
                  type: 'sequence',
                  items: [
                    hive(
                      'modular-01.webp',
                      1500,
                      2000,
                      'Pink foam model of the modular hive closed on a table: a box under a flat lid, with a latch along the bottom of its front and a handle on its side',
                    ),
                    hive(
                      'modular-02.webp',
                      1500,
                      2000,
                      'Close-up of the latch at the base of the box: a foam bar held by two small tabs across the seam between the box and its base',
                    ),
                    hive('modular-03.webp', 1500, 2000, 'A hand sliding the latch bar out from under the box'),
                    hive(
                      'modular-04.webp',
                      1500,
                      2000,
                      'A hand pulling the front panel away from the box, showing the inside of the module and an entrance slot near its base',
                    ),
                    hive(
                      'modular-05.webp',
                      1500,
                      2000,
                      'Two modules on a table, an open frame section between them, with a hand on each lid sliding them toward each other',
                    ),
                    hive(
                      'modular-06.webp',
                      1500,
                      2000,
                      'The two modules pushed together into one long hive, with a hand pressing on each lid',
                    ),
                  ],
                },
              ],
            },
            {
              title: 'Sliding Frames',
              media: [
                {
                  type: 'sequence',
                  items: [
                    hive(
                      'sliding-01.webp',
                      1500,
                      2000,
                      'Two foam hive boxes stacked on a table, with hands reaching for the pair of doors on the front of the top box',
                    ),
                    hive(
                      'sliding-02.webp',
                      1500,
                      2000,
                      'The two front doors of the top box swung open, showing the edges of the frames inside',
                    ),
                    hive(
                      'sliding-03.webp',
                      1500,
                      2000,
                      'With both doors held open, a hand slides a frame straight out of the front of the top box',
                    ),
                  ],
                },
              ],
            },
          ],
        },
        {
          title: 'Refinement',
          lead: 'After getting user feedback, I went back to sketching.',
          media: [
            {
              type: 'grid',
              items: [
                hive(
                  'sketch-05.webp',
                  979,
                  1270,
                  'A long hive on legs with design notes on ventilation, a minimal exterior, low cost and material, a height study, and German balcony hives',
                ),
                hive(
                  'sketch-06.webp',
                  972,
                  1226,
                  'A long hive with separate lids, a wheeled version for portability, and a tilting version for accessibility',
                ),
                hive('sketch-07.webp', 986, 1293, 'Leg options, adjustable legs, and two-queen systems that share one honey super'),
                hive(
                  'sketch-08.webp',
                  1299,
                  982,
                  'The Smart Hive concept: two long hives on legs with a shared honey super between them, and a note asking about solar',
                ),
                hive('sketch-09.webp', 1130, 858, 'Appearance studies: four long hives with cushioned, gabled, flat and arched lids'),
                hive('sketch-10.webp', 1095, 847, 'More appearance studies: long hives with gable, hip, sloped and arched roofs'),
                hive(
                  'sketch-11.webp',
                  1077,
                  834,
                  'Power studies: a roof covered in solar panels, a single solar strip, and a rechargeable battery drawer',
                ),
                hive('sketch-12.webp', 1131, 851, 'Use cases: the hive in a driveway, in a yard and on a balcony'),
                hive('sketch-13.webp', 1137, 1523, 'Ventilation studies: screened vents with plugs, lid vents, gable louvers and a hexagonal plug'),
                hive('sketch-14.webp', 1101, 1346, 'Roof shape studies: nine roof profiles, from gabled and hipped to arched and sloped'),
                hive(
                  'sketch-15.webp',
                  1136,
                  1534,
                  'Body shape studies: rounded, squared, corner-capped and angled boxes, and a long hive with its frames showing under a lifted lid',
                ),
                hive(
                  'sketch-16.webp',
                  1550,
                  1134,
                  'Refined gable-roof long hive, with the lid open over the frames and three entrances along the front',
                ),
                hive(
                  'sketch-18.webp',
                  1126,
                  1546,
                  'A long hive with a hip roof, and a hive with a rounded gable roof, an end vent and three entrance landing boards',
                ),
              ],
            },
          ],
        },
        {
          title: 'Vision',
          lead: 'There will be three versions: one for a yard, one for a driveway, and one for a balcony.',
          media: [
            hive(
              'vision-01.webp',
              1920,
              1080,
              'Three sketches of the same long, peaked-roof hive: on legs staked into grass, on a wheeled cart with a lower shelf, and on a shelved stand beside a balcony railing',
              'From left: the yard, driveway and balcony versions',
            ),
          ],
        },
      ],
    },
  },

  {
    slug: 'posture-guard',
    status: 'in-progress',
    title: 'Posture Guard',
    tagline: 'A wearable device that gently reminds users of their posture during long work sessions.',
    year: '2026',
    discipline: 'Wearables',
    tools: ['Sketching', 'Modeling', 'Fusion 360', 'Figma', '3D scanning'],
    progress: {
      phase: 'Building User Interface',
      percent: 70,
      updated: 'Dec 2026',
    },
    cover: posture(
      'cover.webp',
      1003,
      752,
      'A render of Posture Guard: a glossy black C-shaped earpiece with a small button and five glowing lights along its edge',
    ),
    hero: posture(
      'final-02.webp',
      1796,
      1006,
      'A pair of Posture Guard earpieces side by side: glossy black hooks, each with a small button and a column of five glowing lights on its outer edge',
    ),
    sectionTitles: { challenge: 'The Problem' },
    sections: {
      challenge: {
        lead: 'Working from a laptop or computer is terrible for your posture.',
        body: [
          'Students and workers who spend long hours in front of a screen don’t realize the toll it takes on their necks until it’s hurting. The industry lacks preventative measures for this.',
        ],
      },
      process: {
        lead: 'How can a wearable device correct neck posture before it gets to the point of hurting?',
        body: [
          'Neck braces and large wearables exist, but nobody wants to bring those with them to work.',
          'Once I decided on a concept through sketching, clay modeling helped me determine a form that would be most comfortable.',
        ],
        media: [
          {
            type: 'compare',
            startOnBefore: true,
            hideLabels: true,
            before: posture(
              'placement-01.webp',
              2000,
              1500,
              'Line drawings of heads, shoulders and a person hunched over a laptop, with red circles marking places a posture device could go: ears, glasses, forehead, crown, neck, collar, laptop and chair',
            ),
            after: posture(
              'placement-02.webp',
              2000,
              1500,
              'The same drawings with device ideas in blue at those places: ear clips and hooks, a glasses clip, headband sensors, a necklace, collar clips, a laptop camera linked to a wristband, and a chair strap',
            ),
          },
          posture(
            'concepts-01.webp',
            2000,
            1500,
            'Shaded concept sketches of wearable devices: a square clip shown from the front and side, a round ear clip, a headband with a square sensor, two curved ear hooks, and a thin band that loops over both ears',
          ),
          posture(
            'form-studies.webp',
            2000,
            1500,
            'Five small white clay form studies of the ear hook, each with a different curve, on a gridded cutting mat',
          ),
          posture(
            'scan-01.webp',
            1418,
            901,
            'A 3D scan of the clay ear hook model open in Fusion 360: a smooth, curved C-shaped form shown as a gray mesh',
            '3D scan of the clay model',
          ),
          {
            type: 'row',
            items: [
              posture('print-01.webp', 1852, 2000, 'Two gray 3D-printed ear hook prototypes resting on a gridded cutting mat'),
              posture('print-02.webp', 1500, 2000, 'Side view of a gray 3D-printed prototype being worn, hooked over the top of the ear'),
            ],
          },
        ],
      },
      stages: [
        {
          title: 'User Interface',
          // Being reworked: left open for new screens.
          media: [],
        },
      ],
      solution: {
        lead: 'A wearable that gently reminds you of your bad posture.',
        body: [
          'The device sits on your ear and, once calibrated, gives you gentle haptic feedback when your posture is off for more than a set number of seconds.',
        ],
        media: [
          posture(
            'final-03.webp',
            1284,
            752,
            'The final Posture Guard earpiece with its five lights glowing and curved lines beside it showing the device vibrating',
          ),
        ],
      },
    },
  },
]
