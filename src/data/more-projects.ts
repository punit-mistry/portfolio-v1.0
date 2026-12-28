import type { Project } from './projects';

// Second set of projects, same rules as projects.ts: checked facts only.
// Dashboard screens come from local copies filled with fictional data.
const FICTIONAL = 'Names and figures in the screens are fictional';

export const tradeErp: Project = {
  slug: 'trade-erp',
  name: 'Tradeline ERP',
  category: 'Business software',
  year: '2026',
  role: 'Full-stack development',
  summary: 'An ERP for commodity traders: book a trade once, then run its contract, shipping documents and dispatch from the same record.',
  stack: ['Next.js', 'React', 'TypeScript', 'Convex', 'Tailwind CSS'],
  featured: true,
  home: { name: 'dashboard', alt: 'Tradeline ERP dashboard with contract counts, open trade value and pending actions' },
  mobile: { name: 'mobile', alt: 'Tradeline ERP dashboard on a phone' },
  shots: [
    { name: 'book-trade', alt: 'First step of the trade booking form with a live trade summary', caption: 'Booking a trade in five steps, saved as you go' },
    { name: 'dispatch', alt: 'Dispatch board with checklist progress for each shipment', caption: 'How far each shipment has got' },
  ],
  problem: 'A physical trade leaves a long paper trail. Kept in spreadsheets and folders, the same quantity and price get typed again and again, and nobody is sure which contract is current.',
  decisions: [
    { title: 'Issued contracts cannot drift', body: 'Issuing takes a snapshot of the trade. It is blocked if the trade changed after drafting, and the old version stays in force until its replacement is issued.' },
    { title: 'Numbers never collide', body: 'Trade and contract numbers come from a counter inside the database transaction, so two people booking at once never get the same one.' },
    { title: 'Permissions live on the server', body: 'Admin, manager and staff roles are checked in the backend, and an activity log records who changed which field.' },
  ],
  solution: 'Guided trade booking with autosave and templates, versioned PDF contracts, bills of lading, dispatch checklists and manager approvals, on a database that updates every screen live.',
  outcomes: ['Working software, with no public demo', FICTIONAL],
  tone: { bg: '#0f1b2d', fg: '#eef3fa', muted: '#a9b8cc', accent: '#7fb2ff' },
  schemaCategory: 'BusinessApplication',
};

export const visaDrive: Project = {
  slug: 'visa-drive',
  name: 'VisaDrive',
  category: 'Visa portal and CRM',
  year: '2026',
  role: 'Full-stack development',
  summary: 'A visa application platform: public website, customer portal, travel-partner portal and staff CRM working from one set of records.',
  stack: ['Next.js', 'TypeScript', 'Convex', 'Clerk', 'Razorpay', 'WhatsApp Cloud API'],
  featured: true,
  home: { name: 'admin', alt: 'VisaDrive staff dashboard with applications, documents to review and payments' },
  mobile: { name: 'mobile', alt: 'VisaDrive customer portal on a phone' },
  shots: [
    { name: 'application', alt: 'One visa application with customer, trip and status panels', caption: 'One case, with the customer, the trip and the next status together' },
    { name: 'website', alt: 'VisaDrive public home page with a destination search', caption: 'The public site starts with one question: where are you travelling?' },
  ],
  problem: 'Every destination has its own documents, fees and appointments, and applicants keep asking where their case is. Over calls and chat, that answer lives in someone’s head.',
  decisions: [
    { title: 'A payment counts once', body: 'The browser and Razorpay both report a payment. Both go through one step that recalculates the amount and ignores repeats.' },
    { title: 'Four surfaces, one backend', body: 'Visitors, customers, partners and staff each get their own screens, and every request is checked on the server for who may see what.' },
    { title: 'Sensitive details stay protected', body: 'Documents open only through permission-checked links, and saved appointment logins are encrypted.' },
  ],
  solution: 'Customers apply, upload documents and follow a status timeline. Staff review documents, update cases and answer WhatsApp enquiries from a shared inbox.',
  outcomes: ['Live preview available', 'Some fees on the preview are sample data', FICTIONAL],
  liveUrl: 'https://visa-drive.vercel.app',
  tone: { bg: '#2a0d10', fg: '#fbf1f1', muted: '#cfadb0', accent: '#ff8a8e' },
  schemaCategory: 'BusinessApplication',
};

