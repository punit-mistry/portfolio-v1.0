import { useRef, useEffect } from 'react';
import { useNavigate } from 'react-router';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const PROJECTS = [
  {
    name: 'Healthy E-Living',
    description: 'Work with a clinical dietitian to create a personalized nutrition plan tailored to your lifestyle, medical history, and long-term health goals.',
    tech: 'Next.js · TypeScript · Tailwind CSS',
    image: '/health-e-living.png',
    imageWebp: '/health-e-living.webp',
    alt: 'Healthy E-Living nutrition platform homepage with dietitian consultation booking and personalized meal planning',
    direction: -60,
    liveUrl: 'https://healthy-e-living.vercel.app/',
    githubUrl: 'https://github.com/punit-mistry/healthy-e-living',
  },
  {
    name: 'Orange Clinic',
    description: 'A modern clinic management platform for healthcare providers to manage appointments, patient records, and medical documentation efficiently.',
    tech: 'React · TypeScript · Tailwind CSS',
    image: '/orange-clinic.png',
    imageWebp: '/orange-clinic.webp',
    alt: 'Orange Clinic management dashboard with appointment scheduling, patient records, and medical documentation',
    direction: 60,
    liveUrl: 'https://orange-clinic.vercel.app/',
    githubUrl: 'https://github.com/punit-mistry/orange-clinic/tree/master',
  },
  {
    name: 'Open WA Automations',
    description: 'An enterprise-grade WhatsApp automation platform landing page built with Next.js, featuring AI auto-replies, bulk messaging, CRM integrations, visual workflow builder, team inbox, and real-time analytics — designed to convert and showcase 14 integrated capabilities for business communication at scale.',
    tech: 'Next.js · TypeScript · Tailwind CSS · Bun',
    image: '/project-openwa-automations.png',
    imageWebp: '/project-openwa-automations.webp',
    alt: 'Open WA Automations landing page showcasing WhatsApp automation features for business communication',
    direction: -60,
    liveUrl: 'https://openwaautomation.vercel.app/',
    githubUrl: 'https://github.com/punit-mistry/open-wa-landing-page',
  },
  {
    name: 'Admin Dashboard',
    description: 'A comprehensive analytics dashboard featuring real-time data visualization, user management, and role-based access control.',
    tech: 'React · TypeScript · Tailwind · Recharts',
    image: '/project-dashboard.jpg',
    imageWebp: '/project-dashboard.webp',
    alt: 'Admin dashboard UI showing analytics charts, user management table, and real-time data visualization widgets',
    direction: 60,
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    name: 'WhatsApp Business Bot',
    description: 'An intelligent WhatsApp bot built with Node.js that automates customer support, handles orders, and integrates with external APIs for seamless business communication.',
    tech: 'Node.js · Express · WhatsApp API · MongoDB',
    image: '/project-bot.jpg',
    imageWebp: '/project-bot.webp',
    alt: 'WhatsApp business bot interface showing automated customer chat, order management, and API integration dashboard',
    direction: -60,
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    name: 'Express Builder',
    description: 'A visual tool for rapidly scaffolding Express.js applications with pre-configured middleware, database connections, and API endpoint generators.',
    tech: 'Node.js · Express · CLI · Inquirer.js',
    image: '/project-cli.jpg',
    imageWebp: '/project-cli.webp',
    alt: 'Express.js project builder CLI tool showing scaffolding options, middleware configuration, and API endpoint generator interface',
    direction: 60,
    liveUrl: 'https://express-builder-app.vercel.app/',
    githubUrl: 'https://github.com/punit-mistry/Express_builder_app',
  },
  {
    name: 'NutriSuite',
    description: 'A comprehensive full-stack diet management platform connecting clients with nutritionists — featuring diet plan management, weekly progress tracking, real-time analytics dashboards, and secure JWT-based authentication.',
    tech: 'Next.js · TypeScript · Tailwind CSS · MongoDB · Express',
    image: '/project-nurti-suite.png',
    imageWebp: '',
    alt: 'NutriSuite diet management dashboard showing client progress, diet plans, and health analytics',
    direction: -60,
    liveUrl: 'https://nutri-suite.vercel.app/',
    githubUrl: 'https://github.com/punit-mistry/diet-sass',
  },
];

