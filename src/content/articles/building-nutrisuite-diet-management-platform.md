## The Problem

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

`The platform replaced a fragmented workflow of spreadsheets, PDFs, and messaging apps with a single, unified interface — reducing admin overhead by an estimated 60%.`

## Impact

NutriSuite demonstrates how a focused full-stack application can solve a real-world problem in the healthcare-nutrition space. The platform architecture supports scaling to hundreds of clients and nutritionists, and the separate frontend/backend structure makes it easy to maintain and deploy independently.