export const flowWa: Project = {
  slug: 'flowwa',
  name: 'FlowWA',
  category: 'Automation prototype',
  year: '2026',
  role: 'Product and development',
  summary: 'A prototype dashboard for WhatsApp automation: draw a conversation as connected steps, with contacts, campaigns and tickets beside it.',
  stack: ['Next.js', 'TypeScript', 'React Flow', 'Prisma', 'SQLite', 'Node.js'],
  featured: true,
  home: { name: 'flow-builder', alt: 'FlowWA flow builder with trigger and input steps connected on a canvas' },
  mobile: { name: 'mobile', alt: 'FlowWA dashboard on a phone' },
  shots: [{ name: 'tickets', alt: 'FlowWA ticket board with open, pending, resolved and closed columns', caption: 'Support tickets on a drag-and-drop board' }],
  problem: 'A shared WhatsApp number becomes a queue nobody owns, and a bot only its developer understands is hard to trust or change.',
  decisions: [
    { title: 'The flow is the documentation', body: 'Messages, questions, conditions and tickets are blocks on a canvas, and a simulator plays the conversation before anyone receives it.' },
    { title: 'Conversations that can wait', body: 'A flow is designed to pause at a question, keep its place and carry on when the reply arrives.' },
    { title: 'Two services, not one', body: 'The dashboard and the WhatsApp connection run separately, so a dropped session does not take the dashboard down.' },
  ],
  solution: 'A visual builder with 24 block types, tagged contacts with CSV import, paced broadcasts and a Kanban ticket board.',
  outcomes: ['Working prototype, not a released service', 'Connects through WhatsApp Web, not Meta’s official API', FICTIONAL],
  liveUrl: 'https://flow-wa-six.vercel.app',
  tone: { bg: '#0b120d', fg: '#eaf6ee', muted: '#9fb5a6', accent: '#4bd88a' },
  schemaCategory: 'BusinessApplication',
};

export const bhumiMistry: Project = {
  slug: 'bhumi-mistry',
  name: 'Bhumi Mistry Interiors',
  category: 'Client website',
  role: 'Design and development',
  summary: 'An interior design studio website where a floor plan turns into a finished home as you scroll.',
  stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Lenis'],
  featured: true,
  home: { name: 'walkthrough', alt: 'Kitchen scene from the scrolling walkthrough on the Bhumi Mistry Interiors site' },
  mobile: { name: 'mobile', alt: 'Bhumi Mistry Interiors home page on a phone' },
  shots: [
    { name: 'blueprint', alt: 'Floor turning from an architectural drawing into finished wood', caption: 'Blueprint to reality: the drawing becomes the room' },
    { name: 'comparison', alt: 'Bedroom with a draggable comparison slider', caption: 'Two treatments of the same room' },
  ],
  problem: 'Visitors judge a designer’s site like a room. A plain gallery shows the result without the thinking a client is paying for.',
  decisions: [
    { title: 'Video that follows the scroll', body: 'Jumping around a video stutters, so the site eases towards the scroll position and seeks only when the last frame is ready.' },
    { title: 'Local pages from one source', body: 'Services and areas come from a typed content file, which builds a static page for each combination.' },
    { title: 'Enquiries go where the studio already is', body: 'The form opens WhatsApp with the details filled in.' },
  ],
  solution: 'A scroll-led story with a day-to-night room, an interactive floor plan and a comparison slider, backed by practical service pages.',
  outcomes: ['Live', 'The room images are concept visuals'],
  liveUrl: 'https://bhumi-mistry.vercel.app',
  tone: { bg: '#2b211a', fg: '#f3e9db', muted: '#c2b09c', accent: '#dcae70' },
  schemaCategory: 'BusinessApplication',
};

