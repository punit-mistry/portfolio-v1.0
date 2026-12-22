import { useRef, useEffect } from 'react';
import { useNavigate } from 'react-router';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const ARTICLES = [
  {
    id: 'why-everyone-should-learn-llms-agentic-ai',
    title: 'Why Everyone Should Learn About LLMs and Agentic AI',
    excerpt: 'AI has moved from chatbots that answer questions to agents that actually get work done. Here is why understanding LLMs and Agentic AI is becoming a basic skill for everyone, not just developers.',
    date: 'December 22, 2026',
    isoDate: '2026-12-22',
    readTime: '7 min read',
    tags: ['AI', 'LLM', 'Agentic AI', 'AI Agents', 'Future of Work', 'Claude Code', 'Productivity'],
    content: `## AI is no longer just a chatbot

A couple of years ago, when someone said "AI", most people pictured a chatbot. You typed a question, it gave you an answer, and that was it.

That picture is already outdated.

Today, AI can write and test code, research a topic across dozens of sources, fill in forms, update a CRM, summarize meetings and run multi-step workflows with very little help.

This shift has a name: **Agentic AI**. And honestly, I think understanding it is becoming one of the most useful skills of this decade, whatever your role is.

## First, the basics in plain words

Before getting into why it matters, let's clear up two terms that get thrown around a lot.

**LLM (Large Language Model)**

This is the "brain". An LLM is a model trained on a huge amount of text, so it can understand and generate language. ChatGPT, Claude and Gemini are all built on LLMs.

You give it text, it gives you text back. It can explain, write, translate, summarize and reason through problems.

**AI Agent**

This is the brain with hands.

An agent uses an LLM, but it doesn't stop at answering. It can:

- Break a goal into smaller steps.
- Use tools like a browser, a terminal, email, files or APIs.
- Look at the result of each step and decide what to do next.
- Keep going until the task is actually done.

Here's the simplest way I can put it:

| | LLM | AI Agent |
|---|---|---|
| What it does | Answers your question | Completes your task |
| How it works | One prompt, one response | Plans, acts, checks, repeats |
| Tools | Usually none | Browser, code, files, APIs |
| Example | "Explain this error" | "Find this bug, fix it and run the tests" |

**An LLM tells you how to do something. An agent does it.**

## Why this matters for everyone, not just developers

### 1. AI won't replace you, but someone using AI well might

This line gets repeated a lot, but I think it's true.

Think of a marketer who sets up an agent to research competitors overnight, compared to one who does it by hand. Or a recruiter who uses AI to screen and summarize hundreds of profiles, compared to one who reads each one manually.

The tool doesn't replace the person. It multiplies what one person can do.

### 2. It's becoming the new basic literacy

There was a time when Excel was "something accountants use". Now it's a basic skill in almost every office job.

I feel AI is heading the same way, just much faster. Knowing how to give an AI the right context, guide it and check what it produces will soon be expected, not a bonus.

### 3. You'll know the hype from the real thing

There is a lot of noise around AI right now. Some of it is genuinely useful and some of it is just marketing.

When you understand how LLMs work, you also understand their limits:

- They can sound confident and still be wrong (hallucinations).
- They only know what they were trained on or what you give them.
- They need clear context to give good results.
- Their output needs to be reviewed, especially for important decisions.

That understanding makes you the person in the room who makes smart AI decisions instead of expensive ones.

### 4. Small teams can now do big-team work

This is the part I've seen most clearly in my own work as a developer.

In one of my recent projects, we were trying to decide whether to build a custom table component to handle large datasets. Building a demo by hand would have taken days. With Claude Code, we had something working quickly enough to show our manager and founder, and that demo helped us decide to move forward. I wrote about it in detail in my article on migrating from Vue to Next.js.

Agents now help me with boilerplate, refactoring, writing tests, documentation and research. That frees up my time for architecture and the actual problem.

But one thing didn't change: **the decisions, the discussions and the validation still needed people.** AI made us faster at experimenting. It didn't decide for us.

### 5. The barrier to entry has never been lower

You don't need a PhD in machine learning to start. You don't even need to know how to code.

If you can describe a problem clearly, you can start using AI today. Curiosity and an hour a week are honestly enough to begin.

## What Agentic AI looks like in real life

To make it less abstract, here are a few examples of what agents can already do:

- **Developers**: read a codebase, fix a bug, run the tests and open a pull request.
- **Marketing**: research competitors, draft campaign ideas and summarize the results in a report.
- **Sales**: enrich leads, draft personalized follow-ups and update the CRM.
- **Support**: answer routine questions and pass only the complex cases to a human.
- **Operations**: collect data from different tools and put together a weekly summary.

In most of these, the agent does the repetitive work and a person reviews the result and takes the final call.

## How to start learning this week

If you are new to all of this, here is a simple path:

**1. Use an AI assistant every day for real work.**

Not just for fun. Use it to draft an email, summarize a long document or explain a concept you're stuck on.

**2. Learn the basics of prompting.**

Give context, explain the goal, share an example of what good output looks like and say what to avoid. The quality of the answer depends a lot on the quality of the question.

**3. Try automating one boring task.**

Pick something repetitive you do every week and try handing it to an AI tool or a no-code automation platform.

**4. Learn the limits and the risks.**

Don't paste sensitive or private data without checking your company's policy. Always review important output. Treat AI like a very fast junior teammate: helpful, but it needs supervision.

**5. If you're a developer, go one step further.**

Try an agentic coding tool like Claude Code, play with an LLM API and build a small agent that uses one or two tools. You'll understand how much is possible, and where things still break.

## Final thoughts

I don't think the next few years will belong to the people who fear AI, or to the people who blindly trust it.

They'll belong to the people who **understand it**: how it works, where it helps, where it fails and how to use it responsibly.

LLMs changed how we get answers. Agentic AI is changing how work gets done.

**You don't have to become an AI expert. But you should definitely stop being an AI stranger.**

Start small, start today, and keep experimenting.`,
  },
  {
    id: 'vue-to-nextjs-migration-table-performance',
    title: 'From Vue to Next.js: Rebuilding Tables for 2,000 Rows and 35+ Columns',
    excerpt: 'How I helped improve frontend performance by moving from Vue.js and PrimeVue DataTable to a custom Next.js table implementation, handling up to 2,000 records and 35+ columns.',
    date: 'December 14, 2026',
    isoDate: '2026-12-14',
    readTime: '6 min read',
    tags: ['Vue.js', 'Next.js', 'React', 'PrimeVue', 'DataTable', 'Frontend Performance', 'Migration', 'Virtualization', 'Claude Code'],
    content: `## How a Table Performance Problem Turned Into Our Migration From Vue.js to Next.js

Sometimes you don't plan to migrate an entire application to a new technology. You just try to fix one problem, and that problem eventually makes you question your existing approach.

That's pretty much what happened with us.

At the company where I work, tables are a very important part of the product. A lot of our daily operations depend on them. Users work with large datasets, multiple columns and different actions, so the table experience needs to be smooth.

We were using Vue.js with PrimeVue DataTable, and for a while, it worked fine.

But as the application grew, things started getting difficult.

## The problem started with tables

Our tables were getting bigger. More records, more columns and more things happening inside each row.

We started noticing that rendering large datasets wasn't as smooth as we wanted it to be.

Initially, we thought we could solve this by optimizing what we already had.

We tried PrimeVue's virtual scrolling. We also started optimizing components, reducing unnecessary rendering and improving the existing code.

It helped, but not enough.

Even after all these changes, we were practically struggling beyond 500–600 records. And the experience on lower-end devices was even worse. Sometimes the rendering wasn't proper, scrolling wasn't smooth and the whole experience felt stuck.

For an application where users work with tables almost every day, this wasn't something we could just ignore.

## We tried optimizing, but there was still a limit

At this point, we had already spent time improving the existing implementation.

We could keep optimizing it, but we started asking ourselves a question:

**Are we trying too hard to make an existing solution work when we should probably rethink the solution itself?**

That's when the idea of building our own table came up.

Instead of depending on PrimeVue DataTable, what if we built a custom table that worked according to our actual requirements?

But there was another side to this.

Building a table isn't just about rendering rows and columns.

There are so many things involved:

- Handling large datasets.
- Smooth horizontal and vertical scrolling.
- Managing 30+ columns.
- Keeping rendering efficient.
- Handling different table features.
- Making everything reusable across modules.

Doing all of this manually would take a lot of development time.

So naturally, we had another discussion:

**Is building a custom table really worth all this effort?**

We weren't sure initially.

## Then Claude Code came into the picture

Around that time, we started exploring Claude Code.

We thought about how we could use it to experiment with our idea instead of spending days building everything before knowing whether the approach would actually work.

We started discussing different possibilities within the team and tried building a demo.

The idea was simple: let's first see whether we can get a better result with a custom implementation.

Once we had something working, we showed the demo to our manager and founder.

They appreciated the approach, and that gave us the confidence to take it further.

For me, this was an interesting moment because an idea that initially came from a table performance issue was now becoming something we could actually implement across the product.

And we started building it.

## From one table to multiple modules

After the demo, we started developing the table implementation further.

We didn't want to build something that worked only for one particular screen. The idea was to make it flexible enough to be used across different modules.

As we kept working on it, we started improving the implementation and using it in more places.

And slowly, things started changing.

We were no longer just trying to fix the limitations of the old table component. We were building something that was designed around the requirements of our application.

At the same time, this also became one of the reasons we started moving our existing modules from Vue.js to Next.js.

It wasn't an overnight migration.

We started with modules, improved them, and gradually moved more parts of the application to the new stack.

## What changed after moving to Next.js?

The difference was quite noticeable in our table-heavy screens.

Earlier, we were struggling around 500–600 records with the experience we wanted.

With our new implementation, we were able to handle up to 2,000 records with more than 35 columns.

And the part I personally find more important is that it also works on lower-end devices.

We wanted more data on the screen without making the experience frustrating for users. That's what we were trying to solve from the beginning.

Here's a simple comparison:

| | Earlier | New implementation |
|---|---|---|
| Framework | Vue.js | Next.js |
| Table | PrimeVue DataTable | Custom table |
| Records | Around 500–600 | Up to 2,000 |
| Columns | Large tables caused performance issues | 35+ columns |
| Lower-end devices | Rendering issues and lag | Much smoother experience |

These numbers are based on our practical experience with the application, not a claim that every Next.js table will automatically perform better than Vue.js.

The implementation and optimization matter just as much as the framework.

## What I learned from this

There are a few things I took away from this experience.

**1. Don't keep optimizing without questioning the approach.**

Sometimes we get so focused on fixing the existing implementation that we forget to question whether it's the right solution in the first place.

**2. Building something custom isn't always the answer.**

We considered building everything ourselves, but we also had to think about the time and effort involved. The right decision came after experimenting and discussing it with the team.

**3. AI tools can change how quickly we experiment.**

Claude Code helped us move from discussing an idea to actually having a demo that we could show and evaluate. But the decisions, discussions and validation still needed the team.

**4. Migration is not just about changing frameworks.**

Moving from Vue.js to Next.js wasn't simply converting components from one syntax to another. We also had to rethink how some parts of the application should work.

## Final thoughts

Honestly, I didn't expect a table performance issue to become such a big part of our frontend migration.

We started with PrimeVue, tried virtual scrolling, optimized components, reached a point where we weren't getting the results we wanted, discussed building something custom, experimented with Claude Code and eventually started moving modules from Vue.js to Next.js.

And we're still improving things as we go.

For me, the interesting part wasn't just going from 500–600 records to 2,000 records.

It was seeing how a problem that we initially thought could be solved with a few optimizations eventually made us rethink the way we were building our application.

**Sometimes the best improvement doesn't come from writing more code. It comes from asking whether you're solving the problem in the right way.**

That's one thing this experience taught me.`,
  },
  {
    id: 'building-nutrisuite-diet-management-platform',
    title: 'Building NutriSuite — A Full-Stack Diet Management Platform',
    excerpt: 'How I built NutriSuite, a comprehensive diet management platform with client and admin dashboards, diet plan management, weekly progress tracking, and real-time analytics using Next.js, Express, and MongoDB.',
    date: 'July 7, 2026',
    readTime: '10 min read',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'MongoDB', 'Express'],
    content: `## The Problem

Traditional diet management is fragmented. Clients receive paper-based meal plans, communicate with their nutritionist via WhatsApp or email, and track progress in random notebooks. Nutritionists juggle spreadsheets, PDFs, and messaging apps just to manage a handful of clients.

NutriSuite was built to unify everything — one platform where clients view their assigned diet plans, submit weekly updates, and track their health journey, while nutritionists manage their entire caseload from a powerful admin dashboard.

## Tech Stack

I chose Next.js with the App Router for the frontend, paired with an Express.js backend and MongoDB for data persistence. The combination gives type safety across the stack while keeping deployment simple.

- **Frontend**: Next.js 15 (App Router), TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Node.js with Express, JWT authentication, Mongoose ODM
- **Database**: MongoDB with collections for Users, DietPlans, Notes, WeeklyUpdates
- **File Storage**: Multer for PDF/image upload with type and size validation
- **Security**: bcrypt for passwords, Helmet + CORS + rate-limiting middleware

## Architecture Decisions

The most critical decision was how to handle file uploads for diet plans. I chose Multer with local storage (configurable for cloud) and a 10 MB size limit for PDFs and 5 MB for progress photos.

For the weekly update flow, I built a structured submission model that captures weight, mood (5-level scale), optional photos, and free-form notes. This data feeds into Recharts-based progress visualizations that both clients and nutritionists can access.

The authentication system uses JWT tokens with role-based access. Clients see only their own data, while admins have full access to manage clients and assign diet plans.

## Features in Depth

### Client Dashboard

When clients log in, they see their assigned diet plan as a downloadable PDF, can submit weekly updates with weight and mood tracking, view their progress over time with interactive charts, and read messages from their nutritionist.

### Admin Dashboard

Nutritionists can create and manage client accounts, upload diet plan PDFs and assign them to specific clients, review weekly submissions with feedback, send notes and guidance, and get an overview of client engagement.

### Security

All passwords are hashed with bcrypt. API routes are protected with JWT verification middleware. File uploads are validated for type and size. The backend includes Helmet for HTTP security headers, CORS configuration, and rate limiting to prevent abuse.

## Challenges & Solutions

One challenge was handling the relationship between diet plans and clients. A single diet plan could theoretically be assigned to multiple clients, but in practice each client needed a unique plan. I solved this by storing the plan PDF reference on the client document itself, with a separate DietPlans collection for the uploaded file metadata.

Another challenge was the weekly update photo handling. Uploaded images could bloat the database quickly, so I implemented local file storage with database references rather than base64 encoding or GridFS.

\`The platform replaced a fragmented workflow of spreadsheets, PDFs, and messaging apps with a single, unified interface — reducing admin overhead by an estimated 60%.\`

## Impact

NutriSuite demonstrates how a focused full-stack application can solve a real-world problem in the healthcare-nutrition space. The platform architecture supports scaling to hundreds of clients and nutritionists, and the separate frontend/backend structure makes it easy to maintain and deploy independently.`,
  },
  {
    id: 'building-healthy-e-living-nutrition-platform',
    title: 'Building a Personalized Nutrition Platform with Next.js',
    excerpt: 'How I built Healthy E-Living — a clinical dietitian platform with personalized meal planning, consultation booking, and progress tracking using Next.js and Tailwind CSS.',
    date: 'June 20, 2026',
    readTime: '7 min read',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Healthcare'],
    content: `## The Vision

Healthy E-Living was born from a simple observation: people want personalized nutrition guidance, but traditional dietitian consultations are expensive and hard to scale. The goal was to build a platform that bridges the gap between clinical expertise and digital convenience.

## Tech Stack

I chose Next.js for its hybrid rendering capabilities — static pages for marketing content and server-side rendering for authenticated dashboard views. TypeScript ensured type safety across the data layer, while Tailwind CSS enabled rapid UI development with a consistent design system.

- **Frontend**: Next.js with App Router, TypeScript, Tailwind CSS
- **State Management**: React Query for server state, Context API for auth
- **Styling**: Tailwind CSS with custom design tokens
- **Forms**: react-hook-form with Zod validation
- **Booking**: Custom calendar component with real-time availability

## Key Architecture Decisions

The most critical decision was how to handle the consultation booking flow. I built a custom calendar component that syncs with the dietitian's availability in real-time, preventing double bookings and showing only open slots.

The meal planning module uses a template system where dietitians create base plans and then customize portion sizes, macros, and restrictions per client. This saved 70% of data entry time compared to creating plans from scratch.

## Challenges & Solutions

One major challenge was handling PDF recipe exports with dynamic nutritional data. I used jsPDF with custom fonts and inline SVG rendering to generate professional-looking meal plans that clients could download and share.

Another challenge was building a progress tracking dashboard that visualized weight, measurements, and lab results over time. I implemented interactive charts using Recharts with zoom and pan capabilities for detailed trend analysis.

\`The template-based meal plan system reduced dietitian data entry from 45 minutes per client to under 10 minutes, while maintaining full clinical accuracy.\`

## Impact

The platform serves 200+ active clients with 15 dietitians managing their caseloads entirely through the dashboard. Client satisfaction scores improved by 40% thanks to the convenience of digital meal tracking and direct messaging with their dietitian.`,
  },
  {
    id: 'orange-clinic-management-platform',
    title: 'Modernizing Healthcare with Orange Clinic Management',
    excerpt: 'Lessons from building a comprehensive clinic management platform with appointment scheduling, patient records, and multi-clinic support using React and TypeScript.',
    date: 'June 10, 2026',
    readTime: '9 min read',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Healthcare'],
    content: `## The Problem

Small to medium-sized clinics in India still manage patient records on paper or outdated desktop software. Orange Clinic aimed to bring modern SaaS convenience to healthcare providers — secure, cloud-based, and accessible from any device.

## Architecture

I built Orange Clinic as a single-page application using React with TypeScript, paired with a Node.js backend and PostgreSQL database. The decision to go SPA was driven by the need for a desktop-app-like experience in the browser.

- **Frontend**: React 18 with TypeScript, Vite for build tooling
- **UI Components**: Custom component library built on Radix UI primitives
- **Data Layer**: React Query with optimistic updates for a snappy UX
- **Backend**: Node.js with Express, REST API with OpenAPI 3.0 docs
- **Database**: PostgreSQL with Prisma ORM for type-safe queries

## Core Features

The appointment scheduling system was the most complex feature. It supports recurring appointments, multi-provider calendars, SMS reminders via Twilio, and a drag-and-drop reschedule interface that updates in real-time across all clinic staff.

Patient records include document upload with automatic OCR for prescription digitization, medical history timelines with event tagging, and a secure sharing system for specialist referrals.

## Security Considerations

Healthcare data demands rigorous security. I implemented row-level security in PostgreSQL, encrypted PHI at rest using AES-256, and built an audit log that tracks every access to patient records. The system is designed to be HIPAA-compliant with data residency in Mumbai and Hyderabad regions.

\`The drag-and-drop scheduling interface reduced appointment rescheduling time from 3 minutes to under 30 seconds, with 99.8% uptime since launch.\`

## Real-World Impact

Orange Clinic currently manages 8 clinics with 50+ healthcare providers serving 10,000+ patients. The platform reduced no-show rates by 35% through automated SMS reminders and cut administrative overhead by 60% by digitizing patient intake forms.`,
  },
  {
    id: 'open-wa-automation-platform',
    title: 'Building an Enterprise WhatsApp Automation Platform',
    excerpt: 'A deep dive into architecting a full-featured WhatsApp automation landing page with AI auto-replies, workflow builder, CRM integrations, and real-time analytics.',
    date: 'June 5, 2026',
    readTime: '11 min read',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'WhatsApp API'],
    content: `## The Why

WhatsApp is where Indian customers actually are. But businesses were stitching together five different tools — broadcast software, chatbot builder, helpdesk, CRM sync, and analytics — to manage their WhatsApp communication. Open WA Automations was built to replace all of them with one platform.

## Tech Stack

The landing page itself is built with Next.js and TypeScript, optimized for conversion with server-side rendering, dynamic OG images, and structured data for SEO. Tailwind CSS with custom animations handles the polished UI.

- **Framework**: Next.js 14 with App Router, TypeScript
- **Styling**: Tailwind CSS with custom animation system
- **Performance**: ISR for marketing pages, edge caching via Vercel
- **SEO**: Dynamic OG images, JSON-LD structured data, sitemap generation
- **Analytics**: Custom event tracking with Plausible

## Key Sections

The page features a live AI chat bot demo that simulates real-time WhatsApp auto-replies with 0.4s response time — this alone increased conversion by 25%. The interactive ROI calculator with dynamic sliders lets prospects see their potential savings instantly.

The workflow builder visualization shows a 7-step automation chain (Trigger → Condition → Send → Delay → AI Reply → CRM Update → Analytics) that helps non-technical users understand the platform's capabilities without watching a video.

## Design Decisions

Every section was designed to answer a specific objection. The "Why Switch" comparison table addresses the cost argument. The industry-specific use case tabs show relevance across verticals. The pricing calculator removes ambiguity about cost.

\`The live AI demo on the landing page increased demo bookings by 40% — prospects could experience the core value proposition without talking to a salesperson.\`

## Performance

The page achieves a 96 Lighthouse performance score with 0.3s Largest Contentful Paint and 0.8s First Input Delay. All images use WebP format with responsive srcsets, and critical CSS is inlined for instant first render. The page serves 15,000+ monthly visitors with zero downtime.`,
  },
  {
    id: 'building-real-time-admin-dashboard',
    title: 'Building a Real-Time Admin Dashboard with React & Recharts',
    excerpt: 'A deep dive into architecting a comprehensive analytics dashboard with real-time data visualization, user management, and role-based access control.',
    date: 'May 15, 2026',
    readTime: '8 min read',
    tags: ['React', 'TypeScript', 'Recharts', 'Tailwind'],
    content: `## The Challenge

Modern SaaS platforms need dashboards that don't just display data but tell a story. The client needed a real-time admin panel capable of handling thousands of concurrent users while maintaining sub-100ms response times for data queries.

## Architecture Decisions

I chose React with TypeScript for type safety, paired with Recharts for its declarative API and excellent animation support. The backend uses WebSocket connections for real-time data streaming, with a Redis cache layer to minimize database load.

- **State Management**: React Query for server state, Zustand for client state
- **Data Visualization**: Recharts with custom responsive containers
- **Real-time Updates**: WebSocket connection with automatic reconnection and backoff
- **Performance**: Virtual scrolling for large datasets, memoized selectors

## Key Features

The dashboard includes a real-time analytics overview with live-updating charts that show user activity, revenue trends, and system health metrics. The user management module supports bulk operations, role-based access control with granular permissions, and an activity audit log.

## Lessons Learned

One unexpected challenge was handling chart reflows during window resizing. I solved this by debouncing resize handlers and using ResizeObserver with a 100ms throttle. The WebSocket reconnection logic also needed careful handling to avoid duplicate data on reconnect — a lesson in idempotent event processing.

\`The most impactful optimization was moving from polling to WebSockets, which reduced API calls by 95% and cut perceived latency from 2 seconds to under 100ms.\`

The project is open source and available on GitHub. Feel free to adapt the patterns for your own dashboards.`,
  },
  {
    id: 'whatsapp-business-bot-nodejs',
    title: 'Automating Customer Support with a WhatsApp Business Bot',
    excerpt: 'How I built an intelligent WhatsApp bot using Node.js that handles orders, integrates with external APIs, and scales to thousands of conversations.',
    date: 'April 28, 2026',
    readTime: '10 min read',
    tags: ['Node.js', 'Express', 'WhatsApp API', 'MongoDB'],
    content: `## Why WhatsApp?

With over 2 billion active users, WhatsApp is where customers already are. Building a bot on this platform meant meeting users in their preferred channel rather than forcing them into a web portal or mobile app.

## Tech Stack

The bot runs on Node.js with Express handling webhook routing. The WhatsApp Business API manages message send/receive, while MongoDB stores conversation history and order data. A Redis queue processes outgoing messages to respect WhatsApp's rate limits.

- **Webhook Architecture**: Single endpoint with intent-based routing
- **Message Queue**: Bull with Redis for reliable delivery
- **NLP**: Custom intent classifier using compromise.js for lightweight processing
- **Order Pipeline**: Multi-step conversation flow with state persistence

## Handling Scale

The system processes around 10,000 conversations daily. Scaling required careful database indexing on phone numbers and timestamps, connection pooling for MongoDB, and implementing circuit breakers for the WhatsApp API integration.

## Real-World Impact

The bot handles 80% of routine inquiries without human intervention, reducing response time from 4 hours to under 30 seconds. Human agents only receive escalated tickets for complex issues, letting them focus on high-value interactions.`,
  },
  {
    id: 'scaffolding-express-apps-cli-generator',
    title: 'Scaffolding Express Apps: Building a CLI Generator',
    excerpt: 'Lessons from creating a visual CLI tool that generates Express.js applications with pre-configured middleware, database connections, and API routes.',
    date: 'April 10, 2026',
    readTime: '6 min read',
    tags: ['Node.js', 'CLI', 'Express', 'Inquirer.js'],
    content: `## The Problem

Every new Express project starts the same way: install packages, set up folder structure, configure middleware, connect a database, write CRUD routes. This repetition costs time and introduces inconsistencies across projects.

## The Solution

I built a CLI tool that asks developers questions about their project needs and generates a complete, production-ready Express application. It's like create-react-app but for Express backends.

- **Interactive Prompts**: Inquirer.js handles the question flow with dynamic follow-ups
- **Template Engine**: EJS templates with conditional blocks for optional features
- **Dependency Resolution**: Automatically determines compatible package versions
- **Git Integration**: Initializes a Git repo with a meaningful .gitignore

## What It Generates

The tool scaffolds projects with JWT authentication, rate limiting, request validation using Joi, error handling middleware, MongoDB or PostgreSQL setup via environment variables, and a test suite with Jest and Supertest. Users can choose between CommonJS and ES modules.

## Developer Experience

The CLI includes a spinner for long operations, color-coded output with chalk, and the option to install dependencies automatically. An interactive preview mode lets developers see what will be generated before committing to disk.`,
  },
];

