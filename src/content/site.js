/**
 * site-wide content and settings.
 * edit this file to change contact details, page copy, clients and seo defaults.
 * copy is supplied by ashutosh: keep it word for word.
 */

const site = {
  name: 'Ashutosh Kumar',
  // wordmark in the header
  shortName: 'Ashutosh Kumar',
  role: 'Creative Director',
  designation: 'Creative Director & Art Director',
  location: 'New Delhi, India',
  // city shown in the header, beside the utc offset badge
  city: 'New Delhi',
  timeZone: 'Asia/Kolkata',
  utcOffset: 'IST +5:30',

  // production url for canonical links, og tags and sitemap.
  // set NEXT_PUBLIC_SITE_URL for a custom domain; on vercel it falls back to the project's domain
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : 'http://localhost:3000'),

  email: 'kashutosh752@gmail.com',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ashutoshkumar752' },
    { label: 'Instagram', href: 'https://www.instagram.com/ashutoshkumar0901/' },
  ],
  // todo: put the pdf in public/ and set e.g. '/ashutosh-kumar-resume.pdf'; the button shows once set
  resumeUrl: '',

  seo: {
    title: 'Ashutosh Kumar | Creative Director & Art Director',
    description:
      'Creative Director and Art Director based in New Delhi, specialising in brand strategy, integrated marketing campaigns, advertising and AI-enabled creative direction.',
    profile: {
      title: 'About Ashutosh Kumar | Creative Director & Founder of Shift M',
      description:
        'Explore Ashutosh Kumar’s experience in creative leadership, marketing, branding, generative AI, creative technology and digital strategy.',
    },
    contact: {
      title: 'Contact Ashutosh Kumar | Creative Direction & Marketing',
      description:
        'Connect with Ashutosh Kumar for creative leadership opportunities, international collaborations, brand development and marketing projects.',
    },
  },

  // big page headlines, one string per line. wrap a word in *stars* to highlight it
  headlines: {
    home: ['Directing', 'Brands,', 'Campaigns', '& *Culture*.'],
    profile: ['At the', 'Intersection of', '*Creativity*,', 'Marketing &', 'Business.'],
    contact: ['Open to Roles,', 'Projects &', '*Partnerships.*'],
  },

  // smaller line under the home headline
  intro:
    'A Marketing and Creative Director based in New Delhi, working across brand strategy, advertising, consumer behaviour, digital experiences and emerging technologies.',

  footerNote:
    'Ashutosh Kumar is a Marketing and Creative Director based in New Delhi, working across brand strategy, advertising, consumer behaviour, digital experiences and emerging technologies.',

  contact: {
    note: 'I’m open to creative leadership opportunities, brand development, marketing and collaborative projects with businesses and creative teams across India and internationally.',
    availability: 'Full-time opportunities & selected projects',
    arrangements: 'Remote, Hybrid & On-site',
  },

  bio: [
    'I’m a Marketing and Creative Director based in New Delhi, working across branding, advertising, marketing and emerging technologies.',
    'My career began with photography in 2019 and evolved into design, art direction, marketing and creative leadership. Since then, I’ve led multidisciplinary teams of up to 20 people, worked with businesses across India, the United States and Australia, and founded Shift M, an independent creative and marketing agency.',
    'My approach is shaped by visual culture, consumer psychology and an understanding of business. I’m interested in how people think, what influences their decisions and how brands build relevance through ideas, communication and experiences.',
    'Today, I combine that experience with generative AI, automation and emerging development tools to explore, prototype and independently bring ideas to life. Creative judgment, research and a personal sense of aesthetics remain central to my work.',
  ],

  capabilities: [
    'Creative Direction',
    'Art Direction',
    'Brand Strategy & Development',
    'Marketing & Growth Strategy',
    'Integrated Campaign Development',
    'AI-Enabled Creative Direction',
    'Creative Technology & Prototyping',
    'Consumer Research & Insights',
    'Content & Social Media Strategy',
    'Creative Team Leadership',
    'Photography & Film Direction',
    'Digital Experiences & Web Direction',
  ],

  // profile list; each client links to the case study with this slug
  clients: [
    { name: 'NEB Sports', slug: 'new-delhi-marathon' },
    { name: 'Ministry of Textiles, Government of India', slug: 'weave-the-future' },
    { name: 'Cognizant New Delhi Marathon', slug: 'new-delhi-marathon' },
    { name: 'Weave the Future', slug: 'weave-the-future' },
    { name: 'Seven Burgers', slug: 'seven-burgers' },
    { name: 'Main Mission', slug: 'main-mission' },
    { name: 'CurryNama by Seven Seas', slug: 'currynama' },
    { name: 'L’Étape Mysuru by Tour de France', slug: 'letape-mysuru' },
    { name: 'Appu G', slug: 'appu-g' },
    { name: 'Mumbai Half Marathon', slug: 'mumbai-half-marathon' },
    { name: 'Kailash Kher', slug: 'kailash-kher' },
    { name: 'Dhanda Nyoliwala', slug: 'dhanda-nyoliwala' },
  ],

  // header links
  nav: [
    { label: 'Profile', href: '/profile/' },
    { label: 'Contact', href: '/contact/' },
  ],
};

export default site;
