# Knowly MVP

Knowly is an outcome-oriented platform where users progress through roadmap stages, tasks and projects to improve admission/internship probability.

## Stack
- Next.js App Router + TypeScript
- PostgreSQL + Prisma
- Auth.js (credentials)
- Tailwind CSS
- Recharts for analytics
- Vitest for service tests

## Setup
1. Copy `.env.example` to `.env` and provide real values.
2. Install dependencies:
   - `npm install`
3. Run DB migration and seed:
   - `npm run db:migrate`
   - `npm run db:seed`
4. Start app:
   - `npm run dev`

## Scripts
- `npm run dev`
- `npm run build`
- `npm run lint`
- `npm run typecheck`
- `npm run test`
- `npm run db:migrate`
- `npm run db:seed`

## MVP Modules
- Auth and protected routes
- Onboarding with segment-specific initialization
- Dashboard (skills, outcome, today tasks, progress)
- Roadmap and tasks completion engine
- Projects submission flow
- Analytics with deterministic data
- Profile and settings
- Reserved AI endpoints with deterministic fallback

## Docs
- `docs/api-contract.md`
- `docs/mvp-e2e-checklist.md`
