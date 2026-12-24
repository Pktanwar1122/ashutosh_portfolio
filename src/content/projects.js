/**
 * case studies, in display order.
 * add a project: put images in src/assets/projects/<slug>/, import them below, add an entry.
 * videos live in public/media/<slug>/ as <name>.webm + <name>.mp4 (fallback) + <name>.webp (poster),
 * and are referenced by their path without an extension.
 * the slug becomes the url: /work/<slug>/
 * media rule (matches the Drive): each brand folder has Cover, Creatives and Videos.
 *   cover   — an image from Cover. it is the brand's only picture outside its own page
 *             (home index preview, stills grid, page hero, share card).
 *   media   — only files from Creatives and Videos. never put a Cover image in a section.
 * `details` are the label/value rows at the top of the page; leave a row out if it isn't confirmed.
 * `sections` are the numbered write-up blocks (01 — Overview…). each has body paragraphs, then
 * optional `stats` (large figures) and `media` shown right after its text.
 * set `heroRatio` (tailwind classes) when the cover is portrait and would crop badly as a wide hero.
 *
 * @typedef {import('next/image').StaticImageData} Img
 * @typedef {{
 *   image?: Img,
 *   video?: string,
 *   alt: string,
 * }} GalleryItem
 * @typedef {{ value: string, label: string }} Stat
 * @typedef {{ title: string, body: string[], media?: GalleryItem[], stats?: Stat[] }} Section
 * @typedef {{
 *   slug: string, title: string, category: string, discipline: string,
 *   details: { label: string, value: string }[],
 *   cover: Img, coverAlt: string, hero?: Img, heroAlt?: string, heroRatio?: string,
 *   sections: Section[],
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
import ndmFeed1 from '@/assets/projects/new-delhi-marathon/feed-1.webp';
import ndmFeed2 from '@/assets/projects/new-delhi-marathon/feed-2.webp';
import ndmFeed3 from '@/assets/projects/new-delhi-marathon/feed-3.webp';
// l'étape mysuru
import ltPeloton from '@/assets/projects/letape-mysuru/peloton.webp';
import ltAdventure from '@/assets/projects/letape-mysuru/ride-into-adventure.webp';
import ltLockIn from '@/assets/projects/letape-mysuru/lock-in.webp';
import ltRaceDay from '@/assets/projects/letape-mysuru/race-day.webp';
// appu g
import agTitle from '@/assets/projects/appu-g/title.webp';
import agCreative1 from '@/assets/projects/appu-g/creative-1.webp';
import agCreative2 from '@/assets/projects/appu-g/creative-2.webp';
import agCreative3 from '@/assets/projects/appu-g/creative-3.webp';
// main mission
import mmRunners from '@/assets/projects/main-mission/runners-selfie.webp';
import mmRanAgain from '@/assets/projects/main-mission/we-ran-again.webp';
import mmRunHard from '@/assets/projects/main-mission/run-hard.webp';
// kailash kher
import kkSpotlight from '@/assets/projects/kailash-kher/spotlight.webp';
// dhanda nyoliwala
import dnLowAngle from '@/assets/projects/dhanda-nyoliwala/cover-low-angle.webp';
import dnCrowdWave from '@/assets/projects/dhanda-nyoliwala/crowd-wave.webp';
import dnPyro from '@/assets/projects/dhanda-nyoliwala/pyro.webp';
import dnRedMic from '@/assets/projects/dhanda-nyoliwala/red-mic.webp';
import dnHandUp from '@/assets/projects/dhanda-nyoliwala/hand-up.webp';
import dnRedPurple from '@/assets/projects/dhanda-nyoliwala/red-purple.webp';
import dnFrontStage from '@/assets/projects/dhanda-nyoliwala/front-stage.webp';
import dnCrowdFront from '@/assets/projects/dhanda-nyoliwala/crowd-front.webp';

// gallery helpers: a looping clip and an image; both fill the same 4:5 gallery tile
function clip(path, alt) {
  return { video: path, alt };
}

function tile(image, alt) {
  return { image, alt };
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
    details: [
      { label: 'Client', value: 'NEB Sports' },
      { label: 'Role', value: 'Creative Director' },
      { label: 'Year', value: '2025–2026' },
      { label: 'Scope', value: 'Campaign, social, event communication' },
    ],
    cover: mhmRunnersRain,
    coverAlt: 'Runners in yellow race tees running through monsoon rain in Mumbai',
    sections: [
      {
        title: 'Overview',
        body: [
          'Creative direction for the Mumbai Half Marathon by NEB Sports — a campaign built around the city itself, from countdown and registration creatives to race-day coverage in the monsoon.',
        ],
        media: [
          tile(mhmTwoDays, 'Two days to go countdown creative at the Gateway of India'),
          tile(mhmAttention, 'Attention runners registration creative'),
          tile(mhmThankYou, 'Thank you Mumbai creative with a kaali-peeli taxi'),
        ],
      },
    ],
  },
  {
    slug: 'new-delhi-marathon',
    category: 'Campaign',
    title: 'Cognizant New Delhi Marathon',
    discipline: 'Creative Direction, Digital Marketing & Campaign Strategy',
    details: [
      { label: 'Client', value: 'NEB Sports' },
      { label: 'Agency', value: 'Shift M' },
      { label: 'Role', value: 'Creative Director' },
      { label: 'Year', value: '2026–2027' },
      {
        label: 'Scope',
        value:
          'Creative Direction, Marketing Strategy, Social Media Management, Art Direction, Campaign Development & Video Production',
      },
    ],
    cover: ndmStartLine,
    coverAlt: 'Runners streaming through the Cognizant New Delhi Marathon start arch at night',
    sections: [
      {
        title: 'Overview',
        body: [
          'The Cognizant New Delhi Marathon brings together elite athletes, international participants and thousands of recreational runners in the national capital.',
          'The engagement involved leading the event’s digital marketing and creative communication, with responsibilities spanning audience development, campaign strategy, visual direction, social media management and content production.',
          'An important part of the assignment was developing a digital presence that could accommodate the scale of the event while maintaining a meaningful connection with the running community.',
        ],
        media: [
          clip('/media/new-delhi-marathon/reel', 'Race-day reel'),
          tile(ndmGameOn, 'Game on — pixel-art Delhi skyline sign-up creative'),
          tile(ndmBestTrack, 'The best track to your next PB'),
        ],
      },
      {
        title: 'Creative Direction & Strategy',
        body: [
          'A marathon attracts an unusually diverse audience. A first-time participant preparing for a 5K has very different motivations and expectations from an experienced marathoner chasing a personal best.',
          'This understanding informed the content strategy, allowing the communication to address different experiences within the same community. Training routines, personal milestones, everyday sacrifices and the emotional significance of completing a race became recurring subjects across the campaign.',
          'Creative concepts included a running-themed receipt documenting the effort behind race preparation, editorial campaigns exploring the lessons learned through running, and city-led communication celebrating Delhi’s relationship with the sport.',
        ],
        media: [
          tile(ndmReceipt, 'Receipt creative — 37 early mornings, 0 excuses'),
          tile(ndmLessons, 'Lessons running has taught us — Teacher’s Day edition'),
          tile(ndmDearDelhi, 'Dear Delhi — we’re bringing the country, you bring your story'),
          tile(ndmSorry, 'We’re sorry — we’ve got a spot waiting for you'),
        ],
      },
      {
        title: 'Visual Identity & Event Communication',
        body: [
          'The creative direction extended across registration campaigns, charity initiatives, training runs, partner announcements, outdoor advertising and race-day communication.',
          'A distinctive graphic language incorporating pixel-inspired illustrations, typography, structured grids and photography helped maintain visual continuity across formats. The system also accommodated information-heavy communication, including race regulations, qualification criteria and participant schedules.',
        ],
        media: [
          clip('/media/new-delhi-marathon/jersey-reveal', 'Race jersey reveal'),
          clip('/media/new-delhi-marathon/jersey-reveal-2026', 'CNDM 2026 jersey reveal'),
          clip('/media/new-delhi-marathon/registration', 'Registration film'),
          clip('/media/new-delhi-marathon/asics-ad', 'ASICS partner ad'),
          tile(ndmOneDayLeft, 'Registration offer ends tomorrow countdown'),
          tile(ndmEndingToday, 'Offer status — ending today'),
        ],
      },
      {
        title: 'Growth & Impact',
        body: [
          'During the engagement, the Cognizant New Delhi Marathon’s Instagram community grew from approximately 15,000–16,000 followers to 26,000, adding more than 10,000 followers at the lower end of the starting range.',
        ],
        stats: [
          { value: '15–16K', label: 'Initial Instagram followers' },
          { value: '26K', label: 'Instagram followers' },
          { value: '10–11K', label: 'Followers gained' },
        ],
        media: [
          tile(ndmFeed1, 'Instagram feed — registration and race-day posts'),
          tile(ndmFeed2, 'Instagram feed — countdowns and reels'),
          tile(ndmFeed3, 'Instagram feed — offer and finish-line posts'),
        ],
      },
    ],
  },
  {
    slug: 'weave-the-future',
    category: 'Campaign',
    title: 'Weave the Future',
    discipline: 'Creative Direction, Cultural Marketing & Event Communication',
    details: [
      { label: 'Organisation', value: 'Ministry of Textiles, Government of India' },
      { label: 'Venue', value: 'National Crafts Museum, New Delhi' },
      { label: 'Agency', value: 'Shift M' },
      { label: 'Role', value: 'Creative Director' },
      { label: 'Year', value: '2025–2026' },
      {
        label: 'Scope',
        value:
          'Creative Direction, Campaign Strategy, Social Media Management, Visual Communication, Photography & Film Production',
      },
    ],
    cover: wtfCover,
    coverAlt: 'Upcycled textile installation at Weave the Future',
    sections: [
      {
        title: 'Overview',
        body: [
          'Weave the Future is a cultural initiative exploring the relationship between Indian craftsmanship, contemporary design, sustainability and the future of textiles.',
          'Hosted at the National Crafts Museum in New Delhi, the event brings together designers, artisans, independent labels, cultural practitioners and audiences through exhibitions, workshops, conversations, performances and retail experiences.',
          'The engagement extended across multiple editions, including the Upcycling Edition in August 2025 and Crafted for the Future in December 2026, with responsibility for creative direction, digital communication and content production.',
        ],
        media: [
          reel('key-visual', 'Weave the Future key visual animation'),
          tile(wtfConversation, 'Designer in conversation with visitors at the event'),
          tile(wtfTextiles, 'Handloom textiles displayed at a brand stall'),
        ],
      },
      {
        title: 'Creative Direction & Storytelling',
        body: [
          'Communicating sustainability to a wider audience required finding familiar and visually engaging ways to introduce subjects that are often discussed within specialist design and textile communities.',
          'The creative approach explored the materials, processes and people behind individual products. A garment tag, for instance, became a starting point for conversations around composition, consumption and the origins of what we wear.',
          'Illustrations inspired by the Crafts Museum, editorial typography, textile references and photography helped establish a visual connection between the physical exhibition and its digital presence.',
        ],
        media: [
          tile(wtfMadeOf, 'What is it made of? garment tag creative'),
          tile(wtfMuseum, 'Illustrated National Crafts Museum entrance'),
          tile(wtfUpcycling, 'Call for brands — Upcycling Edition poster'),
          reel('textile-waste', 'Reel on textile waste'),
        ],
      },
      {
        title: 'Campaign & Event Communication',
        body: [
          'The campaign brought together designer introductions, participating brand announcements, workshop promotions, cultural programming and visitor information.',
          'Creative responsibilities extended to invitations, programme announcements, event banners and communication for individual experiences within the exhibition. Each format had to accommodate a changing programme while remaining consistent with the visual language of the respective edition.',
        ],
        media: [
          tile(wtfScreening, 'Independence Day movie screening poster'),
          tile(wtfBaithak, 'A Musical Baithak invitation'),
          reel('banana-labs', 'Featured brands reel'),
          reel('tie-dye', 'Workshop and materials reel'),
        ],
      },
      {
        title: 'Photography & Film Production',
        body: [
          'On-ground production documented the exhibition through photography, interviews, short-form films and real-time event coverage.',
          'The editorial focus included conversations with designers, interactions between artisans and visitors, the transformation of materials, cultural performances and the experience of exploring the museum.',
          'Production and post-production were coordinated alongside the live event schedule, allowing content to be published throughout the exhibition.',
        ],
        media: [
          reel('installation', 'Installations and material library reel'),
          reel('reimagining', 'Upcycling — typographic reel'),
        ],
      },
      {
        title: 'Reach & Impact',
        body: [
          'The August 2025 edition generated more than two million views across social media, followed by over 800,000 views for the December 2026 edition.',
          'Across both editions, the campaigns supported public awareness and strong visitor turnout at the National Crafts Museum, extending the visibility of participating designers, artisans and independent labels.',
        ],
        stats: [
          { value: '2M+', label: 'August 2025 social media views' },
          { value: '800K+', label: 'December 2026 social media views' },
          { value: '2.8M+', label: 'Combined social media views' },
        ],
      },
    ],
  },
  {
    slug: 'letape-mysuru',
    category: 'Campaign',
    title: 'L’Étape Mysuru by Tour de France',
    discipline: 'Launch Marketing, Creative Direction & Event Campaign',
    details: [
      { label: 'Client', value: 'NEB Sports' },
      { label: 'Project', value: 'L’Étape Mysuru by Tour de France' },
      { label: 'Agency', value: 'Shift M' },
      { label: 'Role', value: 'Creative Director' },
      {
        label: 'Scope',
        value:
          'Launch Strategy, Digital Marketing, Creative Direction, Social Media Management, Campaign Development & Event Communication',
      },
    ],
    cover: ltPeloton,
    coverAlt: 'Peloton of cyclists riding towards the camera through Mysuru at dawn',
    sections: [
      {
        title: 'Overview',
        body: [
          'L’Étape by Tour de France brings the experience of the internationally recognised cycling event to amateur cyclists across different countries and host cities.',
          'With NEB Sports bringing L’Étape to Mysuru, the assignment involved leading the marketing and creative communication for its introduction to the Indian cycling community.',
          'The engagement covered the launch campaign, digital marketing, social media strategy, registration communication and event coverage.',
        ],
      },
      {
        title: 'Introducing an International Sporting Property',
        body: [
          'The launch presented a distinct marketing challenge. While the Tour de France carries considerable international recognition, the L’Étape format required an introduction to potential participants in India.',
          'The communication had to establish the relationship with the Tour de France, explain the experience available to amateur cyclists and build interest in Mysuru as a cycling destination.',
          'The campaign brought these elements together through event announcements, registration campaigns, cycling-led storytelling and communication around the riding experience.',
        ],
        media: [
          tile(ltAdventure, 'Ride into adventure campaign poster'),
          tile(ltLockIn, '2 days to lock in your ride creative'),
          tile(ltRaceDay, 'Race day is almost here creative'),
        ],
      },
      {
        title: 'Creative Direction',
        body: [
          'The visual approach worked within the established identity of L’Étape while incorporating the landscapes, roads and geographical character of Mysuru.',
          'Photography and campaign communication explored the experience of riding through the region, giving prospective participants a sense of the destination alongside the sporting challenge.',
          'The creative direction extended across digital assets, social communication and participant information throughout the campaign.',
        ],
      },
      {
        title: 'Event Coverage',
        body: [
          'Race-day content documented the event through the perspectives of individual riders, cycling groups and the wider participating community.',
          'Coverage included the starting line, riders across the course, competitive moments, finish-line celebrations and championship recognition, creating a visual record of the Indian edition.',
        ],
      },
    ],
  },
  {
    slug: 'seven-burgers',
    category: 'Branding',
    title: 'Seven Burgers',
    discipline: 'Brand Strategy, Visual Identity & Market Launch',
    details: [
      { label: 'Client', value: 'Seven Burgers' },
      { label: 'Agency', value: 'Social Pumpkin' },
      { label: 'Role', value: 'Brand & Creative Direction' },
      { label: 'Year', value: '2024' },
      {
        label: 'Scope',
        value:
          'Brand Development, Visual Identity, Art Direction, Packaging, Environmental Branding, Launch Marketing & Social Media',
      },
    ],
    cover: sbLogo,
    coverAlt: 'Seven Burgers wordmark over a burger being handed across a counter',
    sections: [
      {
        title: 'Overview',
        body: [
          'Seven Burgers was a comprehensive brand development and launch assignment, beginning with the creation of its visual identity and extending into the physical restaurant experience, packaging, digital presence and market introduction.',
          'Working at Social Pumpkin, I led the development of the brand identity and its creative applications, alongside the marketing and communication required to introduce the business to consumers.',
        ],
      },
      {
        title: 'Building the Identity',
        body: [
          'A restaurant identity has to perform across an unusually wide range of environments. Customers may first encounter the brand through a storefront, a delivery application, a takeaway bag or a social media post.',
          'This shaped the development of a visual system that could remain recognisable across different scales and customer experiences.',
          'The identity was built around a stencil-cut wordmark, a distinctive burger symbol and a colour palette of blue, cream and yellow. Supporting graphic patterns and typography extended the system across individual brand applications.',
        ],
        media: [
          tile(sbStacked, 'Stacked Seven Burgers logo above a restaurant storefront'),
          tile(sbPatternsFolded, 'Folded sheets with blue line patterns'),
          tile(sbPatternsSheets, 'Sheets of blue line patterns'),
        ],
      },
      {
        title: 'The Physical Experience',
        body: [
          'The visual identity was carried into the restaurant environment through exterior signage, interior graphics, menus and customer-facing communication.',
          'Particular attention was given to how the brand would appear in everyday interactions, from reading the menu at the counter to receiving a packaged order. Cups, takeaway packaging and printed materials became extensions of the identity.',
        ],
        media: [
          tile(sbStorefront, 'Backlit Seven Burgers wordmark above a storefront'),
          tile(sbInterior, 'Restaurant interior with Seven Burgers sign'),
          tile(sbReception, 'Reception sign and a cheeseburger'),
          tile(sbMenusFlat, 'Desserts, drinks and food menus'),
          tile(sbMenusAngled, 'Angled view of menu cards'),
          tile(sbCups, 'Branded paper cups in blue, white and yellow'),
        ],
      },
      {
        title: 'Launch & Marketing',
        body: [
          'Following the development of the identity, the engagement extended into launch planning, social media communication and digital marketing.',
          'The launch introduced the brand, its products and its visual personality to consumers, establishing the foundation for its presence across physical and digital ordering channels.',
          'Seven Burgers subsequently established its presence across its website and food delivery platforms, including Swiggy and Zomato.',
        ],
      },
    ],
  },
  {
    slug: 'currynama',
    category: 'Social',
    title: 'CurryNama by Seven Seas',
    discipline: 'Art Direction, Food Marketing & Digital Strategy',
    details: [
      { label: 'Client', value: 'CurryNama by Seven Seas' },
      { label: 'Agency', value: 'Social Pumpkin' },
      { label: 'Role', value: 'Creative & Marketing Direction' },
      {
        label: 'Scope',
        value:
          'Digital Marketing, Social Media Strategy, Campaign Development, Art Direction, Food Photography & Content Production',
      },
    ],
    cover: cnDiwaliRed,
    coverAlt: 'Festive table with CurryNama boxes and jars on red',
    sections: [
      {
        title: 'Overview',
        body: [
          'CurryNama by Seven Seas is a premium cloud kitchen brand operating across multiple outlets in Delhi NCR, specialising in Indian cuisine and delivery-led dining experiences.',
          'The engagement involved overseeing the brand’s marketing and digital communication, with responsibilities spanning social media strategy, campaign planning, creative direction and food photography.',
        ],
      },
      {
        title: 'Marketing a Delivery-First Brand',
        body: [
          'For a cloud kitchen, much of the customer’s first impression is formed through a screen. Photography, packaging, presentation and product descriptions carry a significant part of the responsibility usually shared by a restaurant’s ambience and service.',
          'The creative direction focused on communicating the quality and character of CurryNama’s food through carefully composed imagery, considered styling and the consistent integration of its packaging.',
          'The intention was to give customers a clearer sense of the experience they could expect when ordering from the brand.',
        ],
        media: [
          tile(cnPackaging, 'CurryNama boxes and tubs with food'),
          tile(cnKebab, 'Veg kebab platter with CurryNama packaging on a green tiled table'),
          tile(cnVada, 'Sabudana vada on branded paper'),
        ],
      },
      {
        title: 'Art Direction & Photography',
        body: [
          'The photography explored the relationship between food, colour, texture and the dining environment.',
          'Table settings, serving vessels, backgrounds and complementary ingredients were selected according to the cuisine and occasion. Branded packaging was incorporated into compositions to strengthen recognition across social media and delivery-led communication.',
        ],
        media: [
          tile(cnDahi, 'Dahi bowl in a green ceramic plate'),
          tile(cnPaneer, 'Paneer curry in a copper bowl'),
        ],
      },
      {
        title: 'Seasonal Campaigns & Social Media',
        body: [
          'The marketing calendar incorporated everyday product communication alongside seasonal and festive campaigns.',
          'Occasions such as Diwali, Karva Chauth and Navratri provided opportunities to develop communication around family gatherings, festive gifting and occasion-specific menus, including fasting-friendly meal options.',
          'The work extended across campaign conceptualisation, content planning, social media management and creative production.',
        ],
        media: [
          tile(cnDiwaliSpread, 'Diwali spread with CurryNama boxes and jars'),
          tile(cnKarvachauth, 'Karva Chauth campaign creative'),
          tile(cnThali, 'Vrat thali on a yellow background'),
        ],
      },
    ],
  },
  {
    slug: 'appu-g',
    category: 'Branding',
    title: 'Appu G',
    discipline: 'Brand Storytelling, 3D Product Visualisation & Launch Communication',
    details: [
      { label: 'Client', value: 'Appu G' },
      { label: 'Agency', value: 'Shift M' },
      { label: 'Role', value: 'Creative Director' },
      {
        label: 'Scope',
        value:
          'Creative Strategy, Brand Storytelling, 3D Product Conceptualisation, Art Direction, Launch Campaign & Social Media',
      },
    ],
    cover: agTitle,
    coverAlt: 'Appu G — Jewellery Beyond Aesthetics title card with illustrated palms',
    sections: [
      {
        title: 'Overview',
        body: [
          'Established in 1989, Appu G is a jewellery brand rooted in the craftsmanship and cultural heritage of West Bengal.',
          'The engagement involved developing the brand’s creative communication, conceptualising its jewellery through 3D visualisation and directing its digital launch campaign.',
          'The creative opportunity was to bring together the brand’s established history and a contemporary approach to presenting jewellery.',
        ],
      },
      {
        title: 'A Visual Narrative Rooted in Bengal',
        body: [
          'The creative direction drew from Bengal’s architectural, artistic and cultural heritage to develop a distinctive visual world for the brand.',
          'Illustrated palaces, ornamental details, palm trees and architectural references provided the setting for stories around craftsmanship, tradition and the significance of adornment.',
          'These elements were developed across editorial compositions, illustrated narratives and individual social media campaigns, establishing a visual context for the jewellery and its origins.',
        ],
      },
      {
        title: '3D Product Conceptualisation',
        body: [
          'The product communication explored how jewellery could be presented through digitally constructed environments.',
          'Creative direction for the 3D visualisations involved conceptualising the setting, composition, lighting, materials and relationship between the product and its surroundings.',
          'The approach allowed individual pieces to be presented within a larger creative narrative while retaining attention to their form, detailing and craftsmanship.',
        ],
        media: [
          tile(agCreative1, 'Appu G jewellery creative'),
          tile(agCreative2, 'Appu G jewellery creative'),
          tile(agCreative3, 'Appu G jewellery creative'),
        ],
      },
      {
        title: 'Launch Communication',
        body: [
          'The launch brought together the brand’s history, illustrated visual language and product communication through a coordinated social media campaign.',
          'Content was developed to introduce the brand, establish its heritage and progressively bring individual jewellery pieces into the narrative.',
        ],
      },
    ],
  },
  {
    slug: 'main-mission',
    category: 'Social',
    title: 'Main Mission',
    discipline: 'Community Marketing, Content Strategy & Brand Partnerships',
    details: [
      { label: 'Client', value: 'Main Mission' },
      { label: 'Formerly known as', value: 'Indiranagar Run Club' },
      { label: 'Location', value: 'Bengaluru, India' },
      { label: 'Agency', value: 'Shift M' },
      { label: 'Role', value: 'Creative Director' },
      {
        label: 'Scope',
        value:
          'Marketing Strategy, Creative Direction, Social Media Management, Content Strategy, Campaign Ideation, Copywriting & Video Production',
      },
    ],
    cover: mmRunners,
    coverAlt: 'Main Mission runners laughing together on the road after a run',
    sections: [
      {
        title: 'Overview',
        body: [
          'Main Mission, formerly known as Indiranagar Run Club, is a Bengaluru-based running community bringing people together through weekly runs, social experiences, fitness activities and brand collaborations.',
          'The engagement involved managing its digital presence, developing content strategy and directing creative communication for a community that already had an established following of approximately 30,000 people on Instagram.',
        ],
      },
      {
        title: 'Understanding the Community',
        body: [
          'Running was the activity that brought people together, but the experience extended well beyond the distance covered each week.',
          'Friendships, shared routines, post-run conversations and the opportunity to meet new people were equally significant parts of the community experience.',
          'These observations informed a content strategy built around the people participating in the runs. Humour, familiar social situations, individual personalities and recurring community experiences became subjects for short-form videos and social campaigns.',
        ],
        media: [
          tile(mmRanAgain, 'Life update: we ran again — Main Mission group photo'),
          clip('/media/main-mission/cult-run-club', 'Cult run club reel'),
        ],
      },
      {
        title: 'Content Strategy & Creative Direction',
        body: [
          'The engagement covered monthly content planning, creative ideation, copywriting, design direction, video editing and publishing communication.',
          'A recurring challenge was finding fresh ways to communicate an activity that took place every week. Content formats were developed around different aspects of participation, from arriving at a first run and meeting people to returning regularly and becoming part of the community.',
          'The visual and editorial approach retained the informal character of the group, allowing the content to feel familiar to existing members and approachable to prospective participants.',
        ],
        media: [
          clip('/media/main-mission/services', 'Services covered on the account'),
          clip('/media/main-mission/hyrox', 'Hyrox athlete reel'),
        ],
      },
      {
        title: 'Brand Collaborations',
        body: [
          'The creative scope also extended to communication for brand partnerships and community activations, including collaborations involving Starbucks and Dineout.',
          'Partner-led content was developed around the existing routines and interests of the community, connecting brand experiences with activities members were already participating in.',
        ],
        media: [
          tile(mmRunHard, 'Run hard, chill harder — Starbucks x Dineout x Main Mission'),
          clip('/media/main-mission/wellbeing-nutrition', 'Wellbeing Nutrition partner reel'),
        ],
      },
      {
        title: 'Growth & Impact',
        body: [
          'During the engagement, Main Mission’s Instagram community grew from approximately 30,000 to 42,000 followers, representing a 40% increase in audience size.',
        ],
        stats: [
          { value: '30K', label: 'Initial Instagram followers' },
          { value: '42K', label: 'Instagram followers' },
          { value: '40%', label: 'Audience growth' },
        ],
      },
    ],
  },
  {
    slug: 'kailash-kher',
    category: 'Music',
    title: 'Kailash Kher',
    discipline: 'Creative Direction, Live Entertainment & Concert Coverage',
    details: [
      { label: 'Artist', value: 'Kailash Kher' },
      { label: 'Role', value: 'Creative Director' },
      {
        label: 'Scope',
        value:
          'Shoot Conceptualisation, Creative Direction, Photography, Videography & Live Event Coverage',
      },
    ],
    cover: kkSpotlight,
    coverAlt: 'Kailash Kher singing under a spotlight',
    // portrait cover: show the hero at a portrait ratio instead of a wide crop
    heroRatio: 'aspect-[9/16] max-w-[480px]',
    sections: [
      {
        title: 'Overview',
        body: [
          'Creative direction and production oversight for the live performance coverage of Kailash Kher, encompassing the conceptualisation of the shoot, visual approach and coordination of event coverage.',
          'The assignment involved translating the energy and atmosphere of the live performance into a collection of photographs and video content.',
        ],
      },
      {
        title: 'Directing the Shoot',
        body: [
          'Live performance coverage requires decisions to be made around an event that unfolds continuously, with limited opportunities to repeat a moment.',
          'The creative direction focused on anticipating changes in the performance, working with available stage lighting and identifying moments of expression, movement and interaction with the audience.',
          'Close-up portraits captured the artist’s expressions and gestures, while wider compositions established the scale of the stage and the atmosphere of the venue.',
        ],
      },
      {
        title: 'Live Event Coverage',
        body: [
          'The overall coverage brought together the artist, musicians, stage production and audience reactions to document the experience of the performance.',
          'The resulting collection explored the relationship between the performer and the audience through a combination of observational photography and performance-led imagery.',
        ],
      },
    ],
  },
  {
    slug: 'dhanda-nyoliwala',
    category: 'Music',
    title: 'Dhanda Nyoliwala',
    discipline: 'Live Entertainment, Concert Photography & Visual Direction',
    details: [
      { label: 'Artist', value: 'Dhanda Nyoliwala' },
      { label: 'Scope', value: 'Concert Photography, Live Performance & Event Coverage' },
    ],
    cover: dnLowAngle,
    coverAlt: 'Dhanda Nyoliwala performing on a confetti-covered stage',
    sections: [
      {
        title: 'Overview',
        body: [
          'Live performance coverage of Dhanda Nyoliwala, documenting the artist, stage production and audience through a series of concert photographs.',
          'The visual approach explored the energy of contemporary Indian hip-hop performances and the relationship between the artist and a highly responsive live audience.',
        ],
        media: [tile(dnPyro, 'Smiling on stage between pyro jets')],
      },
      {
        title: 'Visual Approach',
        body: [
          'The stage production provided a constantly changing visual environment, with large-format screens, dramatic lighting, pyrotechnics and confetti creating distinct moments throughout the performance.',
          'The photography moved between close-range portraits, wider stage compositions and audience perspectives, documenting both the scale of the production and the artist’s presence within it.',
          'Particular attention was given to moments of interaction with the crowd, capturing the collective energy of the venue alongside individual expressions and gestures.',
        ],
        media: [
          tile(dnCrowdWave, 'Waving to a packed arena from the stage'),
          tile(dnHandUp, 'Hand raised under red light'),
          tile(dnRedMic, 'Singing in red stage light'),
          tile(dnRedPurple, 'Performing under red and violet beams'),
          tile(dnFrontStage, 'Front of stage with the crew behind'),
          tile(dnCrowdFront, 'Performing over the front row'),
        ],
      },
    ],
  },
];

export default projects;