export default function Work() {
  const navigate = useNavigate();
  const sectionRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(labelRef.current,
        { opacity: 0, x: -20 },
        {
          opacity: 1, x: 0, duration: 0.6,
          scrollTrigger: { trigger: section, start: 'top 80%', toggleActions: 'play none none none' },
        }
      );

      if (headingRef.current) {
        const words = headingRef.current.querySelectorAll('.word');
        gsap.fromTo(words,
          { opacity: 0, y: 30 },
          {
            opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
            scrollTrigger: { trigger: section, start: 'top 75%', toggleActions: 'play none none none' },
          }
        );
      }

      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        const dir = PROJECTS[i].direction;

        gsap.fromTo(card,
          { opacity: 0, x: dir },
          {
            opacity: 1, x: 0, duration: 0.8, ease: 'power3.out',
            scrollTrigger: { trigger: card, start: 'top 80%', toggleActions: 'play none none none' },
          }
        );

        const inner = card.querySelector('.card-inner');
        if (inner) {
          gsap.to(inner, {
            y: -20,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          });
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const headingWords = 'Featured Work'.split(' ');

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative w-full"
      style={{ padding: '140px 24px' }}
    >
      <div className="max-w-[1200px] mx-auto">
        <span
          ref={labelRef}
          className="font-label block mb-6"
          style={{ opacity: 0, color: 'hsl(var(--primary))' }}
        >
          Portfolio
        </span>

        <h2
          ref={headingRef}
          className="font-heading mb-16"
          style={{ fontSize: 'clamp(32px, 5vw, 56px)', letterSpacing: '-2px', color: 'hsl(var(--foreground))' }}
        >
          {headingWords.map((word, i) => (
            <span key={i} className="word inline-block mr-[0.3em]">
              {word}
            </span>
          ))}
        </h2>

        <div className="flex flex-col gap-8">
          {PROJECTS.map((project, i) => (
            <div
              key={i}
              ref={el => { cardsRef.current[i] = el; }}
              className="card-project card-glass overflow-hidden will-change-transform"
            >
              <div className={`card-inner grid grid-cols-1 lg:grid-cols-2 gap-8 p-8 lg:p-10 ${i % 2 === 1 ? 'lg:direction-rtl' : ''}`}>
                <div className={`flex flex-col justify-center ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <h3
                    className="font-heading mb-4"
                    style={{ fontSize: 'clamp(24px, 3vw, 32px)', letterSpacing: '-1px', color: 'hsl(var(--foreground))' }}
                  >
                    {project.name}
                  </h3>
                  <p
                    className="text-base mb-4"
                    style={{ color: 'hsl(var(--muted-foreground))', lineHeight: 1.65 }}
                  >
                    {project.description}
                  </p>
                  <p className="font-mono text-sm mb-6" style={{ color: 'hsl(var(--muted-foreground) / 0.6)' }}>
                    {project.tech}
                  </p>
                  <div className="flex items-center gap-6">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-cta inline-flex items-center gap-2 transition-colors duration-300 btn-accent"
                      aria-label={`View live demo of ${project.name}`}
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-cta inline-flex items-center gap-2 transition-colors duration-300 btn-accent"
                      aria-label={`View source code of ${project.name} on GitHub`}
                    >
                      <Github size={16} />
                      GitHub
                    </a>
                    <button
                      onClick={() => navigate(`/projects/${project.name.toLowerCase().replace(/\s+/g, '-')}`)}
                      className="font-cta inline-flex items-center gap-2 transition-colors duration-300 btn-accent"
                      aria-label={`View details of ${project.name}`}
                    >
                      Details <ArrowRight size={16} />
                    </button>
                  </div>
                </div>

                <div className={`flex items-center ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                  {project.image ? (
                    <picture>
                      {project.imageWebp && <source srcSet={project.imageWebp} type="image/webp" />}
                      <source srcSet={project.image} type={project.image.endsWith('.png') ? 'image/png' : 'image/jpeg'} />
                      <img
                        src={project.image}
                        alt={project.alt}
                        className="w-full h-auto rounded-2xl object-cover"
                        style={{ aspectRatio: '16/9' }}
                        loading={i === 0 ? 'eager' : 'lazy'}
                        fetchPriority={i === 0 ? 'high' : 'auto'}
                        decoding="async"
                      />
                    </picture>
                  ) : (
                    <div
                      className="w-full rounded-2xl flex items-center justify-center"
                      style={{
                        aspectRatio: '16/9',
                        background: 'linear-gradient(135deg, hsl(var(--primary) / 0.2), hsl(var(--accent-2) / 0.2))',
                      }}
                    >
                      <span className="font-heading text-3xl opacity-40" style={{ color: 'hsl(var(--foreground))' }}>
                        {project.name.split(' ').map(w => w[0]).join('')}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
