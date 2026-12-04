# Ankit Pal — Portfolio

A serverless Next.js portfolio website designed around a cohesive **Pastoral Computing** aesthetic, built for zero-config deployment on Vercel.

## Tech Stack
- **Framework**: Next.js 15 (App Router) + React 19 + TypeScript
- **Styling**: Tailwind CSS v4 + Framer Motion + Lucide Icons
- **Typography**: `Instrument Serif`, `Plus Jakarta Sans`, `JetBrains Mono` via `next/font/google`
- **Serverless API**: `/api/contact` route (works out of the box with graceful mailto fallback, or automatically sends emails when `RESEND_API_KEY` is added in Vercel)

## Local Development
```bash
pnpm install
pnpm dev
```

## Deploying to Vercel
1. Push this repository to GitHub (or run `npx vercel` directly from the project root).
2. Import the repository in [Vercel](https://vercel.com/new) — framework settings are detected automatically.
3. *(Optional)* Add `RESEND_API_KEY` (and optionally `CONTACT_FROM_EMAIL`) under Vercel Environment Variables to deliver contact-form submissions straight to `ankit1710pal@gmail.com`.
