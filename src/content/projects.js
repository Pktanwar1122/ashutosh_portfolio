/**
 * case studies, in display order.
 * add a project: put images in src/assets/projects/<slug>/, import them below, add an entry.
 * videos live in public/media/<slug>/ as <name>.webm + <name>.mp4 (fallback) + <name>.webp (poster),
 * and are referenced by their path without an extension.
 * the slug becomes the url: /work/<slug>/
 * `preview` is the clip shown beside the cursor on the home index; it falls back to the cover.
 * role, scope and year are optional: leave them out until they're confirmed and the page hides them.
 * set `showHero: false` when the cover is portrait and would crop badly as a wide hero.
 *
 * @typedef {import('next/image').StaticImageData} Img
 * @typedef {{
 *   image?: Img,
 *   video?: string,
 *   alt: string,
 *   caption?: string,
 *   layout?: 'full' | 'half' | 'third' | 'inset',
 *   ratio?: string,
 * }} GalleryItem
 * @typedef {{
 *   slug: string, title: string, category: string, discipline: string, client: string, role?: string,
 *   scope?: string, year?: string, cover: Img, coverAlt: string, hero?: Img, heroAlt?: string,
 *   showHero?: boolean,
 *   body: string[], stat?: { from: string, to: string, label: string },
 *   preview?: { video: string },
 *   gallery?: GalleryItem[], draft?: boolean
 * }} Project
 */

