# Uday Properties — Next.js site

A clean, professional marketing site for Uday Properties, built with Next.js 14 (App Router), TypeScript, and Tailwind CSS.

## Getting started

Requires Node.js 18.17 or later.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

To build for production:

```bash
npm run build
npm run start
```

## Project structure

```
app/
  layout.tsx        Root layout — loads fonts, sets metadata
  page.tsx           Home page — composes all sections
  globals.css         Tailwind + shared component styles
components/
  Nav.tsx             Sticky nav with mobile menu
  Hero.tsx            Hero with sunrise/horizon SVG signature graphic
  Services.tsx        Sale / Purchase / Rent
  PropertyTypes.tsx   Kisan Kota, general, industrial, freehold, agricultural, commercial
  WhyUday.tsx          Trust/value section
  Process.tsx          Discover → Visit → Registry & Handover
  Testimonial.tsx
  Contact.tsx          Office info + form
  ContactForm.tsx      Client-side form (wire up to your endpoint)
  Reveal.tsx            Scroll-in-view animation wrapper
```

## Things to customize before launch

- **Contact form**: `components/ContactForm.tsx` currently only sets local state on submit. Wire the `handleSubmit` function up to an API route, email service (e.g. Resend), or CRM webhook.
- **Office details**: phone, email, and address live in `components/Contact.tsx` and `components/Footer.tsx`.
- **Property listings**: the property *types* grid is static copy. If you want live listings pulled from a database or CMS, that would replace the `PropertyTypes` component with a fetched list.
- **Fonts/colors**: brand tokens (colors, fonts) are defined once in `tailwind.config.ts` — change them there and they propagate everywhere.
- **Favicon**: add your own icon files to `app/` (e.g. `icon.png`) — Next.js will pick them up automatically.

## Stack

- Next.js 14 (App Router, Server Components)
- TypeScript
- Tailwind CSS
- next/font for Fraunces + Inter, self-hosted at build time (no runtime Google Fonts request)
