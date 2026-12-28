/**
 * case studies, in display order (N’001, N’002 …). the order here drives the home index,
 * the stills grid, project codes and next-project links.
 *
 * add a project: put images in src/assets/projects/<slug>/, import them below, add an entry.
 * videos live in public/media/<slug>/ as <name>.webm + <name>.mp4 + <name>.webp (poster);
 * their sizes come from content/videos.json, written by the encode script.
 *
 * - `cover`    the brand's main picture: home preview, stills grid, page hero and share card.
 * - `intro`    the write-up, one string per paragraph. copy is supplied by ashutosh: don't rewrite it.
 * - `stats`    optional results shown under the write-up; `highlight` marks the lime figure.
 * - `gallery`  rows of media. a row of 1 runs full width, 2 or 3 sit side by side at equal height
 *              and keep their own aspect ratios (nothing is cropped).
 * - `details`  label/value rows at the top; leave a row out rather than leaving it empty.
 *
 * @typedef {import('next/image').StaticImageData} Img
 * @typedef {{ image: Img, alt: string } | { video: string, alt: string, width: number, height: number, audio: boolean }} GalleryItem
 * @typedef {{ value: string, label: string, highlight?: boolean }} Stat
 * @typedef {{
 *   slug: string, title: string, discipline: string, seoTitle: string, description: string,
 *   details: { label: string, value: string }[],
 *   cover: Img, coverAlt: string,
 *   intro: string[], stats?: Stat[], gallery: GalleryItem[][],
 * }} Project
 */

import videos from '@/content/videos.json';

