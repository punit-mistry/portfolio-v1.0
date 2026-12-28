export const SITE = {
  url: 'https://punit-dev.vercel.app',
  name: 'Punit Mistry',
  role: 'Full Stack Developer',
  location: 'Navi Mumbai, India',
  email: 'punitmistr@gmail.com',
  phone: '+918286075880',
  resume: '/resume.pdf',
  title: 'Punit Mistry — Full Stack Developer | React, Next.js, Node.js & Vue.js',
  description:
    'Punit Mistry is a full stack developer in Navi Mumbai building fast, expressive digital products with React, Next.js, Vue.js, Node.js and TypeScript.',
} as const;

export const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/punit-mistry' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/punit-mistry-404ba2220' },
  { label: 'Instagram', href: 'https://www.instagram.com/punitmistryy' },
] as const;

export const whatsapp = (text: string) => `https://wa.me/918286075880?text=${encodeURIComponent(text)}`;

export const NAV = [
  { label: 'Work', hash: '#work' },
  { label: 'About', hash: '#about' },
  { label: 'Articles', hash: '#articles' },
  { label: 'Contact', hash: '#contact' },
] as const;

/** Everything on the home page, for the menu and the command palette. */
export const SECTIONS = [
  { label: 'Selected work', hash: '#work' },
  { label: 'About', hash: '#about' },
  { label: 'Experience', hash: '#experience' },
  { label: 'Skills', hash: '#skills' },
  { label: 'Testimonials', hash: '#testimonials' },
  { label: 'Articles', hash: '#articles' },
  { label: 'FAQ', hash: '#faq' },
  { label: 'Contact', hash: '#contact' },
] as const;
