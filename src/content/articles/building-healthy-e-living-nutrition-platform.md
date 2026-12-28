## The Vision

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

`The template-based meal plan system reduced dietitian data entry from 45 minutes per client to under 10 minutes, while maintaining full clinical accuracy.`

## Impact

The platform serves 200+ active clients with 15 dietitians managing their caseloads entirely through the dashboard. Client satisfaction scores improved by 40% thanks to the convenience of digital meal tracking and direct messaging with their dietitian.
