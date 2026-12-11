/**
 * case studies, in display order.
 * add a project: put images in src/assets/projects/<slug>/, import them below, add an entry.
 * the slug becomes the url: /work/<slug>/
 *
 * @typedef {import('next/image').StaticImageData} Img
 * @typedef {{ image: Img, alt: string, caption?: string, layout?: 'full' | 'half' | 'inset', isVideo?: boolean }} GalleryItem
 * @typedef {{
 *   slug: string, title: string, discipline: string, client: string, role: string,
 *   scope: string, year: string, cover: Img, coverAlt: string, hero?: Img, heroAlt?: string,
 *   body: string[], stat?: { from: string, to: string, label: string },
 *   gallery?: GalleryItem[], draft?: boolean
 * }} Project
 */

// cognizant new delhi marathon
import marathonHero from '@/assets/projects/cognizant-new-delhi-marathon/marathon-hero.jpg';
import chuncheon from '@/assets/projects/cognizant-new-delhi-marathon/chuncheon.jpg';
import startPossible from '@/assets/projects/cognizant-new-delhi-marathon/start-possible.jpg';
import startLine from '@/assets/projects/cognizant-new-delhi-marathon/start-line.jpg';
import rioOutdoor from '@/assets/projects/cognizant-new-delhi-marathon/rio-outdoor.jpg';
import trackShoe from '@/assets/projects/cognizant-new-delhi-marathon/track-shoe.jpg';
// other projects
import pehchaan from '@/assets/projects/we-the-future/pehchaan.jpg';
import structura from '@/assets/projects/selected-brand-project/structura.jpg';
import music from '@/assets/projects/music-and-entertainment/music.jpg';
import smpw from '@/assets/projects/smpw-usa/smpw.jpg';
import photography from '@/assets/projects/selected-photography/photography.jpg';

/** @type {Project[]} */
const projects = [
  {
    slug: 'cognizant-new-delhi-marathon',
    title: 'Cognizant New Delhi Marathon',
    discipline: 'Creative direction, campaign strategy & communication',
    client: 'NEB Sports',
    role: 'Creative Director',
    scope: 'Campaigns, strategy, digital & outdoor',
    year: '2025–2026',
    cover: marathonHero,
    coverAlt: 'Marathon runners passing large outdoor campaign billboards',
    body: [
      'Led the creative direction and digital communication for the Cognizant New Delhi Marathon, developing campaign narratives and overseeing a consistent visual language across social media, event communication and outdoor advertising.',
      'My responsibilities included campaign conceptualisation, content strategy, creative team direction and quality oversight across the campaign’s visual deliverables.',
    ],
    stat: { from: '7K', to: '23K', label: 'Instagram community growth' },
    gallery: [
      { image: chuncheon, alt: 'Halftone runner poster in red and blue', layout: 'half' },
      { image: startPossible, alt: 'Runner in a red campaign key visual', layout: 'half' },
      {
        image: startLine,
        alt: 'Runners leaving the start line',
        caption: 'Campaign film',
        isVideo: true,
      },
      {
        image: rioOutdoor,
        alt: 'Outdoor screens and bus-shelter posters along the race route',
        caption: 'Outdoor',
        layout: 'inset',
      },
      {
        image: trackShoe,
        alt: 'Close-up of a runner’s shoe striking the track',
        caption: 'Digital campaign',
        isVideo: true,
      },
    ],
  },
  {
    slug: 'we-the-future',
    title: 'We the Future',
    discipline: 'Culture & communication',
    client: 'We The Future',
    role: 'Creative Director',
    scope: 'Culture & communication',
    year: '2025',
    cover: pehchaan,
    coverAlt: 'Exhibition poster with a red textile pattern',
    body: [
      'Placeholder — replace with the We the Future write-up: the brief, the idea, what was made and the result.',
    ],
    draft: true,
  },
  {
    slug: 'selected-brand-project',
    title: 'Selected Brand Project',
    discipline: 'Brand development',
    client: 'Confidential',
    role: 'Creative Director',
    scope: 'Brand development',
    year: '2024',
    cover: structura,
    coverAlt: 'Grey branded tote, boxes and stationery',
    body: [
      'Placeholder — replace with the brand project write-up: the brief, the idea, what was made and the result.',
    ],
    draft: true,
  },
  {
    slug: 'music-and-entertainment',
    title: 'Music & Entertainment',
    discipline: 'Campaigns & art direction',
    client: 'TBD',
    role: 'Creative Director',
    scope: 'Campaigns & art direction',
    year: '2024',
    cover: music,
    coverAlt: 'Performer in a cap lit in orange light',
    body: [
      'Placeholder — replace with the music & entertainment write-up: the brief, the idea, what was made and the result.',
    ],
    draft: true,
  },
  {
    slug: 'smpw-usa',
    title: 'SMPW, USA',
    discipline: 'Marketing & digital',
    client: 'SMPW',
    role: 'Creative Director',
    scope: 'Marketing & digital',
    year: '2023',
    cover: smpw,
    coverAlt: 'Website layouts for an industrial steel brand',
    body: [
      'Placeholder — replace with the SMPW write-up: the brief, the idea, what was made and the result.',
    ],
    draft: true,
  },
  {
    slug: 'selected-photography',
    title: 'Selected Photography',
    discipline: 'Image making & production',
    client: 'Various',
    role: 'Director & Photographer',
    scope: 'Image making & production',
    year: '2019–2026',
    cover: photography,
    coverAlt: 'Sports car in a tunnel of striped light',
    body: [
      'Placeholder — replace with the photography write-up: the brief, the idea, what was made and the result.',
    ],
    draft: true,
  },
];

export default projects;
