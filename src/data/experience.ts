// Taken from public/resume.pdf. Keep the two in step.
export interface Role {
  id: string;
  from: string;
  to: string;
  company: string;
  title: string;
  summary: string;
  points: string[];
  stack: string[];
  article?: { slug: string; label: string };
}

export const ROLES: Role[] = [
  {
    id: 'ithink-logistics',
    from: '2023',
    to: 'Now',
    company: 'iThink Logistics',
    title: 'Front-End Developer, since November 2023',
    summary: 'Enterprise dashboards for logistics teams who live in very large tables all day.',
    points: [
      'Played a key role in moving the product from Vue.js to Next.js for better rendering performance, SEO and scalability.',
      'Optimised complex data-table workflows with caching, async processing and batching. Processing that took nearly a month now takes a few hours.',
      'Cut load and render cost with code-splitting, lazy loading and leaner API responses.',
      'Contribute to frontend architecture decisions and code reviews across the React and Vue codebases.',
    ],
    stack: ['Vue.js', 'Vuex', 'React', 'Next.js', 'TypeScript'],
    article: { slug: 'vue-to-nextjs-migration-table-performance', label: 'Read how the migration started' },
  },
  {
    id: 'agarwal-packers',
    from: '2022',
    to: '2023',
    company: 'Agarwal Packers and Movers',
    title: 'Front-End Developer, February 2022 to October 2023',
    summary: 'Client dashboards, and a WhatsApp bot that kept customers updated without a phone call.',
    points: [
      'Built responsive client dashboards in React and JavaScript.',
      'Connected dashboard workflows to WhatsApp bot APIs for real-time customer updates.',
      'Reduced manual support work through chatbot-driven interactions and status tracking.',
      'Built reusable components shared across several web applications.',
    ],
    stack: ['React', 'JavaScript', 'WhatsApp API'],
  },
];

export const EDUCATION = [
  { years: '2022–24', what: 'MSc, Information Technology', where: 'Nagindas Khandwala College' },
  { years: '2019–22', what: 'BSc, Information Technology', where: 'Nagindas Khandwala College' },
];
