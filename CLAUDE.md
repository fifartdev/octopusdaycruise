# CLAUDE.md — Octopus One Day Cruise Website

## Project
Next.js 15 App Router single-page website for **Octopus One Day Cruise**, operating the
traditional wooden Kaiki **ALMYRA** from Kallithea Marina, Athens, Greece.

## Commands
- `npm run dev` — dev server at localhost:3000
- `npm run build` — production build (must pass before deploy)
- `npm run lint` — ESLint check

## Architecture
- **Single page**: `src/app/page.tsx` composes all section components in order
- **Sections**: `src/components/sections/` — Hero, About, Itinerary, Inclusions, Pricing, BookingForm
- **Layout**: `src/components/layout/` — Navbar (client), Footer (server)
- **Booking API**: `src/app/api/booking/route.ts` — POST handler, server-only, uses Resend SDK
- **Tailwind v4 tokens**: `src/app/globals.css` inside `@theme inline { ... }`
- **shadcn/ui components**: `src/components/ui/`

## Business Details
- Boat name: **ALMYRA** (traditional wooden Greek Kaiki)
- Company: **Octopus One Day Cruise**
- Company email: hello@octopusdaycruise.com
- Meeting point: Last pier, Kallithea Marina, Athens (WMPP+Q8)
- Two sailings daily: **Morning Bliss** (09:00) / **Golden Hour Sunset** (16:30)
- Price: from €120 per person
- Max guests: **8 per sailing**
- Inclusions: Captain + Host/Hostess, Greek meze, wine/beer/Ouzo (2 glasses), water/soft drinks, beach towels, Wi-Fi, life jackets, passenger insurance, hotel transfer
- Cancellation policy: Free cancellation up to 24 hours before departure

## Environment Variables
- `RESEND_API_KEY` — required. Get from https://resend.com/api-keys
- Copy `.env.example` to `.env.local` and fill in the key before running locally

## Conventions
- `"use client"` directive only on components that use GSAP, React hooks, or form state
- All GSAP animations: use `gsap.context()` scoped to a `ref` + `useLayoutEffect` for SSR safety and cleanup
- shadcn imports from `@/components/ui/`
- Color utility classes: `bg-aegean`, `text-midnight`, `bg-turquoise-light`, `border-sea-foam`, etc.
- Fonts: `font-display` (Cormorant Garamond) for headings, `font-body` (Inter) for body text
- Booking form validates with Zod on both client (react-hook-form) and server (API route)
- The API route sends two emails: operator notification + guest confirmation

## Image Placeholders
Replace the gradient placeholders in Hero.tsx and About.tsx with real photos of ALMYRA:
- `public/images/almyra-hero.jpg` — full-viewport hero (landscape, boat on water)
- `public/images/almyra-about.jpg` — crew/boat close-up for About section

## Deployment
- Deploy to **Vercel**: `vercel --prod`
- Set `RESEND_API_KEY` env var in Vercel dashboard (Settings > Environment Variables)
- Verify `hello@octopusdaycruise.com` as a sending domain in Resend before going live