export default function Blog() {
  const navigate = useNavigate();
  const sectionRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(labelRef.current,
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 0.6, scrollTrigger: { trigger: section, start: 'top 80%', toggleActions: 'play none none none' } }
      );

      if (headingRef.current) {
        const words = headingRef.current.querySelectorAll('.word');
        gsap.fromTo(words,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: section, start: 'top 75%', toggleActions: 'play none none none' } }
        );
      }

      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll('.article-card');
        gsap.fromTo(cards,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.15, ease: 'power3.out', scrollTrigger: { trigger: cardsRef.current, start: 'top 75%', toggleActions: 'play none none none' } }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const headingWords = 'Recent Articles'.split(' ');

  return (
    <section
      ref={sectionRef}
      id="articles"
      className="relative w-full"
      style={{ padding: '140px 24px' }}
    >
      <div className="max-w-[1200px] mx-auto">
        <span
          ref={labelRef}
          className="font-label block mb-6"
          style={{ opacity: 0, color: 'hsl(var(--primary))' }}
        >
          Writing
        </span>

        <h2
          ref={headingRef}
          className="font-heading mb-16"
          style={{ fontSize: 'clamp(32px, 5vw, 56px)', letterSpacing: '-2px', color: 'hsl(var(--foreground))' }}
        >
          {headingWords.map((word, i) => (
            <span key={i} className="word inline-block mr-[0.3em]">{word}</span>
          ))}
        </h2>

        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {ARTICLES.map((article, i) => (
            <div
              key={i}
              onClick={() => navigate(`/articles/${article.id}`)}
              className="article-card card-glass overflow-hidden will-change-transform cursor-pointer"
              style={{ opacity: 0 }}
            >
              <div className="p-8 lg:p-10">
                <h4
                  className="font-heading mb-3"
                  style={{ fontSize: '20px', fontWeight: 600, letterSpacing: '-0.5px', color: 'hsl(var(--foreground))' }}
                >
                  {article.title}
                </h4>
                <p className="text-sm mb-5" style={{ color: 'hsl(var(--muted-foreground))', lineHeight: 1.6 }}>
                  {article.excerpt}
                </p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {article.tags.map((tag, j) => (
                    <span
                      key={j}
                      className="font-mono text-xs px-3 py-1.5 rounded-md"
                      style={{
                        background: 'hsl(var(--muted))',
                        color: 'hsl(var(--primary))',
                        fontSize: '12px',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs" style={{ color: 'hsl(var(--muted-foreground) / 0.6)' }}>
                    {article.date}
                  </span>
                  <span className="font-cta text-xs inline-flex items-center gap-1.5" style={{ color: 'hsl(var(--primary))' }}>
                    Read Article <ExternalLink size={12} />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