// mumbai half marathon
import mhmRunnersRain from '@/assets/projects/mumbai-half-marathon/runners-rain.webp';
import mhmFinisher from '@/assets/projects/mumbai-half-marathon/finisher.webp';
import mhmTwoDays from '@/assets/projects/mumbai-half-marathon/two-days-to-go.webp';
import mhmAttention from '@/assets/projects/mumbai-half-marathon/attention-runners.webp';
import mhmThankYou from '@/assets/projects/mumbai-half-marathon/thank-you-mumbai.webp';
// weave the future
import wtfCover from '@/assets/projects/weave-the-future/cover-event.webp';
import wtfMadeOf from '@/assets/projects/weave-the-future/what-is-it-made-of.webp';
import wtfUpcycling from '@/assets/projects/weave-the-future/upcycling-edition.webp';
import wtfScreening from '@/assets/projects/weave-the-future/movie-screening.webp';
import wtfMuseum from '@/assets/projects/weave-the-future/museum-illustration.webp';
import wtfBaithak from '@/assets/projects/weave-the-future/musical-baithak.webp';
import wtfConversation from '@/assets/projects/weave-the-future/event-conversation.webp';
import wtfTextiles from '@/assets/projects/weave-the-future/event-textiles.webp';
// seven burgers
import sbStorefront from '@/assets/projects/seven-burgers/storefront-wide.webp';
import sbLogo from '@/assets/projects/seven-burgers/logo-lockup.webp';
import sbStacked from '@/assets/projects/seven-burgers/storefront-stacked.webp';
import sbInterior from '@/assets/projects/seven-burgers/interior.webp';
import sbReception from '@/assets/projects/seven-burgers/reception-burger.webp';
import sbMenusFlat from '@/assets/projects/seven-burgers/menus-flat.webp';
import sbMenusAngled from '@/assets/projects/seven-burgers/menus-angled.webp';
import sbPatternsFolded from '@/assets/projects/seven-burgers/patterns-folded.webp';
import sbPatternsSheets from '@/assets/projects/seven-burgers/patterns-sheets.webp';
import sbCups from '@/assets/projects/seven-burgers/cups.webp';
// currynama
import cnKebab from '@/assets/projects/currynama/kebab-platter.webp';
import cnPackaging from '@/assets/projects/currynama/packaging-boxes.webp';
import cnDiwaliSpread from '@/assets/projects/currynama/diwali-spread.webp';
import cnDiwaliRed from '@/assets/projects/currynama/diwali-red.webp';
import cnKarvachauth from '@/assets/projects/currynama/karvachauth.webp';
import cnThali from '@/assets/projects/currynama/vrat-thali.webp';
import cnDahi from '@/assets/projects/currynama/dahi-bowl.webp';
import cnPaneer from '@/assets/projects/currynama/paneer-festive.webp';
import cnVada from '@/assets/projects/currynama/sabudana-vada.webp';
// new delhi marathon
import ndmStartLine from '@/assets/projects/new-delhi-marathon/start-line.webp';
import ndmDearDelhi from '@/assets/projects/new-delhi-marathon/dear-delhi.webp';
import ndmGameOn from '@/assets/projects/new-delhi-marathon/game-on.webp';
import ndmBestTrack from '@/assets/projects/new-delhi-marathon/best-track.webp';
import ndmReceipt from '@/assets/projects/new-delhi-marathon/receipt.webp';
import ndmLessons from '@/assets/projects/new-delhi-marathon/lessons.webp';
import ndmSorry from '@/assets/projects/new-delhi-marathon/were-sorry.webp';
import ndmOneDayLeft from '@/assets/projects/new-delhi-marathon/one-day-left.webp';
import ndmEndingToday from '@/assets/projects/new-delhi-marathon/ending-today.webp';
import ndm24Hours from '@/assets/projects/new-delhi-marathon/24-hours.webp';
// l'étape mysuru
import ltPeloton from '@/assets/projects/letape-mysuru/peloton.webp';
import ltRiverRide from '@/assets/projects/letape-mysuru/river-ride.webp';
import ltFinishFist from '@/assets/projects/letape-mysuru/finish-fist.webp';
import ltRider from '@/assets/projects/letape-mysuru/rider-1220.webp';
import ltGoldenPass from '@/assets/projects/letape-mysuru/golden-pass.webp';
import ltSkodaRider from '@/assets/projects/letape-mysuru/skoda-rider.webp';
import ltAdventure from '@/assets/projects/letape-mysuru/ride-into-adventure.webp';
import ltLockIn from '@/assets/projects/letape-mysuru/lock-in.webp';
import ltRaceDay from '@/assets/projects/letape-mysuru/race-day.webp';
// appu g
import agTitle from '@/assets/projects/appu-g/title.webp';
import agMural from '@/assets/projects/appu-g/mural.webp';
import agStory from '@/assets/projects/appu-g/story-panels.webp';
import agCreative1 from '@/assets/projects/appu-g/creative-1.webp';
import agCreative2 from '@/assets/projects/appu-g/creative-2.webp';
import agCreative3 from '@/assets/projects/appu-g/creative-3.webp';
// main mission
import mmRunners from '@/assets/projects/main-mission/runners-selfie.webp';
import mmRanAgain from '@/assets/projects/main-mission/we-ran-again.webp';
import mmRunHard from '@/assets/projects/main-mission/run-hard.webp';
// kailash kher
import kkSpotlight from '@/assets/projects/kailash-kher/spotlight.webp';
import kkCloseUp from '@/assets/projects/kailash-kher/close-up.webp';
import kkStageRays from '@/assets/projects/kailash-kher/stage-rays.webp';
// dhanda nyoliwala
import dnLowAngle from '@/assets/projects/dhanda-nyoliwala/cover-low-angle.webp';
import dnStage from '@/assets/projects/dhanda-nyoliwala/cover-stage.webp';
import dnRed from '@/assets/projects/dhanda-nyoliwala/cover-red.webp';
import dnConfetti from '@/assets/projects/dhanda-nyoliwala/cover-confetti.webp';
import dnConfettiBack from '@/assets/projects/dhanda-nyoliwala/cover-confetti-back.webp';
import dnCrowdWave from '@/assets/projects/dhanda-nyoliwala/crowd-wave.webp';
import dnPyro from '@/assets/projects/dhanda-nyoliwala/pyro.webp';
import dnRedMic from '@/assets/projects/dhanda-nyoliwala/red-mic.webp';
import dnHandUp from '@/assets/projects/dhanda-nyoliwala/hand-up.webp';
import dnRedPurple from '@/assets/projects/dhanda-nyoliwala/red-purple.webp';
import dnFrontStage from '@/assets/projects/dhanda-nyoliwala/front-stage.webp';

// gallery helpers: a looping vertical clip, and an image tile (4:5 poster by default)
function clip(path, alt, caption) {
  return { video: path, alt, caption, layout: 'third', ratio: 'aspect-[9/16]' };
}

function tile(image, alt, layout = 'third', ratio = 'aspect-[4/5]') {
  return { image, alt, layout, ratio };
}

function reel(name, alt) {
  return clip(`/media/weave-the-future/${name}`, alt);
}

