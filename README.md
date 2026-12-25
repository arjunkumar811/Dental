# Lumora Dental

A responsive dental clinic portfolio demo built with Next.js App Router, TypeScript, Tailwind CSS, and Lucide. Booking runs entirely in the browser. The patient assistant answers preset clinic questions without an API key. Fictional profiles and illustrative reviews are identified on the page.

## Run locally

Use Node.js 22 and npm from the project root.

```sh
npm ci
npm run dev
```

Open [the local website](http://localhost:3000). To preview the production build, run `npm run build` followed by `npm start`.

## Customize a clinic

| File | What to change |
| --- | --- |
| `lib/clinic.ts` | Brand name, theme colors, hero, navigation, services, dentist biographies, FAQs, reviews, phone, email, opening hours, appointment times, integrations, and search settings. |
| `public/images/` | Locally stored WebP photography. Service and dentist image filenames match their configuration IDs. Supply descriptive alternatives alongside the images. |
| `components/brand.tsx` and `app/icon.svg` | Wordmark symbol and browser icon. |
| `app/globals.css` | Layout, typography, breakpoints, motion, and component styling. Manrope and Inter ship locally through Fontsource. |
| `lib/booking.ts` | Appointment request adapter. |
| `components/booking.tsx` | Form, validation, loading state, and confirmation copy. |
| `components/assistant.tsx` | Guided FAQ topics and links into the booking and contact flows. |

1. Update branding and verified clinic details in `lib/clinic.ts`. Replace the fictional team, example contact details, and illustrative reviews with approved client material.
2. Set the Google Reviews, directions, social, and optional Google Maps embed URLs under `integrations`. Empty map and social settings activate labeled demo views. The Google Reviews link appears when configured.
3. Edit the displayed hours, `openDays` (Sunday = 0), and `times` together. The simulation accepts preferred dates in the visitor's local calendar and offers times in clinic local time.
4. To accept real requests, replace `requestAppointment` with a call to your secure server. Validate fields, clinic timezone, opening hours, and availability on the server. Keep provider credentials server-side. Update the demo form, FAQ, confirmation, privacy, and assistant copy to describe the actual workflow.
5. For an approved production clinic, supply its canonical HTTPS URL and complete postal address under `seo`, then enable `verified`. The default demo emits `noindex, nofollow`. A verified configuration with complete address fields enables indexing and Dentist/LocalBusiness structured data.

## Deploy to Vercel

Import the repository into a Vercel project, select the directory containing `package.json`, and use the Next.js preset and its default build settings. The demo needs no environment variables. Alternatively, run `npx vercel` from the project root to create a preview deployment. [Vercel's Next.js guide](https://vercel.com/docs/frameworks/full-stack/nextjs)

## Verify

```sh
npm run typecheck
npm run build
npx playwright install chromium
npm test
```

The browser suite starts the production server on port 3127 and exercises desktop (1440 px), tablet (768 px), and mobile (375 px) layouts. It covers navigation, local images, treatment and profile dialogs, keyboard dismissal and focus restoration, FAQs, sample reviews, the assistant, contact placeholders, and appointment validation and confirmation. To use an installed Chromium browser, set `QA_BROWSER_PATH` to its executable.

## Photography

All eleven photos are original AI-generated assets, created with the built-in image generator and optimized locally as WebP. The prompt set paired a sunlit patient–dentist conversation and an oak-and-ivory clinic interior with three individual fictional dentist portraits. Six treatment photographs cover dental instruments on mint linen, a cosmetic smile close-up, an implant model, a second natural smile, a clear aligner in its case, and dental instruments with gauze. The demo uses no third-party patient photos or testimonials.

The project brief is in `spec/init.md`. The [reference dental concept](https://dribbble.com/shots/27722492-Modern-Dental-Clinic-Landing-Page) informed the treatment discovery and booking journey.

