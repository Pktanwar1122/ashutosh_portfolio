/**
 * case studies, in display order.
 * add a project: put images in src/assets/projects/<slug>/, import them below, add an entry.
 * videos live in public/media/<slug>/ (mp4 + jpg poster) and are referenced by path.
 * the slug becomes the url: /work/<slug>/
 *
 * @typedef {import('next/image').StaticImageData} Img
 * @typedef {{
 *   image?: Img,
 *   video?: string,
 *   poster?: string,
 *   alt: string,
 *   caption?: string,
 *   layout?: 'full' | 'half' | 'third' | 'inset',
 *   ratio?: string,
 * }} GalleryItem
 * @typedef {{
 *   slug: string, title: string, discipline: string, client: string, role: string,
 *   scope: string, year: string, cover: Img, coverAlt: string, hero?: Img, heroAlt?: string,
 *   body: string[], stat?: { from: string, to: string, label: string },
 *   gallery?: GalleryItem[], draft?: boolean
 * }} Project
 */

// mumbai half marathon
import mhmRunnersRain from '@/assets/projects/mumbai-half-marathon/runners-rain.jpg';
import mhmFinisher from '@/assets/projects/mumbai-half-marathon/finisher.jpg';
import mhmTwoDays from '@/assets/projects/mumbai-half-marathon/two-days-to-go.jpg';
import mhmAttention from '@/assets/projects/mumbai-half-marathon/attention-runners.jpg';
import mhmThankYou from '@/assets/projects/mumbai-half-marathon/thank-you-mumbai.jpg';
// weave the future
import wtfCover from '@/assets/projects/weave-the-future/cover-event.jpg';
import wtfMadeOf from '@/assets/projects/weave-the-future/what-is-it-made-of.jpg';
import wtfUpcycling from '@/assets/projects/weave-the-future/upcycling-edition.jpg';
import wtfScreening from '@/assets/projects/weave-the-future/movie-screening.jpg';
import wtfMuseum from '@/assets/projects/weave-the-future/museum-illustration.jpg';
import wtfBaithak from '@/assets/projects/weave-the-future/musical-baithak.jpg';
import wtfConversation from '@/assets/projects/weave-the-future/event-conversation.jpg';
import wtfTextiles from '@/assets/projects/weave-the-future/event-textiles.jpg';
// seven burgers
import sbStorefront from '@/assets/projects/seven-burgers/storefront-wide.jpg';
import sbLogo from '@/assets/projects/seven-burgers/logo-lockup.jpg';
import sbStacked from '@/assets/projects/seven-burgers/storefront-stacked.jpg';
import sbInterior from '@/assets/projects/seven-burgers/interior.jpg';
import sbReception from '@/assets/projects/seven-burgers/reception-burger.jpg';
import sbMenusFlat from '@/assets/projects/seven-burgers/menus-flat.jpg';
import sbMenusAngled from '@/assets/projects/seven-burgers/menus-angled.jpg';
import sbPatternsFolded from '@/assets/projects/seven-burgers/patterns-folded.jpg';
import sbPatternsSheets from '@/assets/projects/seven-burgers/patterns-sheets.jpg';
import sbCups from '@/assets/projects/seven-burgers/cups.jpg';
// currynama
import cnKebab from '@/assets/projects/currynama/kebab-platter.jpg';
import cnPackaging from '@/assets/projects/currynama/packaging-boxes.jpg';
import cnDiwaliSpread from '@/assets/projects/currynama/diwali-spread.jpg';
import cnDiwaliRed from '@/assets/projects/currynama/diwali-red.jpg';
import cnKarvachauth from '@/assets/projects/currynama/karvachauth.jpg';
import cnThali from '@/assets/projects/currynama/vrat-thali.jpg';
import cnDahi from '@/assets/projects/currynama/dahi-bowl.jpg';
import cnPaneer from '@/assets/projects/currynama/paneer-festive.jpg';
import cnVada from '@/assets/projects/currynama/sabudana-vada.jpg';

