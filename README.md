# GENERATION COLLEXTION

An ultra-premium luxury fashion maison website — _where African heritage meets European haute couture._ A complete, production-ready e-commerce experience built with Next.js 15, TypeScript, Tailwind CSS and Framer Motion.

> Founded 2017 · A bridge between Lubumbashi & Paris · Autumn Winter 2026 — the _Nyota_ capsule.

---

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

Build for production:

```bash
npm run build
npm run start
```

---

## Tech stack

- **Next.js 15** (App Router, RSC, static generation)
- **React 19** + **TypeScript** (strict)
- **Tailwind CSS** 3.4 — light, editorial design system (white / Gucci · LV register)
- **Framer Motion** 11 — page transitions, scroll reveals, cinematic hero
- **next/font** — Cormorant Garamond (serif display) + Jost (sans UI)
- **Bilingual EN / FR** — `lib/i18n.ts` dictionary + `LanguageProvider` (`useLang`), auto-detects the browser language and persists the choice; EN/FR toggle in the header
- SEO: metadata, Open Graph, JSON-LD (Organization / Product / FAQ), `sitemap.xml`, `robots.txt`

No external services are required to run — see _Imagery_ below.

---

## Pages

All routes are built and interlinked:

| Route | Page |
| --- | --- |
| `/` | Home — cinematic hero, collections, campaign, journal, social, newsletter |
| `/shop` | Shop — filters, sort, infinite scroll, stock-loading skeletons, quick view |
| `/product/[slug]` | Product — gallery + cursor-zoom, sizes, qty, wishlist, stock states, sticky mobile bar |
| `/collections` + `/collections/[slug]` | Women · Men · Accessories · New Collection · Limited Edition · Autumn Winter |
| `/about` | The Maison — story, philosophy, founder, timeline |
| `/lookbook` | Cinematic editorial lookbook |
| `/journal` + `/journal/[slug]` | Editorial magazine + articles |
| `/contact` · `/faq` · `/shipping-returns` · `/privacy` · `/terms` | Client services & legal |
| `/account/login` · `/account` | Auth + account dashboard (orders, wishlist, addresses, profile) |
| `/wishlist` · `/cart` · `/checkout` · `/order-tracking` · `/search` | Full commerce flow |
| `not-found` | Cinematic 404 |

Global chrome: announcement marquee, sticky transparent navbar with **mega menu**, luxury **mobile menu**, **search overlay**, **cart drawer**, premium footer, floating WhatsApp advisor.

---

## Architecture

```
app/                 # routes (App Router) — server components + metadata + loading states
components/
  layout/            # navbar, mega menu, mobile menu, search, cart drawer, footer
  home/              # hero, campaign slider
  product/           # product card, browser (filters/sort/infinite scroll), quick view, detail
  account/ cart/ checkout/ contact/ faq/ search/ wishlist/ order-tracking/
  providers/         # StoreProvider — cart + wishlist + UI state (localStorage)
  ui/                # MaisonImage, Reveal, Button, Skeleton, Marquee, Logo, Icon, …
lib/
  data.ts            # products, collections, looks, journal, FAQ + selectors (the "API")
  types.ts           # domain types (Shopify / headless-CMS shaped)
  nav.ts utils.ts
```

### Commerce-ready data layer
`lib/data.ts` exposes selector functions (`getProductBySlug`, `getProductsByCollection`, `searchProducts`, …) over typed data shaped like a headless-commerce payload. Swap the static arrays for live fetches (Shopify Storefront, Sanity, etc.) and the UI keeps working unchanged.

### State
`StoreProvider` holds the cart, wishlist and overlay state, persisted to `localStorage` with a hydration guard to avoid SSR mismatches.

---

## Imagery

The site ships with a **self-contained generative campaign-visual system** (`components/ui/MaisonImage.tsx`): deterministic luxe gradients + light sheen + film grain + the GC monogram. It never breaks, works fully offline, and reads as intentional editorial art direction.

To use real photography, pass a `src` to `MaisonImage` — it fades the photo in over the generative base and falls back gracefully on error. `next.config.mjs` already allow-lists `images.unsplash.com`.

---

## Design system

| Token | Value | Use |
| --- | --- | --- |
| White | `#FFFFFF` | page background |
| Bone / Ivory | `#FBF9F5` / `#F5F1EA` | alt surfaces |
| Ink | `#14110C` | text |
| Gold | `#C8A96B` | fills, lines |
| Gold deep | `#9A7B38` | gold text on white |

Serif display + modern sans UI, oversized editorial headings, generous spacing, gold hairline accents on a white canvas. Fully responsive and mobile-first, with `prefers-reduced-motion` support.

© Generation Collextion™ — crafted between Lubumbashi & Paris.