/** @type {Project[]} */
const projects = [
  {
    slug: 'mumbai-half-marathon',
    category: 'Campaign',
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
    slug: 'new-delhi-marathon',
    category: 'Campaign',
    title: 'New Delhi Marathon',
    discipline: 'Campaign creatives, social & race content',
    client: 'Cognizant New Delhi Marathon',
    year: '2026–2027',
    cover: ndmStartLine,
    coverAlt: 'Runners streaming through the Cognizant New Delhi Marathon start arch at night',
    preview: { video: '/media/new-delhi-marathon/reel' },
    body: [
      'Campaign and social work for the Cognizant New Delhi Marathon — registration pushes, countdowns, community posts and race content for the capital’s marathon.',
    ],
    gallery: [
      tile(ndmDearDelhi, 'Dear Delhi — we’re bringing the country, you bring your story'),
      tile(ndmGameOn, 'Game on — pixel-art Delhi skyline sign-up creative'),
      tile(ndmBestTrack, 'The best track to your next PB'),
      clip('/media/new-delhi-marathon/reel', 'Race-day reel', 'Reels'),
      clip('/media/new-delhi-marathon/jersey-reveal', 'Race jersey reveal'),
      tile(ndmStartLine, 'Start line under the arch at night', 'third', 'aspect-[9/16]'),
      tile(ndmReceipt, 'Receipt creative — 37 early mornings, 0 excuses'),
      tile(ndmLessons, 'Lessons running has taught us — Teacher’s Day edition'),
      tile(ndmSorry, 'We’re sorry — we’ve got a spot waiting for you'),
      tile(ndm24Hours, '24 hours to go — race category pricing'),
      tile(ndmOneDayLeft, 'Registration offer ends tomorrow countdown'),
      tile(ndmEndingToday, 'Offer status — ending today'),
    ],
    draft: true,
  },
  {
    slug: 'weave-the-future',
    category: 'Campaign',
    title: 'Weave the Future',
    discipline: 'Campaign identity, social & event communication',
    client: 'Ministry of Textiles, Govt. of India',
    role: 'Creative Director',
    scope: 'Identity, social content, reels, event communication',
    year: '2025–2026',
    cover: wtfCover,
    coverAlt: 'Upcycled textile installation at Weave the Future',
    preview: { video: '/media/weave-the-future/key-visual' },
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
    slug: 'letape-mysuru',
    category: 'Campaign',
    title: 'L’Étape Mysuru',
    discipline: 'Event campaign & race-day content',
    client: 'L’Étape Mysuru by Tour de France',
    cover: ltPeloton,
    coverAlt: 'Peloton of cyclists riding towards the camera through Mysuru at dawn',
    body: [
      'Campaign creatives and race-day content for L’Étape Mysuru by Tour de France, presented by Skoda — from registration posts to the riders on the road.',
    ],
    gallery: [
      {
        image: ltRiverRide,
        alt: 'Cyclist riding past the river and paddy fields',
        caption: 'Race day',
      },
      tile(ltFinishFist, 'Rider raising a fist at the finish', 'third', 'aspect-[2/3]'),
      tile(ltRider, 'Rider 1220 leading a group', 'third', 'aspect-[2/3]'),
      tile(
        ltGoldenPass,
        'Winner holding the L’Étape Championship golden pass',
        'third',
        'aspect-[2/3]',
      ),
      {
        image: ltSkodaRider,
        alt: 'Rider in a Skoda jersey waving at the start',
        layout: 'full',
        ratio: 'aspect-[3/2]',
      },
      tile(ltAdventure, 'Ride into adventure campaign poster'),
      tile(ltLockIn, '2 days to lock in your ride creative'),
      tile(ltRaceDay, 'Race day is almost here creative'),
    ],
    draft: true,
  },
  {
    slug: 'seven-burgers',
    category: 'Branding',
    title: 'Seven Burgers',
    discipline: 'Brand identity',
    client: 'Seven Burgers',
    role: 'Creative Director',
    scope: 'Logo, identity system, menus, signage, packaging',
    year: '2024',
    // centred logo crops well to the portrait cards on /works
    cover: sbStacked,
    coverAlt: 'Stacked Seven Burgers logo above a restaurant storefront',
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
        image: sbStorefront,
        alt: 'Backlit Seven Burgers wordmark above a storefront',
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
    category: 'Social',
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
  {
    slug: 'appu-g',
    category: 'Branding',
    title: 'Appu G',
    discipline: 'Brand storytelling & social creatives',
    client: 'Appu G',
    cover: agTitle,
    coverAlt: 'Appu G — Jewellery Beyond Aesthetics title card with illustrated palms',
    body: [
      'Brand storytelling for Appu G, a jewellery house from West Bengal established in 1989 — an illustrated world of palaces, palms and Bengali craft built across social creatives.',
    ],
    gallery: [
      {
        image: agMural,
        alt: 'Illustrated mural — Crafted by Tradition, Adornment of Grace, Divine Origins',
        layout: 'full',
        ratio: 'aspect-[3/1]',
      },
      {
        image: agStory,
        alt: 'Story panels — a message from the past, Adornment, and Appu G’s Bengal roots',
        layout: 'full',
        ratio: 'aspect-[3/2]',
      },
      tile(agCreative1, 'Appu G social creative', 'third', 'aspect-[9/16]'),
      tile(agCreative2, 'Appu G social creative', 'third', 'aspect-[9/16]'),
      tile(agCreative3, 'Appu G social creative', 'third', 'aspect-[9/16]'),
    ],
    draft: true,
  },
  {
    slug: 'main-mission',
    category: 'Social',
    title: 'Main Mission',
    discipline: 'Run club content & brand partnerships',
    client: 'Main Mission',
    // from the project's own services slide
    scope:
      'Content pillars, creative direction, strategy & design, video editing, copywriting, monthly calendar, campaign ideation, execution',
    cover: mmRunners,
    coverAlt: 'Main Mission runners laughing together on the road after a run',
    preview: { video: '/media/main-mission/cult-run-club' },
    body: [
      'Content for Main Mission, a community run club — weekly runs, partner activations and the reels that keep the community showing up.',
    ],
    gallery: [
      tile(mmRanAgain, 'Life update: we ran again — Main Mission group photo'),
      tile(mmRunHard, 'Run hard, chill harder — Starbucks x Dineout x Main Mission'),
      clip('/media/main-mission/services', 'Services covered on the account'),
      clip('/media/main-mission/cult-run-club', 'Cult run club reel', 'Reels'),
      clip('/media/main-mission/hyrox', 'Hyrox athlete reel'),
      clip('/media/main-mission/wellbeing-nutrition', 'Wellbeing Nutrition partner reel'),
    ],
    draft: true,
  },
  {
    slug: 'kailash-kher',
    category: 'Music',
    title: 'Kailash Kher',
    discipline: 'Live show content',
    client: 'Kailash Kher',
    cover: kkSpotlight,
    coverAlt: 'Kailash Kher singing under a spotlight',
    // all stills are vertical, so the gallery carries the page instead of a wide hero
    showHero: false,
    body: ['Live show content for Kailash Kher.'],
    gallery: [
      tile(kkSpotlight, 'Kailash Kher singing under a spotlight', 'third', 'aspect-[9/16]'),
      tile(kkCloseUp, 'Kailash Kher close-up on stage', 'third', 'aspect-[9/16]'),
      tile(kkStageRays, 'Kailash Kher performing against light rays', 'third', 'aspect-[9/16]'),
    ],
    draft: true,
  },
  {
    slug: 'dhanda-nyoliwala',
    category: 'Music',
    title: 'Dhanda Nyoliwala',
    discipline: 'Live show content',
    client: 'Dhanda Nyoliwala',
    cover: dnLowAngle,
    coverAlt: 'Dhanda Nyoliwala performing on a confetti-covered stage',
    body: ['Live show content for Dhanda Nyoliwala — stage, crowd and pyro from his shows.'],
    gallery: [
      tile(dnStage, 'Performing in front of the stage screens', 'half', 'aspect-[3/2]'),
      tile(dnRed, 'Crowd lit red with phones up', 'half', 'aspect-[3/2]'),
      tile(dnPyro, 'Smiling on stage between pyro jets', 'third', 'aspect-square'),
      tile(dnCrowdWave, 'Waving to a packed arena from the stage', 'third', 'aspect-square'),
      tile(dnHandUp, 'Hand raised under red light', 'third', 'aspect-square'),
      tile(dnConfetti, 'Singing through falling confetti', 'half', 'aspect-[3/2]'),
      tile(dnConfettiBack, 'Pointing to the crowd as confetti falls', 'half', 'aspect-[3/2]'),
      tile(dnRedMic, 'Singing in red stage light', 'third', 'aspect-square'),
      tile(dnRedPurple, 'Performing under red and violet beams', 'third', 'aspect-square'),
      tile(dnFrontStage, 'Front of stage with the crew behind', 'third', 'aspect-square'),
    ],
    draft: true,
  },
];

export default projects;
