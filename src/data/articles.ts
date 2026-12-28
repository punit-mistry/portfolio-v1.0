// Article metadata, newest first. The body of each article lives in
// src/content/articles/<id>.md. To publish: add an entry here, add the .md file,
// then run `npm run og:generate` and commit the card.
export interface ArticleMeta {
  id: string;
  title: string;
  excerpt: string;
  /** Human-readable publication date. */
  date: string;
  isoDate: string;
  readTime: string;
  category: string;
  tags: string[];
}

export const ARTICLES: ArticleMeta[] = [
  {
    id: "ai-generated-code-website-security-audit-checklist",
    title: "AI Can Build Your Website in Minutes. But Who's Checking Its Security?",
    excerpt: "AI coding tools are helping developers build faster, but security reviews are often overlooked. Follow this practical 15-day website security checklist to protect your applications.",
    date: "December 28, 2026",
    isoDate: "2026-12-28",
    readTime: "7 min read",
    category: "Cybersecurity",
    tags: ["Cybersecurity","AI","Web Development","Security Checklist","Authorization","Claude Code"],
  },
  {
    id: "why-everyone-should-learn-llms-agentic-ai",
    title: "Why Everyone Should Learn About LLMs and Agentic AI",
    excerpt: "AI has moved from chatbots that answer questions to agents that actually get work done. Here is why understanding LLMs and Agentic AI is becoming a basic skill for everyone, not just developers.",
    date: "December 22, 2026",
    isoDate: "2026-12-22",
    readTime: "7 min read",
    category: "AI",
    tags: ["AI","LLM","Agentic AI","AI Agents","Future of Work","Claude Code","Productivity"],
  },
  {
    id: "vue-to-nextjs-migration-table-performance",
    title: "From Vue to Next.js: Rebuilding Tables for 2,000 Rows and 35+ Columns",
    excerpt: "How I helped improve frontend performance by moving from Vue.js and PrimeVue DataTable to a custom Next.js table implementation, handling up to 2,000 records and 35+ columns.",
    date: "December 14, 2026",
    isoDate: "2026-12-14",
    readTime: "6 min read",
    category: "Performance",
    tags: ["Vue.js","Next.js","React","PrimeVue","DataTable","Frontend Performance","Migration","Virtualization","Claude Code"],
  },
  {
    id: "building-nutrisuite-diet-management-platform",
    title: "Building NutriSuite — A Full-Stack Diet Management Platform",
    excerpt: "How I built NutriSuite, a comprehensive diet management platform with client and admin dashboards, diet plan management, weekly progress tracking, and real-time analytics using Next.js, Express, and MongoDB.",
    date: "July 7, 2026",
    isoDate: "2026-07-07",
    readTime: "10 min read",
    category: "Full stack",
    tags: ["Next.js","TypeScript","Tailwind CSS","MongoDB","Express"],
  },
  {
    id: "building-healthy-e-living-nutrition-platform",
    title: "Building a Personalized Nutrition Platform with Next.js",
    excerpt: "How I built Healthy E-Living — a clinical dietitian platform with personalized meal planning, consultation booking, and progress tracking using Next.js and Tailwind CSS.",
    date: "June 20, 2026",
    isoDate: "2026-06-20",
    readTime: "7 min read",
    category: "Case study",
    tags: ["Next.js","TypeScript","Tailwind CSS","Healthcare"],
  },
  {
    id: "orange-clinic-management-platform",
    title: "Modernizing Healthcare with Orange Clinic Management",
    excerpt: "Lessons from building a comprehensive clinic management platform with appointment scheduling, patient records, and multi-clinic support using React and TypeScript.",
    date: "June 10, 2026",
    isoDate: "2026-06-10",
    readTime: "9 min read",
    category: "Case study",
    tags: ["React","TypeScript","Tailwind CSS","Healthcare"],
  },
  {
    id: "open-wa-automation-platform",
    title: "Building an Enterprise WhatsApp Automation Platform",
    excerpt: "A deep dive into architecting a full-featured WhatsApp automation landing page with AI auto-replies, workflow builder, CRM integrations, and real-time analytics.",
    date: "June 5, 2026",
    isoDate: "2026-06-05",
    readTime: "11 min read",
    category: "Case study",
    tags: ["Next.js","TypeScript","Tailwind CSS","WhatsApp API"],
  },
  {
    id: "building-real-time-admin-dashboard",
    title: "Building a Real-Time Admin Dashboard with React & Recharts",
    excerpt: "A deep dive into architecting a comprehensive analytics dashboard with real-time data visualization, user management, and role-based access control.",
    date: "May 15, 2026",
    isoDate: "2026-05-15",
    readTime: "8 min read",
    category: "Full stack",
    tags: ["React","TypeScript","Recharts","Tailwind"],
  },
  {
    id: "whatsapp-business-bot-nodejs",
    title: "Automating Customer Support with a WhatsApp Business Bot",
    excerpt: "How I built an intelligent WhatsApp bot using Node.js that handles orders, integrates with external APIs, and scales to thousands of conversations.",
    date: "April 28, 2026",
    isoDate: "2026-04-28",
    readTime: "10 min read",
    category: "Automation",
    tags: ["Node.js","Express","WhatsApp API","MongoDB"],
  },
  {
    id: "scaffolding-express-apps-cli-generator",
    title: "Scaffolding Express Apps: Building a CLI Generator",
    excerpt: "Lessons from creating a visual CLI tool that generates Express.js applications with pre-configured middleware, database connections, and API routes.",
    date: "April 10, 2026",
    isoDate: "2026-04-10",
    readTime: "6 min read",
    category: "Tooling",
    tags: ["Node.js","CLI","Express","Inquirer.js"],
  },
];

export const CATEGORIES = [...new Set(ARTICLES.map((a) => a.category))];