// short helper for the weave the future reels
function reel(name, alt) {
  return {
    video: `/media/weave-the-future/${name}.mp4`,
    poster: `/media/weave-the-future/${name}.jpg`,
    alt,
    layout: 'third',
    ratio: 'aspect-[9/16]',
  };
}

/** @type {Project[]} */
const projects = [
  {
    slug: 'mumbai-half-marathon',
    title: 'Mumbai Half Marathon',
    discipline: 'Campaign creatives, social & race-day content',
    client: 'NEB Sports',
    role: 'Creative Director',
    scope: 'Campaign, social, event communication',
    year: '2025–2026',
    cover: mhmRunnersRain,
    coverAlt: 'Runners in yellow race tees running through monsoon rain in Mumbai',
    body: [
      'Creative direction for the Mumbai Half Marathon by NEB Sports — a campaign built around the city itself, from countdown and registration creatives to race-day coverage in the monsoon.',
      'Placeholder — add the brief, the idea, what was made and the results.',
    ],
    gallery: [
      {
        image: mhmFinisher,
        alt: 'Finisher celebrating with arms outstretched and medal',
        caption: 'Race day',
      },
      {
        image: mhmTwoDays,
        alt: 'Two days to go countdown creative at the Gateway of India',
        layout: 'third',
        ratio: 'aspect-[4/5]',
      },
      {
        image: mhmAttention,
        alt: 'Attention runners registration creative',
        layout: 'third',
        ratio: 'aspect-[4/5]',
      },
      {
        image: mhmThankYou,
        alt: 'Thank you Mumbai creative with a kaali-peeli taxi',
        layout: 'third',
        ratio: 'aspect-[4/5]',
      },
    ],
    draft: true,
  },
  {
    slug: 'weave-the-future',
    title: 'Weave the Future',
    discipline: 'Campaign identity, social & event communication',
    client: 'Ministry of Textiles, Govt. of India',
    role: 'Creative Director',
    scope: 'Identity, social content, reels, event communication',
    year: '2025–2026',
    cover: wtfCover,
    coverAlt: 'Upcycled textile installation at Weave the Future',
    body: [
      'Weave the Future is a Ministry of Textiles initiative on sustainable and upcycled textiles. The work spans the campaign identity, social content, reels and communication for the events at the National Crafts Museum, New Delhi.',
      'Placeholder — add the brief, the idea, what was made and the results.',
    ],
    gallery: [
      reel('key-visual', 'Weave the Future key visual animation'),
      reel('reimagining', 'Upcycling — typographic reel'),
      reel('textile-waste', 'Reel on textile waste'),
      {
        image: wtfMadeOf,
        alt: 'What is it made of? garment tag creative',
        layout: 'third',
        ratio: 'aspect-[4/5]',
      },
      {
        image: wtfUpcycling,
        alt: 'Call for brands — Upcycling Edition poster',
        layout: 'third',
        ratio: 'aspect-[4/5]',
      },
      {
        image: wtfScreening,
        alt: 'Independence Day movie screening poster',
        layout: 'third',
        ratio: 'aspect-[4/5]',
      },
      reel('banana-labs', 'Featured brands reel'),
      reel('tie-dye', 'Workshop and materials reel'),
      reel('installation', 'Installations and material library reel'),
      {
        image: wtfMuseum,
        alt: 'Illustrated National Crafts Museum entrance',
        layout: 'half',
        ratio: 'aspect-[4/5]',
      },
      {
        image: wtfBaithak,
        alt: 'A Musical Baithak invitation',
        layout: 'half',
        ratio: 'aspect-[4/5]',
      },
      {
        image: wtfConversation,
        alt: 'Designer in conversation with visitors at the event',
        layout: 'half',
        ratio: 'aspect-square',
        caption: 'On ground',
      },
      {
        image: wtfTextiles,
        alt: 'Handloom textiles displayed at a brand stall',
        layout: 'half',
        ratio: 'aspect-square',
      },
    ],
    draft: true,
  },
  {
    slug: 'seven-burgers',
    title: 'Seven Burgers',
    discipline: 'Brand identity',
    client: 'Seven Burgers',
    role: 'Creative Director',
    scope: 'Logo, identity system, menus, signage, packaging',
    year: '2024',
    cover: sbStorefront,
    coverAlt: 'Backlit Seven Burgers logo above a restaurant storefront',
    body: [
      'A brand identity for Seven Burgers — a stencil-cut wordmark with a burger mark, a blue, cream and yellow palette, line patterns, and the system carried across signage, interiors, menus and packaging.',
      'Placeholder — add the brief, the idea and the outcome.',
    ],
    gallery: [
      {
        image: sbLogo,
        alt: 'Seven Burgers wordmark over a burger being handed across a counter',
        caption: 'Identity',
      },
      {
        image: sbStacked,
        alt: 'Stacked Seven Burgers logo on a storefront',
        layout: 'half',
        ratio: 'aspect-[4/3]',
      },
      {
        image: sbCups,
        alt: 'Branded paper cups in blue, white and yellow',
        layout: 'half',
        ratio: 'aspect-[4/3]',
      },
      { image: sbInterior, alt: 'Restaurant interior with Seven Burgers sign', caption: 'Space' },
      {
        image: sbReception,
        alt: 'Reception sign and a cheeseburger',
        layout: 'inset',
        ratio: 'aspect-[16/9]',
      },
      { image: sbMenusFlat, alt: 'Desserts, drinks and food menus', caption: 'Menus' },
      { image: sbMenusAngled, alt: 'Angled view of menu cards' },
      {
        image: sbPatternsFolded,
        alt: 'Folded sheets with blue line patterns',
        layout: 'half',
        ratio: 'aspect-[4/3]',
        caption: 'Pattern system',
      },
      {
        image: sbPatternsSheets,
        alt: 'Sheets of blue line patterns',
        layout: 'half',
        ratio: 'aspect-[4/3]',
      },
    ],
    draft: true,
  },
  {
    slug: 'currynama',
    title: 'CurryNama',
    discipline: 'Social content & food campaigns',
    client: 'CurryNama by Seven Seas',
    role: 'Creative Director',
    scope: 'Social content, festive campaigns, food styling & photography direction',
    year: '2024–2026',
    cover: cnKebab,
    coverAlt: 'Veg kebab platter with CurryNama packaging on a green tiled table',
    body: [
      'Social and festive campaign content for CurryNama by Seven Seas — art-directed food photography that puts the packaging and the dishes on the same table.',
      'Placeholder — add the brief, the idea and the results.',
    ],
    gallery: [
      {
        image: cnPackaging,
        alt: 'CurryNama boxes and tubs with food',
        layout: 'half',
        ratio: 'aspect-square',
      },
      {
        image: cnDiwaliSpread,
        alt: 'Diwali spread with CurryNama boxes and jars',
        layout: 'half',
        ratio: 'aspect-square',
      },
      {
        image: cnKarvachauth,
        alt: 'Karvachauth campaign creative',
        layout: 'third',
        ratio: 'aspect-square',
      },
      {
        image: cnThali,
        alt: 'Vrat thali on a yellow background',
        layout: 'third',
        ratio: 'aspect-square',
      },
      {
        image: cnDahi,
        alt: 'Dahi bowl in a green ceramic plate',
        layout: 'third',
        ratio: 'aspect-square',
      },
      {
        image: cnDiwaliRed,
        alt: 'Festive table with CurryNama boxes on red',
        layout: 'third',
        ratio: 'aspect-square',
      },
      {
        image: cnPaneer,
        alt: 'Paneer curry in a copper bowl',
        layout: 'third',
        ratio: 'aspect-square',
      },
      {
        image: cnVada,
        alt: 'Sabudana vada on branded paper',
        layout: 'third',
        ratio: 'aspect-square',
      },
    ],
    draft: true,
  },
];

export default projects;
