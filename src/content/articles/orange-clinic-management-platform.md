## The Problem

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

`The drag-and-drop scheduling interface reduced appointment rescheduling time from 3 minutes to under 30 seconds, with 99.8% uptime since launch.`

## Real-World Impact

Orange Clinic currently manages 8 clinics with 50+ healthcare providers serving 10,000+ patients. The platform reduced no-show rates by 35% through automated SMS reminders and cut administrative overhead by 60% by digitizing patient intake forms.