export const marginClub: Project = {
  slug: 'margin-club',
  name: 'Margin Club',
  category: 'Analytics experiment',
  year: '2026',
  role: 'Product, design and development',
  summary: 'An experimental analytics product that investigates why a store’s sales can rise while its profit falls. All of its data is fictional.',
  stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'SVG', 'Canvas'],
  featured: true,
  home: { name: 'home', alt: 'Margin Club home page with one line rising for sales and another falling for profit' },
  mobile: { name: 'mobile', alt: 'Margin Club home page on a phone' },
  shots: [
    { name: 'investigation', alt: 'Discount investigation with revenue and profit bars by month', caption: 'The discount trap: revenue against the profit that stayed' },
    { name: 'question', alt: 'An answer about falling margins with the figures behind it', caption: 'Ask why margins fell and the answer shows its working' },
  ],
  problem: 'Sellers watch revenue and miss what discounts, fees and shipping do to profit. Most dashboards show the numbers and leave the reason to the reader.',
  decisions: [
    { title: 'Questions, not charts', body: 'Each view covers one question about discounts, products, customers or channels, and opens with its conclusion in plain words.' },
    { title: 'Answers that show their working', body: 'Typed questions are answered by rules and arithmetic in the browser, not a language model, with the figures on display.' },
    { title: 'One set of calculations', body: 'Charts, answers and exports share the same functions, so they cannot disagree.' },
  ],
  solution: 'An interactive case file with hand-built charts, drill-down to single orders and CSV export, running entirely in the browser.',
  outcomes: ['Live experiment', 'The store, its customers and every figure are fictional'],
  liveUrl: 'https://margin-club-mu.vercel.app/',
  tone: { bg: '#e9e0cf', fg: '#14120f', muted: '#5c5447', accent: '#a82510' },
  schemaCategory: 'BusinessApplication',
};

export const goodnoise: Project = {
  slug: 'goodnoise-studio',
  name: 'GOODNOISE Studio',
  category: 'Client website',
  role: 'Design and development',
  summary: 'A loud, type-led website for a creative marketing agency, with tools visitors can play with before they get in touch.',
  stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Lenis', 'Playwright'],
  featured: false,
  home: { name: 'home', alt: 'GOODNOISE Studio home page with very large type on blue' },
  mobile: { name: 'mobile', alt: 'GOODNOISE Studio home page on a phone' },
  shots: [
    { name: 'playground', alt: 'Brand playground with controls for colour, type and voice', caption: 'Change colour, type and voice, and watch the brand change' },
    { name: 'brief-builder', alt: 'First step of the project brief builder', caption: 'The brief, in five short steps' },
  ],
  problem: 'A creative agency has to show character and still answer a buyer’s plain questions, even before it has client work to publish.',
  decisions: [
    { title: 'Forms that tell the truth', body: 'If an enquiry cannot be delivered, the visitor is told and shown another way to get in touch.' },
    { title: 'Private by design', body: 'The playground and self-assessment run in the browser, so answers never leave the device.' },
  ],
  solution: 'Six service pages, a brand playground, a self-assessment and a five-step brief, with automated browser tests for the main journeys.',
  outcomes: ['Live', 'Its concept projects are labelled as fictional'],
  liveUrl: 'https://marketing-agency-website-green.vercel.app',
  tone: { bg: '#1238e8', fg: '#ffffff', muted: '#d3dbff', accent: '#d4ff32' },
  schemaCategory: 'BusinessApplication',
};

export const droproom: Project = {
  slug: 'droproom',
  name: 'DROPROOM',
  category: 'E-commerce concept',
  year: '2026',
  role: 'Design and development',
  summary: 'A concept store for a fictional streetwear label, from the first scroll to a test-mode checkout.',
  stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Razorpay'],
  featured: false,
  home: { name: 'home', alt: 'DROPROOM home page with an oversized wordmark behind a jacket' },
  mobile: { name: 'mobile', alt: 'DROPROOM home page on a phone' },
  shots: [
    { name: 'shop', alt: 'DROPROOM shop with category filters and product cards', caption: 'The shop, filtered by category' },
    { name: 'product', alt: 'Hoodie product page with sizes and quantity', caption: 'A product page that keeps the choice simple' },
  ],
  problem: 'A streetwear label sells scarcity and a point of view. A standard grid of thumbnails says neither.',
  decisions: [
    { title: 'Prices come from the server', body: 'The browser sends only the item, size and quantity. The server works out the total and checks the payment signature.' },
    { title: 'No accidental sales', body: 'Live payment keys are refused on purpose, because nothing here is for sale.' },
  ],
  solution: 'A catalogue with category filters, search, quick view, a bag that survives a reload, and light and dark themes.',
  outcomes: ['Live demo of a fictional label', 'Checkout runs in test mode, with no real orders'],
  liveUrl: 'https://droproom-rouge.vercel.app',
  tone: { bg: '#0b0e15', fg: '#e9e2d3', muted: '#a8a396', accent: '#ff7a47' },
  schemaCategory: 'ShoppingApplication',
};
