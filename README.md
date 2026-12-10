# Richlum Website

A premium multi-brand website for **Richlum** and its three brands —
**Mastiyarri**, **Servora**, and **Freshilla** — built with React + Vite,
Tailwind CSS, React Router and Framer Motion.

## Run it

```bash
npm install
npm run dev        # local dev server
npm run build       # production build → dist/
```

## Pages

- `/` — Home
- `/about` — About Richlum
- `/brands` — All 3 brands in detail (`#mastiyarri`, `#servora`, `#freshilla`)
- `/products` — Full catalogue with brand + category filters and search
- `/contact` — Contact form + info

## Adding real content

All brand and product content lives in one place:

```
src/data/brands.js
```

Each brand and product has an `image: null` field — drop in a real path
(e.g. `/images/mastiyarri/hero.jpg`, placed in `public/images/...`) and the
`ImagePlaceholder` component automatically swaps the placeholder box for
your real image at the correct aspect ratio. No layout changes needed.

## Structure

```
src/
  components/   Navbar, Footer, Hero, BrandCard, ProductCard,
                ImagePlaceholder, SectionTitle, CTA, ContactForm,
                Reveal (scroll animations), Counter (animated stats)
  data/         brands.js — all brand/product content, separate from UI
  pages/        Home, About, Brands, Products, Contact
```

## Design system

- **Colors:** ink navy, warm ivory, brass/gold accent, plus a distinct
  accent per brand (Mastiyarri: terracotta, Servora: deep teal, Freshilla:
  citrus green)
- **Type:** Fraunces (display), Inter (body), IBM Plex Mono (labels/eyebrows)
- **Signature element:** a circular "seal" badge (brand initial) marking
  every brand card and section, echoing product-sachet branding

Fully responsive (mobile hamburger nav, stacking cards), with scroll-reveal,
staggered card, hover-lift and animated-counter motion throughout, and
`prefers-reduced-motion` respected.
