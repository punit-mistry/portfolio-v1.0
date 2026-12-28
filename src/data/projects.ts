import { bhumiMistry, droproom, flowWa, goodnoise, marginClub, tradeErp, visaDrive } from './more-projects';

// Facts here were checked against each project's public repository and live site.
// Leave a field out rather than guess: the UI hides whatever is missing.
export interface Shot {
  /** File stem inside public/work/<slug>/ */
  name: string;
  alt: string;
  caption?: string;
}

export interface Project {
  slug: string;
  name: string;
  category: string;
  year?: string;
  role: string;
  /** One line, used in lists and meta descriptions. */
  summary: string;
  stack: string[];
  featured: boolean;
  home?: Shot;
  mobile?: Shot;
  shots: Shot[];
  problem: string;
  decisions: { title: string; body: string }[];
  solution: string;
  /** Checkable facts only. */
  outcomes: string[];
  liveUrl?: string;
  githubUrl?: string;
  /** Article on the same project. */
  article?: string;
  tone: { bg: string; fg: string; muted: string; accent: string };
  schemaCategory: string;
}

export const PROJECTS: Project[] = [
  {
    slug: 'healthy-e-living',
    name: 'Healthy E-Living',
    category: 'Client website',
    year: '2026',
    role: 'Design and development',
    summary:
      'A website for clinical dietitian Irika Goyal: services, pricing, a sourced nutrition journal and WhatsApp enquiries, for clients in Mumbai and online.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    featured: true,
    home: {
      name: 'home',
      alt: 'Healthy E-Living home page. The headline reads “Food should feel good. So should you.” beside a portrait of dietitian Irika Goyal.',
    },
    mobile: { name: 'mobile', alt: 'Healthy E-Living home page on a phone' },
    shots: [
      { name: 'services', alt: 'Services page listing nutrition support by life stage and condition', caption: 'Services, grouped by what someone is going through' },
      { name: 'journal', alt: 'Journal page headed “Food thoughts, minus the fads”', caption: 'The journal, with sources on the advice' },
    ],
    problem:
      'People choosing a dietitian want to know who they will be talking to and what it costs. The site had to answer both quickly, then make the first message easy to send.',
    decisions: [
      {
        title: 'The enquiry form never stores anything',
        body: 'It composes a WhatsApp message in the browser and hands it over. No health details touch a server, and the form still submits with JavaScript turned off.',
      },
      {
        title: 'Content has room to grow',
        body: 'Services, locations and journal categories are route templates, so a new page inherits its layout, metadata and share image.',
      },
      {
        title: 'Old links keep working',
        body: 'Redirects cover the previous site’s URLs, and an audit script checks them along with the rest of the site.',
      },
    ],
    solution:
      'A warm, hand-drawn identity on a fast Next.js site: service and pricing pages, a categorised journal, free resources and a seasonal campaign page.',
    outcomes: ['Live and in active development', 'Source is public on GitHub'],
    liveUrl: 'https://healthy-e-living.vercel.app/',
    githubUrl: 'https://github.com/punit-mistry/healthy-e-living',
    article: 'building-healthy-e-living-nutrition-platform',
    tone: { bg: '#fdf1dc', fg: '#1b231d', muted: '#4d574e', accent: '#1f5a3d' },
    schemaCategory: 'HealthApplication',
  },
  tradeErp,
  visaDrive,
  flowWa,
  bhumiMistry,
  marginClub,
  {
    slug: 'nutrisuite',
    name: 'NutriSuite',
    category: 'Full-stack product',
    year: '2025',
    role: 'Full-stack development',
    summary:
      'A diet-management app that connects nutritionists and clients through diet plans, weekly check-ins and progress charts, with a dashboard for each role.',
    stack: ['Next.js', 'TypeScript', 'Express', 'MongoDB', 'Recharts', 'Cloudinary'],
    featured: false,
    home: { name: 'home', alt: 'NutriSuite landing page showing an illustrated preview of the client dashboard' },
    mobile: { name: 'mobile', alt: 'NutriSuite landing page on a phone' },
    shots: [
      { name: 'steps', alt: 'NutriSuite “How it works” section with three steps', caption: 'Onboarding in three steps' },
      { name: 'updates', alt: 'Weekly client updates with weight, mood and notes', caption: 'Weekly updates, ready to review (fictional data)' },
    ],
    problem:
      'Diet plans go out as PDFs, progress comes back over WhatsApp, and the nutritionist keeps the whole picture in a spreadsheet. NutriSuite puts that loop in one place.',
    decisions: [
      {
        title: 'The weekly check-in is a real data model',
        body: 'Weight, a five-step mood scale, an optional photo and notes are stored as one record, with a review flag and written feedback. That structure is what makes the progress charts possible.',
      },
      {
        title: 'Files stay out of the database',
        body: 'Plans and progress photos go to Cloudinary, and MongoDB keeps the references. Photos are capped at 1200px and converted to WebP on upload.',
      },
      {
        title: 'The API protects itself',
        body: 'An Express 5 service with JWT sessions, bcrypt password hashing, Helmet headers and rate limiting on every /api route.',
      },
    ],
    solution:
      'A Next.js frontend and a separate Express API. Clients see plans, send updates and log meals. Nutritionists manage clients, assign plans, review check-ins and reply.',
    outcomes: ['Live, with client and admin roles', 'Frontend and backend source are public'],
    liveUrl: 'https://nutri-suite.vercel.app/',
    githubUrl: 'https://github.com/punit-mistry/diet-sass',
    article: 'building-nutrisuite-diet-management-platform',
    tone: { bg: '#1c1226', fg: '#f6effb', muted: '#bfb0cb', accent: '#f0a4d8' },
    schemaCategory: 'HealthApplication',
  },
  {
    slug: 'open-wa-automations',
    name: 'Open WA Automations',
    category: 'Product marketing site',
    year: '2026',
    role: 'Design and development',
    summary:
      'A product site for a WhatsApp automation platform that explains the product by letting visitors use it: a chat demo, a workflow view and live calculators.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Bun'],
    featured: false,
    home: { name: 'home', alt: 'Open WA Automations workflow section: trigger, condition, send message, delay' },
    mobile: { name: 'mobile', alt: 'Open WA Automations workflow section on a phone' },
    shots: [
      { name: 'integrations', alt: 'Integrations grid with OpenAI, HubSpot, Slack, Shopify and other tools', caption: 'Integrations, laid out as a socket board' },
    ],
    problem:
      'Automation tools are hard to picture from a feature list. Visitors needed to understand triggers, conditions and AI replies without booking a call first.',
    decisions: [
      {
        title: 'Show it working',
        body: 'An AI chat demo, an API playground and a step-by-step workflow replace paragraphs of explanation.',
      },
      {
        title: 'Let people do their own maths',
        body: 'ROI and pricing calculators respond to message volume and team size as you drag.',
      },
      {
        title: 'Built for keyboards too',
        body: 'A command palette jumps to any section, and one key opens a WhatsApp conversation.',
      },
    ],
    solution:
      'A Next.js site with product, pricing, blog and contact routes, share images generated per page, and light and dark themes.',
    outcomes: ['Live', 'Source is public on GitHub', 'Figures shown on the site are demo content'],
    liveUrl: 'https://openwaautomation.vercel.app/',
    githubUrl: 'https://github.com/punit-mistry/open-wa-landing-page',
    article: 'open-wa-automation-platform',
    tone: { bg: '#06251a', fg: '#effaf4', muted: '#a3c4b4', accent: '#4be08b' },
    schemaCategory: 'BusinessApplication',
  },
  {
    slug: 'express-builder',
    name: 'Express Builder',
    category: 'Developer tool',
    year: '2023',
    role: 'Product and development',
    summary:
      'A visual generator for Express.js backends. Pick a database, middleware, auth and caching, then read and copy a complete project.',
    stack: ['Next.js', 'JavaScript', 'Node.js', 'Express', 'GSAP', 'Framer Motion'],
    featured: false,
    home: { name: 'home', alt: 'Express Builder with project options on the left and the generated files on the right' },
    mobile: { name: 'mobile', alt: 'Express Builder generated code on a phone' },
    shots: [{ name: 'docs', alt: 'Express Builder documentation index', caption: 'Docs that match the generated code' }],
    problem:
      'Every Express project begins with the same hour: folders, middleware, a database connection, auth, then CRUD routes. It is repetitive, and slightly different every time.',
    decisions: [
      {
        title: 'The generator is one pure function',
        body: 'Options go in and a map of file paths to source comes out. That keeps the preview, the file tree and the API route in agreement.',
      },
      {
        title: 'Options change real code',
        body: 'Choosing PostgreSQL over MongoDB rewrites config, models and controllers. JWT auth and Redis are optional.',
      },
      {
        title: 'Read before you copy',
        body: 'Files appear in a tree next to the options, so you can check the structure first.',
      },
    ],
    solution:
      'A browser-based builder with a live file tree, documentation and examples. It began in 2023 as a small CRUD generator and has been rebuilt since.',
    outcomes: ['Live, free to use', 'Source is public on GitHub'],
    liveUrl: 'https://express-builder-app.vercel.app/',
    githubUrl: 'https://github.com/punit-mistry/Express_builder_app',
    article: 'scaffolding-express-apps-cli-generator',
    tone: { bg: '#14110d', fg: '#f4eee5', muted: '#b9ad9c', accent: '#d9b98c' },
    schemaCategory: 'DeveloperApplication',
  },
  goodnoise,
  droproom,
  {
    slug: 'orange-clinic',
    name: 'Orange Clinic',
    category: 'Client website',
    year: '2025',
    role: 'Design and development',
    summary: 'A website for wellness specialist Aditi Khanduri, with clinical and corporate services, recommendations and patient feedback.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    featured: false,
    home: { name: 'home', alt: 'Orange Clinic home page: “Hi! This is Aditi Khanduri” beside a plate of colourful food' },
    mobile: { name: 'mobile', alt: 'Orange Clinic home page on a phone' },
    shots: [{ name: 'services', alt: 'Orange Clinic services page with corporate and clinical tabs', caption: 'Corporate and clinical services' }],
    problem: 'One practitioner serves two audiences, companies and individual patients, who look for different things.',
    decisions: [
      { title: 'Two audiences, one page', body: 'Services are split into corporate and clinical tabs, with the detail for each one in a dialog.' },
      { title: 'Content lives in data files', body: 'Services and testimonials are plain data, so copy can change without touching components.' },
    ],
    solution: 'A bright, four-page Next.js site covering the practice, its services and recommended products.',
    outcomes: ['Live', 'Source is public on GitHub'],
    liveUrl: 'https://orange-clinic.vercel.app/',
    githubUrl: 'https://github.com/punit-mistry/orange-clinic/tree/master',
    article: 'orange-clinic-management-platform',
    tone: { bg: '#fff0e0', fg: '#2a1a0c', muted: '#6b5340', accent: '#a34a00' },
    schemaCategory: 'BusinessApplication',
  },
  {
    slug: 'admin-dashboard',
    name: 'Admin Dashboard',
    category: 'Internal tool',
    role: 'Frontend development',
    summary: 'A React admin dashboard for tracking activity and managing data and processes, integrated with MongoDB.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Recharts', 'MongoDB'],
    featured: false,
    shots: [],
    problem: 'Activity, users and day-to-day data needed one place to be tracked and managed.',
    decisions: [
      { title: 'Charts and tables from the same data', body: 'Recharts handles the overview, and tables handle the detail behind it.' },
      { title: 'Access follows the role', body: 'What someone can see and change depends on the role they sign in with.' },
    ],
    solution: 'A React dashboard with charts, user management and role-based access, backed by MongoDB.',
    outcomes: ['Private build, so there is no public demo'],
    article: 'building-real-time-admin-dashboard',
    tone: { bg: '#15181d', fg: '#f1f3f5', muted: '#a7afb9', accent: '#9cc4ff' },
    schemaCategory: 'BusinessApplication',
  },
  {
    slug: 'whatsapp-business-bot',
    name: 'WhatsApp Business Bot',
    category: 'Automation',
    role: 'Backend development',
    summary: 'An e-commerce WhatsApp bot on the official API. Customers browse products and shop without leaving the conversation.',
    stack: ['Node.js', 'Express', 'WhatsApp API', 'MongoDB'],
    featured: false,
    shots: [],
    problem: 'Customers were already on WhatsApp. Sending them to a separate storefront added steps to every order.',
    decisions: [
      { title: 'The official API', body: 'The bot runs on the WhatsApp Business API, with Express handling incoming webhooks.' },
      { title: 'Shopping as a conversation', body: 'Browsing and ordering are steps in a chat, with MongoDB keeping track of where each customer is.' },
    ],
    solution: 'A Node.js service that lets customers view products and shop through WhatsApp messages.',
    outcomes: ['Private build, so there is no public demo'],
    article: 'whatsapp-business-bot-nodejs',
    tone: { bg: '#0b2420', fg: '#eef8f5', muted: '#a1c0b8', accent: '#6fe0bd' },
    schemaCategory: 'BusinessApplication',
  },
];

export const FEATURED = PROJECTS.filter((p) => p.featured);
export const ARCHIVE = PROJECTS.filter((p) => !p.featured);
export const projectBySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug);