// cognizant new delhi marathon
import ndmStartLine from '@/assets/projects/new-delhi-marathon/start-line.webp';
import ndmGameOn from '@/assets/projects/new-delhi-marathon/game-on.webp';
import ndmBestTrack from '@/assets/projects/new-delhi-marathon/best-track.webp';
import ndmHighFive from '@/assets/projects/new-delhi-marathon/high-five.webp';
import ndmReceipt from '@/assets/projects/new-delhi-marathon/receipt.webp';
import ndmLessons from '@/assets/projects/new-delhi-marathon/lessons.webp';
import ndmDearDelhi from '@/assets/projects/new-delhi-marathon/dear-delhi.webp';
import ndmSorry from '@/assets/projects/new-delhi-marathon/were-sorry.webp';
import ndmOneDayLeft from '@/assets/projects/new-delhi-marathon/one-day-left.webp';
import ndmEndingToday from '@/assets/projects/new-delhi-marathon/ending-today.webp';
import ndmFeed1 from '@/assets/projects/new-delhi-marathon/feed-1.webp';
import ndmFeed2 from '@/assets/projects/new-delhi-marathon/feed-2.webp';
import ndmFeed3 from '@/assets/projects/new-delhi-marathon/feed-3.webp';
// weave the future
import wtfCover from '@/assets/projects/weave-the-future/cover-event.webp';
import wtfAnnounce from '@/assets/projects/weave-the-future/wtf4-announce.webp';
import wtfUpcycling from '@/assets/projects/weave-the-future/upcycling-edition.webp';
import wtfConversation from '@/assets/projects/weave-the-future/event-conversation.webp';
import wtfTextiles from '@/assets/projects/weave-the-future/event-textiles.webp';
import wtfMadeOf from '@/assets/projects/weave-the-future/what-is-it-made-of.webp';
import wtfCutPutly from '@/assets/projects/weave-the-future/cut-putly.webp';
import wtfInstallations from '@/assets/projects/weave-the-future/installations-invite.webp';
import wtfMarhammat from '@/assets/projects/weave-the-future/marhammat-workshop.webp';
import wtfScreening from '@/assets/projects/weave-the-future/movie-screening.webp';
import wtfBaithak from '@/assets/projects/weave-the-future/musical-baithak.webp';
import wtfMuseum from '@/assets/projects/weave-the-future/museum-illustration.webp';
// seven burgers
import sbLogo from '@/assets/projects/seven-burgers/logo-lockup.webp';
import sbPatternsSheets from '@/assets/projects/seven-burgers/patterns-sheets.webp';
import sbPatternsFolded from '@/assets/projects/seven-burgers/patterns-folded.webp';
import sbStorefront from '@/assets/projects/seven-burgers/storefront-wide.webp';
import sbStacked from '@/assets/projects/seven-burgers/storefront-stacked.webp';
import sbInterior from '@/assets/projects/seven-burgers/interior.webp';
import sbReception from '@/assets/projects/seven-burgers/reception-burger.webp';
import sbBoxTower from '@/assets/projects/seven-burgers/box-tower.webp';
import sbScanMe from '@/assets/projects/seven-burgers/scan-me.webp';
import sbWaitIsOver from '@/assets/projects/seven-burgers/wait-is-over.webp';
import sbTakeaway from '@/assets/projects/seven-burgers/takeaway-set.webp';
import sbWrapBlue from '@/assets/projects/seven-burgers/wrap-blue.webp';
import sbWrapYellow from '@/assets/projects/seven-burgers/wrap-yellow.webp';
import sbWrapPattern from '@/assets/projects/seven-burgers/wrap-pattern.webp';
import sbCups from '@/assets/projects/seven-burgers/cups.webp';
import sbCupsTiles from '@/assets/projects/seven-burgers/cups-tiles.webp';
import sbCupsHands from '@/assets/projects/seven-burgers/cups-hands.webp';
import sbCupsClear from '@/assets/projects/seven-burgers/cups-clear.webp';
import sbApron from '@/assets/projects/seven-burgers/apron.webp';
import sbMenusFlat from '@/assets/projects/seven-burgers/menus-flat.webp';
import sbMenusAngled from '@/assets/projects/seven-burgers/menus-angled.webp';
import sbStationery from '@/assets/projects/seven-burgers/stationery-flatlay.webp';
import sbWebHome from '@/assets/projects/seven-burgers/web-home.webp';
import sbWebFlavour from '@/assets/projects/seven-burgers/web-flavour.webp';
import sbWebIngredients from '@/assets/projects/seven-burgers/web-ingredients.webp';
import sbWebReviews from '@/assets/projects/seven-burgers/web-reviews.webp';
// main mission
import mmRunners from '@/assets/projects/main-mission/runners-selfie.webp';
import mmRanAgain from '@/assets/projects/main-mission/we-ran-again.webp';
import mmWhiteTees from '@/assets/projects/main-mission/white-tees.webp';
import mmHorsePortrait from '@/assets/projects/main-mission/horse-portrait.webp';
import mmHorseGroup from '@/assets/projects/main-mission/horse-group.webp';
import mmMatcha from '@/assets/projects/main-mission/matcha.webp';
import mmRunHard from '@/assets/projects/main-mission/run-hard.webp';
// currynama
import cnDiwaliRed from '@/assets/projects/currynama/diwali-red.webp';
import cnKebab from '@/assets/projects/currynama/kebab-platter.webp';
import cnDahi from '@/assets/projects/currynama/dahi-bowl.webp';
import cnPaneer from '@/assets/projects/currynama/paneer-festive.webp';
import cnVada from '@/assets/projects/currynama/sabudana-vada.webp';
import cnPackaging from '@/assets/projects/currynama/packaging-boxes.webp';
import cnKarvachauth from '@/assets/projects/currynama/karvachauth.webp';
import cnDiwaliSpread from '@/assets/projects/currynama/diwali-spread.webp';
import cnThali from '@/assets/projects/currynama/vrat-thali.webp';
// l'étape mysuru
import ltPeloton from '@/assets/projects/letape-mysuru/peloton.webp';
import ltAdventure from '@/assets/projects/letape-mysuru/ride-into-adventure.webp';
import ltLockIn from '@/assets/projects/letape-mysuru/lock-in.webp';
import ltRaceDay from '@/assets/projects/letape-mysuru/race-day.webp';
import ltRiverRide from '@/assets/projects/letape-mysuru/river-ride.webp';
import ltSkodaRider from '@/assets/projects/letape-mysuru/skoda-rider.webp';
import ltRider1220 from '@/assets/projects/letape-mysuru/rider-1220.webp';
import ltGoldenPass from '@/assets/projects/letape-mysuru/golden-pass.webp';
import ltFinishFist from '@/assets/projects/letape-mysuru/finish-fist.webp';
// appu g
import agTitle from '@/assets/projects/appu-g/title.webp';
import agMural from '@/assets/projects/appu-g/mural.webp';
import agStoryPanels from '@/assets/projects/appu-g/story-panels.webp';
import agCreative1 from '@/assets/projects/appu-g/creative-1.webp';
import agCreative2 from '@/assets/projects/appu-g/creative-2.webp';
import agCreative3 from '@/assets/projects/appu-g/creative-3.webp';
// mumbai half marathon
import mhmRunnersRain from '@/assets/projects/mumbai-half-marathon/runners-rain.webp';
import mhmAttention from '@/assets/projects/mumbai-half-marathon/attention-runners.webp';
import mhmTwoDays from '@/assets/projects/mumbai-half-marathon/two-days-to-go.webp';
import mhmFinisher from '@/assets/projects/mumbai-half-marathon/finisher.webp';
import mhmThankYou from '@/assets/projects/mumbai-half-marathon/thank-you-mumbai.webp';
// kailash kher
import kkSpotlight from '@/assets/projects/kailash-kher/spotlight.webp';
import kkCloseUp from '@/assets/projects/kailash-kher/close-up.webp';
import kkStageRays from '@/assets/projects/kailash-kher/stage-rays.webp';
// dhanda nyoliwala
import dnLowAngle from '@/assets/projects/dhanda-nyoliwala/cover-low-angle.webp';
import dnConfettiLasers from '@/assets/projects/dhanda-nyoliwala/confetti-lasers.webp';
import dnRedMic from '@/assets/projects/dhanda-nyoliwala/red-mic.webp';
import dnHandUp from '@/assets/projects/dhanda-nyoliwala/hand-up.webp';
import dnRedPurple from '@/assets/projects/dhanda-nyoliwala/red-purple.webp';
import dnCrowdWave from '@/assets/projects/dhanda-nyoliwala/crowd-wave.webp';
import dnCrowdFront from '@/assets/projects/dhanda-nyoliwala/crowd-front.webp';
import dnConfettiBack from '@/assets/projects/dhanda-nyoliwala/confetti-back.webp';
import dnRedStage from '@/assets/projects/dhanda-nyoliwala/red-stage.webp';
import dnPyro from '@/assets/projects/dhanda-nyoliwala/pyro.webp';
import dnGreenSmoke from '@/assets/projects/dhanda-nyoliwala/green-smoke.webp';
import dnFrontStage from '@/assets/projects/dhanda-nyoliwala/front-stage.webp';

