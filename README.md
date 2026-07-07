# Dhakad Solar — Website

A 5-page marketing site for Dhakad Solar, an Indore-based rooftop &
commercial solar EPC company: Home, About, Services, Projects and
Enquiry/Contact. Built with Next.js (App Router), Tailwind CSS and
framer-motion, with a recurring sun-arc-and-rays visual motif used across
the logo, hero, page headers and section accents, plus an animated intro
splash on first visit.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Before going live — 3 things to configure

All business details live in one file: [`src/lib/config.ts`](src/lib/config.ts).

1. **WhatsApp number** — set `whatsappNumber` to the real business WhatsApp
   number (country code, digits only, e.g. `919876543210`). This powers the
   floating WhatsApp button on every page, the header "WhatsApp Us" button,
   and the "Send via WhatsApp Instead" option on the enquiry form.

2. **Enquiry form email delivery** — the enquiry form posts directly to
   [Web3Forms](https://web3forms.com) (a free service, no backend needed) so
   submissions land in the business inbox with the visitor's name, phone,
   email, city, property type and message.
   - Go to [web3forms.com](https://web3forms.com), enter the business email,
     and copy the access key it gives you.
   - Paste it into `web3formsAccessKey` in `src/lib/config.ts`.
   - Until this is set, the form will show a message pointing people to the
     WhatsApp button instead of silently failing.

3. **Phone, email, address, business hours, social links** — also in
   `src/lib/config.ts`, all currently placeholders.

## Content that still needs real data

- `src/lib/content.ts` — stats, project case studies and testimonials are
  placeholder content written to match a realistic Indian rooftop/commercial
  solar EPC business. Replace with real numbers and projects before launch.
- Project cards use a styled sun-arc graphic instead of photos. Swap in real
  project photos (e.g. with `next/image`) once available.
- The About page's "Our Story" and milestones are generic placeholder
  copy — replace with the company's actual founding story and history.

## Tech stack

- **Next.js 16** (App Router, TypeScript)
- **Tailwind CSS v4** — theme tokens (colors, fonts) defined in
  `src/app/globals.css`
- **framer-motion** — intro splash, scroll-reveal animations, animated stat
  counters (`src/components/motion/`)
- No backend/database — the enquiry form calls the Web3Forms API directly
  from the browser.

## Project structure

```
src/
  app/                  # routes: /, /about, /services, /projects, /enquiry
  components/
    layout/             # Header, Footer, WhatsApp floating button
    motifs/             # SunMark (logo), SunArc (hero/divider graphic), WhatsAppIcon
    motion/              # IntroSplash, Reveal/RevealGroup, AnimatedCounter
    ui/                 # Button, Container, PageHeader, SectionKicker
    home/                # Home page sections
    projects/            # Project card + filterable grid
    enquiry/              # Enquiry form
  lib/
    config.ts           # business details, WhatsApp link builder
    content.ts           # services, projects, stats, testimonials data
```
