# Somber AI Test

Premium AI learning platform scaffolded with Next.js App Router, Tailwind CSS, Lucide React, Prisma, and Stripe webhook plumbing.

## Quick start

1. Copy `.env.example` to `.env`.
2. Run `npm run setup`.
3. Run `npm run dev`.

## API routes

- `GET /v1/api/courses` returns course metadata and syllabus JSON.
- `POST /v1/api/enroll` stores or updates learner enrollments.
- `POST /v1/api/stripe/webhook` grants course access after successful Stripe events.
- `GET /api/courses`, `POST /api/enroll`, and `POST /api/stripe/webhook` are the primary public endpoints.

## Backend layout

The public Next.js route handlers in `app/api/**` delegate to versioned Node-style controllers in `v1/api/**`.
"# Somber-Ai-Test" 