// a photo or creative in the gallery
function photo(image, alt) {
  return { image, alt };
}

// a video in the gallery; `path` is /media/<slug>/<name> without an extension
function film(path, alt) {
  const size = videos[path];
  if (!size) throw new Error(`no encoded video for ${path}: run scripts/encode.py`);
  return { video: path, alt, width: size.width, height: size.height, audio: size.audio };
}

// instagram growth figures share the same labels on every project
function growth(initial, current, percent) {
  return [
    { value: initial, label: 'Initial Instagram Followers' },
    { value: current, label: 'Current Instagram Followers' },
    { value: percent, label: 'Audience Growth', highlight: true },
  ];
}

/** @type {Project[]} */
const projects = [
  {
    slug: 'new-delhi-marathon',
    title: 'Cognizant New Delhi Marathon',
    discipline: 'Creative Direction, Marketing & Campaign Strategy',
    seoTitle: 'Cognizant New Delhi Marathon — Ashutosh Kumar',
    description:
      'Marketing and creative communication for the Cognizant New Delhi Marathon: campaigns, social media, production and race-day communication for NEB Sports.',
    details: [
      { label: 'Client', value: 'NEB Sports' },
      { label: 'Agency', value: 'Shift M' },
      { label: 'Role', value: 'Creative Director' },
      { label: 'Year', value: '2026–2027' },
      {
        label: 'Scope',
        value:
          'Integrated Marketing, Creative Direction, Campaign Strategy, Social Media, Outdoor Advertising & Production',
      },
    ],
    cover: ndmStartLine,
    coverAlt: 'Runners streaming through the Cognizant New Delhi Marathon start arch at night',
    intro: [
      'The Cognizant New Delhi Marathon is one of India’s most prestigious long-distance running events, bringing together elite athletes, international participants and thousands of runners from across the country in the national capital.',
      'As Creative Director, I led the marketing and creative communication for the event, overseeing campaign development, content strategy, social media management, photography and video production, outdoor advertising and race-day communication.',
      'The work extended across registration campaigns, charity initiatives, training runs and creative communication for brand partnerships involving ASICS, Optimum Nutrition and Wellbeing Nutrition.',
      'Working closely with the organising team at NEB Sports, we managed communication throughout the event cycle, strengthening the marathon’s digital presence, supporting participation and expanding its reach within the running community.',
    ],
    stats: growth('14K', '26K', '86%'),
    gallery: [
      [
        film('/media/new-delhi-marathon/reel', 'Race-day campaign reel'),
        photo(ndmGameOn, 'Game on — pixel-art Delhi skyline sign-up creative'),
        photo(ndmBestTrack, 'The best track to your next PB creative'),
      ],
      [
        photo(ndmHighFive, 'Runner high-fiving the crowd under the ASICS arch'),
        film('/media/new-delhi-marathon/jersey-reveal-2026', 'CNDM 2026 jersey reveal film'),
      ],
      [
        photo(ndmReceipt, 'Receipt creative — 37 early mornings, 0 excuses'),
        photo(ndmLessons, 'Lessons running has taught us — Teacher’s Day edition'),
        photo(ndmDearDelhi, 'Dear Delhi — we’re bringing the country, you bring your story'),
      ],
      [
        film('/media/new-delhi-marathon/jersey-reveal', 'Race jersey reveal film'),
        photo(ndmSorry, 'We’re sorry — we’ve got a spot waiting for you'),
      ],
      [
        film('/media/new-delhi-marathon/asics-ad', 'ASICS partner film'),
        film('/media/new-delhi-marathon/registration', 'Registration film'),
        photo(ndmOneDayLeft, 'Registration offer ends tomorrow countdown'),
      ],
      [
        photo(ndmFeed1, 'Instagram feed — registration and race-day posts'),
        photo(ndmEndingToday, 'Offer status — ending today'),
      ],
      [
        photo(ndmFeed2, 'Instagram feed — countdowns and reels'),
        photo(ndmFeed3, 'Instagram feed — offer and finish-line posts'),
      ],
    ],
  },
  {
    slug: 'weave-the-future',
    title: 'Weave the Future',
    discipline: 'Creative Direction, Cultural Marketing & Event Communication',
    seoTitle: 'Weave the Future — Ashutosh Kumar',
    description:
      'Creative direction and marketing communication for Weave the Future, a Ministry of Textiles initiative at the National Crafts Museum, generating over 2.8 million social media views.',
    details: [
      { label: 'Organisation', value: 'Ministry of Textiles, Government of India' },
      { label: 'Agency', value: 'Shift M' },
      { label: 'Role', value: 'Creative Director' },
      { label: 'Year', value: '2025–2026' },
      { label: 'Venue', value: 'National Crafts Museum, New Delhi' },
      {
        label: 'Scope',
        value:
          'Integrated Marketing, Creative Direction, Social Media, Visual Communication & Production',
      },
    ],
    cover: wtfCover,
    coverAlt: 'Upcycled textile installation at Weave the Future',
    intro: [
      'Weave the Future is an initiative of the Ministry of Textiles, Government of India, bringing together designers, independent fashion labels, artisans, industry professionals and audiences to celebrate Indian craftsmanship, sustainability and contemporary design.',
      'Hosted at the National Crafts Museum in New Delhi, the event features exhibitions, designer showcases, workshops, panel discussions, cultural performances and retail experiences.',
      'I led the creative direction and marketing communication across two editions, including the Upcycling Edition in August 2025 and Crafted for the Future in December 2026.',
      'The engagement involved developing campaign strategies, directing visual communication, managing social media and leading on-ground photography and film production. Our team also handled designer features, interviews, promotional campaigns, event branding and real-time coverage throughout the exhibition.',
      'The campaigns generated over 2.8 million combined social media views and supported strong visitor turnout across both editions.',
    ],
    stats: [
      { value: '2M+', label: 'August 2025 Social Media Views' },
      { value: '800K+', label: 'December 2026 Social Media Views' },
      { value: '2.8M+', label: 'Combined Social Media Views', highlight: true },
    ],
    gallery: [
      [film('/media/weave-the-future/event-film', 'Weave the Future event film')],
      [
        film('/media/weave-the-future/key-visual', 'Weave the Future key visual animation'),
        photo(wtfAnnounce, 'Weave the Future 4.0 announcement poster'),
        photo(wtfUpcycling, 'Call for brands — Upcycling Edition poster'),
      ],
      [
        photo(wtfConversation, 'Designer in conversation with visitors at the event'),
        photo(wtfTextiles, 'Handloom textiles displayed at a brand stall'),
      ],
      [
        film('/media/weave-the-future/designer-feature', 'Designer feature reel'),
        film('/media/weave-the-future/block-printing', 'Hands-on printing workshop reel'),
        film('/media/weave-the-future/visitor-moments', 'Natural dyeing workshop reel'),
      ],
      [
        photo(wtfMadeOf, 'What is it made of? garment tag creative'),
        photo(
          wtfCutPutly,
          'Cut-Putly installation illustration — crafting tomorrow from yesterday’s denim',
        ),
        photo(wtfInstallations, 'Experience the installations invitation'),
      ],
      [
        film('/media/weave-the-future/thrift-in', 'Upcycling typographic reel'),
        film('/media/weave-the-future/surplus-materials', 'Call to participate reel'),
      ],
      [
        photo(wtfMarhammat, 'Marhammat by Rafooghar workshop announcement'),
        photo(wtfScreening, 'Independence Day movie screening poster'),
        photo(wtfBaithak, 'A Musical Baithak invitation'),
      ],
      [
        photo(wtfMuseum, 'Illustrated National Crafts Museum entrance'),
        film(
          '/media/weave-the-future/heart-to-haat',
          'Brand showcase reel — upcycled lifestyle products',
        ),
        film('/media/weave-the-future/upcycling-promo', 'Garment feature reel'),
      ],
      [
        film(
          '/media/weave-the-future/fast-fashion',
          'Textile is our second skin — reel on textile waste',
        ),
        film(
          '/media/weave-the-future/disappearing-soundscapes',
          'Installations reel — The Lost Self Portrait',
        ),
      ],
    ],
  },
  {
    slug: 'seven-burgers',
    title: 'Seven Burgers',
    discipline: 'Brand Strategy, Visual Identity & Market Launch',
    seoTitle: 'Seven Burgers Brand Identity — Ashutosh Kumar',
    description:
      'End-to-end brand development and market launch for Seven Burgers: positioning, logo, visual identity, packaging, interiors, website direction and launch marketing.',
    details: [
      { label: 'Client', value: 'Seven Burgers' },
      { label: 'Agency', value: 'Social Pumpkin' },
      { label: 'Role', value: 'Brand & Creative Direction' },
      { label: 'Year', value: '2024' },
      {
        label: 'Scope',
        value:
          'Brand Strategy, Branding, Website Creative Direction, Packaging, Environmental Branding & Launch Marketing',
      },
    ],
    cover: sbLogo,
    coverAlt: 'Seven Burgers wordmark over a burger being handed across a counter',
    intro: [
      'Seven Burgers was an end-to-end brand development and market launch project, involving the creation of a new food and beverage brand from its earliest stages through to its commercial launch.',
      'I led the development of the brand’s positioning, logo, visual identity system and overall creative direction. The work extended across packaging, restaurant interiors, signage, menus, promotional material and the creative direction of its website.',
      'Alongside the branding, the assignment included developing the launch communication, social media strategy and marketing campaigns, as well as supporting the brand’s launch event.',
      'Seven Burgers successfully entered the market with an established physical and digital presence. Customers can now order directly through its website and through major food delivery platforms, including Swiggy and Zomato.',
    ],
    gallery: [
      [
        photo(sbPatternsSheets, 'Sheets of blue line patterns from the identity system'),
        photo(sbPatternsFolded, 'Folded sheets with blue line patterns'),
      ],
      [photo(sbStorefront, 'Backlit Seven Burgers wordmark above a storefront')],
      [
        photo(sbStacked, 'Stacked Seven Burgers logo above a restaurant storefront'),
        photo(sbInterior, 'Restaurant interior with the Seven Burgers sign'),
      ],
      [photo(sbReception, 'Reception sign beside a cheeseburger')],
      [
        photo(sbBoxTower, 'Burger on a tower of branded boxes'),
        photo(sbScanMe, 'Burger in a scan-me sleeve with a QR code'),
        photo(sbWaitIsOver, 'The wait is over launch creative'),
      ],
      [photo(sbTakeaway, 'Takeaway bag, menu, cup and fry pouch')],
      [
        photo(sbWrapBlue, 'Blue striped burger wraps'),
        photo(sbWrapYellow, 'Yellow striped burger wraps'),
        photo(sbWrapPattern, 'Patterned burger wraps on yellow'),
      ],
      [
        photo(sbCups, 'Branded paper cups in blue, white and yellow'),
        photo(sbCupsTiles, 'Paper cups with a blue tile pattern'),
      ],
      [
        photo(sbCupsHands, 'Hands holding branded coffee cups'),
        photo(sbCupsClear, 'Coffee cup and a clear cup on blue stools'),
        photo(sbApron, 'Branded apron and pepper mill'),
      ],
      [photo(sbMenusFlat, 'Desserts, drinks and food menus')],
      [
        photo(sbMenusAngled, 'Angled view of menu cards'),
        photo(sbStationery, 'Menu, mug, cards and flyer flat lay'),
      ],
      [
        photo(sbWebHome, 'Website home page — grilling everyday'),
        photo(sbWebFlavour, 'Website — bigger, juicier, better'),
      ],
      [
        photo(sbWebIngredients, 'Website — best burger in town'),
        photo(sbWebReviews, 'Website — delivery partners and customer reviews'),
      ],
    ],
  },
  {
    slug: 'main-mission',
    title: 'Main Mission',
    discipline: 'Community Marketing, Content Strategy & Brand Partnerships',
    seoTitle: 'Main Mission — Ashutosh Kumar',
    description:
      'Creative direction and social media marketing for Main Mission, a Bengaluru running and lifestyle community that grew from 30K to 42K Instagram followers.',
    details: [
      { label: 'Client', value: 'Main Mission' },
      { label: 'Agency', value: 'Shift M' },
      { label: 'Role', value: 'Creative Director' },
      { label: 'Location', value: 'Bengaluru, India' },
      {
        label: 'Scope',
        value:
          'Community Marketing, Content Strategy, Creative Direction, Social Media & Brand Activations',
      },
    ],
    cover: mmRunners,
    coverAlt: 'Main Mission runners laughing together on the road after a run',
    intro: [
      'Formerly known as Indiranagar Run Club, Main Mission is one of Bengaluru’s prominent premium running and lifestyle communities, bringing together fitness enthusiasts, young professionals and socially active audiences through curated runs, experiences and brand activations.',
      'The engagement involved leading the community’s creative direction and social media marketing, with responsibility for content strategy, campaign development, monthly planning, design, copywriting and video production.',
      'During this period, Main Mission collaborated with brands including Starbucks and Dineout. Our team directed the creative communication and content surrounding these partnerships, integrating brand activations into the community’s existing experiences.',
      'The Instagram community grew from 30,000 to 42,000 followers during the engagement, representing a 40% increase in audience size.',
    ],
    stats: growth('30K', '42K', '40%'),
    gallery: [
      [
        film('/media/main-mission/cult-run-club', 'Community run club reel'),
        photo(mmRanAgain, 'Life update: we ran again — Main Mission group photo'),
      ],
      [photo(mmWhiteTees, 'Runners in white tees smiling mid-run')],
      [
        photo(mmHorsePortrait, 'Community member with a horse at golden hour'),
        photo(mmHorseGroup, 'Members walking with a horse during a Main Mission experience'),
      ],
      [
        film('/media/main-mission/hyrox', 'Hyrox athlete reel'),
        film('/media/main-mission/services', 'Services covered on the account'),
        photo(mmMatcha, 'Matcha drink after a run'),
      ],
      [
        photo(mmRunHard, 'Run hard, chill harder — Starbucks x Dineout x Main Mission'),
        film('/media/main-mission/wellbeing-nutrition', 'Wellbeing Nutrition partner reel'),
      ],
    ],
  },
  {
    slug: 'currynama',
    title: 'CurryNama by Seven Seas',
    discipline: 'Art Direction, Food Marketing & Digital Strategy',
    seoTitle: 'CurryNama by Seven Seas — Ashutosh Kumar',
    description:
      'Social media management, marketing strategy and creative direction for CurryNama by Seven Seas, a premium cloud kitchen brand across Delhi NCR.',
    details: [
      { label: 'Client', value: 'CurryNama by Seven Seas' },
      { label: 'Agency', value: 'Social Pumpkin' },
      { label: 'Role', value: 'Creative & Marketing Direction' },
      { label: 'Duration', value: '6–7 Months' },
      {
        label: 'Scope',
        value:
          'Social Media Management, Marketing Strategy, Creative Direction, Photography & Content Production',
      },
    ],
    cover: cnDiwaliRed,
    coverAlt: 'Festive table with CurryNama boxes and jars on red',
    intro: [
      'CurryNama by Seven Seas is a premium cloud kitchen brand operating across multiple outlets in Delhi NCR, specialising in Indian cuisine and premium food delivery experiences.',
      'Over a period of six to seven months, I oversaw the brand’s social media management, marketing strategy and overall creative direction, managing its communication across digital platforms.',
      'The responsibilities included monthly content strategy, campaign conceptualisation, photography direction, food styling, creative production and promotional communication. Working closely with the design and production teams, we developed campaigns around product offerings, seasonal menus, festive occasions and customer engagement.',
      'The engagement focused on strengthening CurryNama’s premium positioning, maintaining consistency across its digital presence and supporting its marketing objectives across multiple locations.',
    ],
    gallery: [
      [photo(cnKebab, 'Veg kebab platter with CurryNama packaging on a green tiled table')],
      [
        photo(cnDahi, 'Dahi bowl in a green ceramic plate'),
        photo(cnPaneer, 'Paneer curry in a copper bowl'),
        photo(cnVada, 'Sabudana vada on branded paper'),
      ],
      [
        photo(cnPackaging, 'CurryNama boxes and tubs with food'),
        photo(cnKarvachauth, 'Karva Chauth campaign creative'),
      ],
      [
        photo(cnDiwaliSpread, 'Diwali spread with CurryNama boxes and jars'),
        photo(cnThali, 'Vrat thali on a yellow background'),
      ],
    ],
  },
  {
    slug: 'letape-mysuru',
    title: 'L’Étape Mysuru by Tour de France',
    discipline: 'Launch Marketing, Creative Direction & Event Campaign',
    seoTitle: 'L’Étape Mysuru by Tour de France — Ashutosh Kumar',
    description:
      'Launch marketing and creative direction for L’Étape Mysuru by Tour de France, introducing the international cycling event to India’s cycling community.',
    details: [
      { label: 'Client', value: 'NEB Sports' },
      { label: 'Agency', value: 'Shift M' },
      { label: 'Role', value: 'Creative Director' },
      {
        label: 'Scope',
        value:
          'Launch Marketing, Campaign Strategy, Creative Direction, Social Media & Event Communication',
      },
    ],
    cover: ltPeloton,
    coverAlt: 'Peloton of cyclists riding towards the camera through Mysuru at dawn',
    intro: [
      'L’Étape by Tour de France is an international cycling event series associated with one of the most prestigious sporting competitions in the world, the Tour de France.',
      'As NEB Sports brought the international sporting property to Mysuru, India, our team was responsible for its marketing and creative communication, introducing the event to the Indian cycling community.',
      'I led the creative direction and campaign strategy across the launch, registration phase, participant engagement and event coverage. The assignment involved developing its digital presence, directing promotional content and managing communication in line with the established international brand identity.',
      'The campaign supported the successful staging of L’Étape Mysuru, bringing the Tour de France experience to cycling enthusiasts and competitive riders in India.',
    ],
    gallery: [
      [
        photo(ltAdventure, 'Ride into adventure campaign poster'),
        photo(ltLockIn, '2 days to lock in your ride creative'),
        photo(ltRaceDay, 'Race day is almost here creative'),
      ],
      [
        photo(ltRiverRide, 'Rider crossing a river bridge through green fields'),
        photo(ltSkodaRider, 'Rider waving mid-race beside the peloton'),
      ],
      [
        photo(ltRider1220, 'Rider 1220 leading a group up the road'),
        photo(ltGoldenPass, 'Rider holding up the L’Étape Championship golden pass'),
        photo(ltFinishFist, 'Rider raising a fist at the finish line'),
      ],
    ],
  },
  {
    slug: 'appu-g',
    title: 'Appu G',
    discipline: 'Brand Storytelling, 3D Product Visualisation & Launch Communication',
    seoTitle: 'Appu G Jewellery — Ashutosh Kumar',
    description:
      'Digital launch and creative direction for Appu G, a West Bengal jewellery house since 1989: brand storytelling, 3D product visualisation and launch films.',
    details: [
      { label: 'Client', value: 'Appu G' },
      { label: 'Agency', value: 'Shift M' },
      { label: 'Role', value: 'Creative Director' },
      {
        label: 'Scope',
        value:
          'Brand Strategy, Creative Direction, 3D Modelling, Product Visualisation, Storytelling & Digital Launch',
      },
    ],
    cover: agTitle,
    coverAlt: 'Appu G — Jewellery Beyond Aesthetics title card with illustrated palms',
    intro: [
      'Established in 1989, Appu G is a jewellery house from West Bengal with a heritage rooted in traditional Indian craftsmanship and jewellery design.',
      'The assignment involved developing the brand’s digital launch and establishing a contemporary creative identity that communicated its heritage, craftsmanship and product offering to a wider audience.',
      'I led the creative direction across brand storytelling, campaign conceptualisation and product presentation, working with designers and 3D artists to develop detailed product models, digital environments, motion graphics and promotional films.',
      'The work brought together traditional craftsmanship and contemporary production techniques, creating a cohesive visual presence across the brand’s launch campaign, social media and digital product communication.',
    ],
    gallery: [
      [
        film('/media/appu-g/silver-bloom', '3D film — silver floral pendant growing in a garden'),
        photo(agCreative1, 'Appu G jewellery creative'),
        film('/media/appu-g/ganesha-idol', '3D film — golden Ganesha idol by a forest lake'),
      ],
      [photo(agMural, 'Illustrated mural of tradition, grace and lineage')],
      [
        photo(agCreative2, 'Appu G jewellery creative'),
        photo(agStoryPanels, 'Illustrated brand story panels with a map of India'),
        photo(agCreative3, 'Appu G jewellery creative'),
      ],
    ],
  },
  {
    slug: 'mumbai-half-marathon',
    title: 'Mumbai Half Marathon',
    discipline: 'Campaign Creatives, Social & Race-Day Content',
    seoTitle: 'Mumbai Half Marathon — Ashutosh Kumar',
    description:
      'Marketing and creative communication for the Mumbai Half Marathon by NEB Sports, growing its Instagram audience from 5K to 11K followers.',
    details: [
      { label: 'Client', value: 'NEB Sports' },
      { label: 'Agency', value: 'Shift M' },
      { label: 'Role', value: 'Creative Director' },
      { label: 'Year', value: '2025–2026' },
      {
        label: 'Scope',
        value: 'Marketing, Campaign Strategy, Social Media, Creative Direction & Event Coverage',
      },
    ],
    cover: mhmRunnersRain,
    coverAlt: 'Runners in yellow race tees running through monsoon rain in Mumbai',
    intro: [
      'The Mumbai Half Marathon is a major distance-running event organised by NEB Sports, bringing together thousands of participants from Mumbai and across India.',
      'The engagement involved overseeing the event’s marketing and creative communication, with responsibilities spanning social media management, campaign strategy, creative production, registration promotions and race-day content.',
      'Working closely with the organising team, we managed the digital communication throughout the event cycle, covering participant engagement, promotional campaigns, event announcements and post-event coverage.',
      'During the engagement, the Mumbai Half Marathon’s Instagram audience grew from 5,000 to 11,000 followers, representing a 120% increase in its digital community.',
    ],
    stats: growth('5K', '11K', '120%'),
    gallery: [
      [
        photo(mhmAttention, 'Attention runners registration creative'),
        photo(mhmTwoDays, 'Two days to go countdown creative at the Gateway of India'),
      ],
      [
        photo(mhmFinisher, 'Runner celebrating at the finish'),
        photo(mhmThankYou, 'Thank you Mumbai creative with a kaali-peeli taxi'),
      ],
    ],
  },
  {
    slug: 'kailash-kher',
    title: 'Kailash Kher',
    discipline: 'Creative Direction, Live Entertainment & Concert Coverage',
    seoTitle: 'Kailash Kher — Ashutosh Kumar',
    description:
      'Creative direction and coverage of Kailash Kher’s live performance: shoot planning, visual treatment, photography and videography.',
    details: [
      { label: 'Artist', value: 'Kailash Kher' },
      { label: 'Role', value: 'Creative Director' },
      {
        label: 'Scope',
        value: 'Creative Direction, Shoot Planning, Photography, Videography & Live Event Coverage',
      },
    ],
    cover: kkSpotlight,
    coverAlt: 'Kailash Kher singing under a spotlight',
    intro: [
      'Kailash Kher is one of India’s most celebrated musical artists, recognised internationally for his distinctive contribution to Indian folk, Sufi and contemporary music.',
      'I led the creative direction and overall coverage of his live performance, overseeing shoot planning, visual treatment and on-ground coordination of the photography and videography teams.',
      'The assignment covered artist-focused content, stage production, audience engagement and the overall concert experience, creating a collection of visual assets documenting the scale and energy of the performance.',
    ],
    gallery: [
      [
        photo(kkCloseUp, 'Kailash Kher singing, close up'),
        photo(kkStageRays, 'Kailash Kher on stage through rays of light'),
      ],
    ],
  },
  {
    slug: 'dhanda-nyoliwala',
    title: 'Dhanda Nyoliwala',
    discipline: 'Live Entertainment, Concert Photography & Visual Direction',
    seoTitle: 'Dhanda Nyoliwala — Ashutosh Kumar',
    description:
      'Concert photography and visual coverage of Dhanda Nyoliwala’s live performance, capturing his stage presence, production and audience.',
    details: [
      { label: 'Artist', value: 'Dhanda Nyoliwala' },
      { label: 'Scope', value: 'Concert Photography, Visual Direction & Live Event Coverage' },
    ],
    cover: dnLowAngle,
    coverAlt: 'Dhanda Nyoliwala performing on a confetti-covered stage',
    intro: [
      'Dhanda Nyoliwala is a prominent artist in contemporary Haryanvi hip-hop, with an audience extending beyond India into international music markets.',
      'The assignment involved documenting his live performance through concert photography and visual coverage, capturing the artist’s stage presence, large-scale production, audience interactions and the overall live experience.',
      'The resulting collection of photography and video content documents the performance and the connection between the artist and his audience.',
    ],
    gallery: [
      [photo(dnConfettiLasers, 'Performing under green lasers and confetti')],
      [
        photo(dnRedMic, 'Singing in red stage light'),
        photo(dnHandUp, 'Hand raised under red light'),
        photo(dnRedPurple, 'Performing under red and violet beams'),
      ],
      [
        photo(dnCrowdWave, 'Waving to a packed arena from the stage'),
        photo(dnCrowdFront, 'Performing over the front row'),
      ],
      [
        photo(dnConfettiBack, 'Facing the crowd through falling confetti'),
        photo(dnRedStage, 'Silhouetted crowd before a red stage'),
      ],
      [
        photo(dnPyro, 'Smiling on stage between pyro jets'),
        photo(dnGreenSmoke, 'Performing through green smoke'),
        photo(dnFrontStage, 'Front of stage with the crew behind'),
      ],
    ],
  },
];

export default projects;
