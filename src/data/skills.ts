// The skills diagram. `work` links to projects by slug, roles by id, and
// articles by id, so every technology points at something real.
export interface Skill {
  id: string;
  name: string;
  use: string;
  related: string[];
  work: string[];
}
export interface SkillGroup { name: string; skills: Skill[] }

const s = (id: string, name: string, use: string, related: string[], work: string[]): Skill => ({ id, name, use, related, work });

export const SKILL_GROUPS: SkillGroup[] = [
  {
    name: 'Frontend',
    skills: [
      s('react', 'React', 'My default for product interfaces: dashboards, dense tables, and anything with a lot of state on screen.', ['nextjs', 'typescript', 'tanstack'], ['ithink-logistics', 'agarwal-packers', 'nutrisuite']),
      s('nextjs', 'Next.js', 'For products that need fast first loads and good SEO. I have moved a production app to it, module by module.', ['react', 'vercel', 'vue'], ['ithink-logistics', 'healthy-e-living', 'nutrisuite', 'open-wa-automations']),
      s('vue', 'Vue.js', 'Enterprise dashboards with Vuex and PrimeVue. I know where its data tables slow down, and what to do about it.', ['nextjs', 'javascript'], ['ithink-logistics']),
      s('typescript', 'TypeScript', 'On by default. Shared types keep the interface and the API honest with each other.', ['react', 'node'], ['ithink-logistics', 'healthy-e-living', 'nutrisuite', 'open-wa-automations', 'orange-clinic']),
      s('javascript', 'JavaScript', 'The base layer, including Web Workers when heavy work needs to leave the main thread.', ['node', 'typescript'], ['agarwal-packers', 'express-builder']),
      s('tailwind', 'Tailwind CSS', 'Quick, consistent styling on top of a set of design tokens.', ['figma', 'react'], ['healthy-e-living', 'nutrisuite', 'open-wa-automations', 'orange-clinic']),
      s('tanstack', 'TanStack Query', 'Server state, caching and background refresh, without hand-written loading logic.', ['react', 'rest'], ['ithink-logistics']),
    ],
  },
  {
    name: 'Backend',
    skills: [
      s('node', 'Node.js', 'APIs, webhooks and automation services.', ['express', 'typescript'], ['nutrisuite', 'whatsapp-business-bot', 'express-builder']),
      s('express', 'Express', 'Small, readable APIs. I like it enough to have built a generator for it.', ['node', 'mongodb', 'rest'], ['nutrisuite', 'express-builder', 'whatsapp-business-bot']),
      s('rest', 'REST APIs', 'Designing them, consuming them, and trimming responses until pages feel quick.', ['express', 'graphql'], ['ithink-logistics', 'nutrisuite']),
      s('graphql', 'GraphQL', 'When a client needs to choose its own shape of data.', ['rest'], []),
      s('supabase', 'Supabase', 'Postgres, auth and storage for products that need to start quickly.', ['postgres'], []),
    ],
  },
  {
    name: 'Databases',
    skills: [
      s('mongodb', 'MongoDB', 'Document models for apps whose shape is still settling.', ['express', 'redis'], ['nutrisuite', 'whatsapp-business-bot', 'admin-dashboard']),
      s('postgres', 'PostgreSQL', 'Relational data, where the relationships matter.', ['prisma', 'supabase'], ['express-builder']),
      s('redis', 'Redis', 'Caching, and taking pressure off a database.', ['mongodb', 'node'], ['express-builder']),
      s('prisma', 'Prisma', 'Typed queries and migrations over SQL.', ['postgres', 'typescript'], []),
    ],
  },
  {
    name: 'Infrastructure',
    skills: [
      s('vercel', 'Vercel', 'Where most of my projects live, including this one.', ['nextjs', 'cicd'], ['healthy-e-living', 'nutrisuite', 'open-wa-automations', 'express-builder']),
      s('docker', 'Docker', 'Matching local and server environments.', ['cicd', 'aws'], []),
      s('cicd', 'CI/CD', 'Every push builds, so mistakes surface early.', ['git', 'vercel'], []),
      s('aws', 'AWS basics', 'Enough to deploy and find my way around.', ['docker'], []),
    ],
  },
  {
    name: 'Creative development',
    skills: [
      s('gsap', 'GSAP', 'Scroll choreography. It drives the opening sequence on this page.', ['three', 'motion'], ['express-builder']),
      s('three', 'Three.js', 'The titanium monogram above: eight parts, custom geometry, no model files.', ['gsap'], []),
      s('motion', 'Framer Motion', 'Interface transitions inside React apps.', ['react', 'gsap'], ['open-wa-automations', 'express-builder', 'orange-clinic']),
    ],
  },
  {
    name: 'AI and automation',
    skills: [
      s('claude', 'Claude Code', 'Prototypes, refactors and tests. It helped us demo a custom table early enough to decide on a migration.', ['nextjs', 'agents'], ['vue-to-nextjs-migration-table-performance']),
      s('agents', 'LLMs and agents', 'What I am learning in the open right now: how agents plan, use tools and fail.', ['claude', 'node'], ['why-everyone-should-learn-llms-agentic-ai']),
      s('whatsapp', 'WhatsApp API', 'Bots that answer, sell and send updates where customers already are.', ['node', 'express'], ['whatsapp-business-bot', 'agarwal-packers']),
    ],
  },
  {
    name: 'Developer tools',
    skills: [
      s('git', 'Git', 'Small commits, and reviews that explain the reason.', ['cicd'], []),
      s('figma', 'Figma', 'Reading design files closely, and sketching my own.', ['tailwind'], []),
      s('python', 'Python', 'Scripts and one-off data work.', ['agents'], []),
    ],
  },
];

export const ALL_SKILLS = SKILL_GROUPS.flatMap((g) => g.skills);
export const skillById = (id: string) => ALL_SKILLS.find((k) => k.id === id);
