/**
 * site-wide content and settings.
 * edit this file to change contact details, intro copy, clients and seo defaults.
 */

const site = {
  name: 'Ashutosh Kumar',
  role: 'Creative Director',
  location: 'New Delhi, India',
  timeZone: 'Asia/Kolkata',
  established: 2019,
  workYears: '2019 — 2026',

  // production url for canonical links, og tags and sitemap.
  // set NEXT_PUBLIC_SITE_URL for a custom domain; on vercel it falls back to the project's domain
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : 'http://localhost:3000'),

  // todo: replace with real details before launch
  email: 'hello@ashutoshkumar.com',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'Instagram', href: 'https://www.instagram.com/' },
  ],
  // todo: put the pdf in public/ and set e.g. '/ashutosh-kumar-resume.pdf'
  resumeUrl: '',

  seo: {
    title: 'Ashutosh Kumar — Creative Director',
    description:
      'Ashutosh Kumar is a Creative Director based in New Delhi, working across brands, campaigns and culture for Indian and international markets.',
  },

  intro:
    'Working across brands, campaigns and culture, with experience leading creative teams and developing work for Indian and international markets.',

  clients: [
    'NEB Sports',
    'Ministry of Textiles',
    'Seven Burgers',
    'CurryNama',
    'Cognizant',
    '21 Savage',
    'SMPW',
    'Weave the Future',
    'L’Étape',
    'EarthCruiser',
    'Appu G',
    'IRC',
  ],

  capabilities: [
    'Creative direction',
    'Campaign strategy',
    'Brand development',
    'Art direction',
    'Content strategy',
    'Digital & social',
    'Outdoor & OOH',
    'Photography & production',
  ],

  // todo: replace with ashutosh's real bio
  bio: [
    'I’m Ashutosh, a Creative Director based in New Delhi. Since 2019 I’ve worked across brands, campaigns and culture — leading creative teams and building work for Indian and international markets.',
    'Placeholder — replace with the full bio: background, teams led, notable work, and what he’s focused on now.',
  ],

  // header links; résumé is added automatically once resumeUrl is set
  nav: [
    { label: 'Work', href: '/#work' },
    { label: 'Index', href: '/#index' },
    { label: 'About', href: '/about/' },
    { label: 'Contact', href: '/#contact' },
  ],
};

export default site;
