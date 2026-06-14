# 🖼️ Image Guide — Generation Collextion

Everything you need to replace **every visual on the site with your own photography**, from the logo to the very last image. No code editing required — just drop files in with the right names.

---

## How it works

Every visual is a `<MaisonImage>`. By default it renders the **generative cream artwork** (so the site is never broken/empty). When you supply a real photo with the matching name, it **fades in over the artwork automatically**. Any missing file silently falls back to the artwork — so you can add images **gradually**.

### ✅ Activate real images in 3 steps
1. Put your image files in `public/images/...` using the **exact names** in the tables below.
2. Create a file named **`.env.local`** at the project root containing:
   ```
   NEXT_PUBLIC_USE_REAL_IMAGES=true
   ```
3. Restart the dev server (`npm run dev`) or rebuild (`npm run build`).

> Until you set that variable, the site stays on the elegant generative artwork. You can flip it on once you've added your photos.

### Format & size
- **Format:** `.jpg` (or `.webp` — then rename the helpers' extension in `lib/media.ts`). Use `.jpg` to keep it simple.
- **Weight:** optimize to **under ~400 KB** each (images are served as-is). Tools: [squoosh.app](https://squoosh.app), TinyPNG.
- **Crop:** images are displayed with `object-cover` (center) — so a slightly larger image is safe; keep the subject centered.

---

## 1. Logo & brand marks

| What | Where | Action |
| --- | --- | --- |
| **Logo (in the site)** | `components/ui/Logo.tsx` (`LogoMark`) | It's a **vector SVG drawn in code** — scales perfectly and recolors itself (gold in header/footer). Keep it as-is, or replace the paths in that file with your own SVG. |
| **Favicon (browser tab)** | `app/icon.svg` | ✅ Already created (gold GC monogram on black). Replace this file with your own, or add `app/icon.png` (32×32 / 512×512). |
| **Apple touch icon** | `app/apple-icon.svg` | ✅ Already created (180×180). Replace if desired. |
| **Social share image (Open Graph)** | `app/opengraph-image.png` | **Add this file** (1200 × 630). Next.js auto-detects it for link previews on WhatsApp / Instagram / etc. Optionally also `app/twitter-image.png`. |

> Want a real raster logo too (e.g. for emails)? Drop it at `public/images/logo/logo.png` — it isn't used by the site UI but is handy to have.

---

## 2. Homepage hero  → `public/images/hero/`

Full-screen cinematic banner that cross-fades between 3 scenes. **Wide, ~2400 × 1400.** Keep the centre clear (text sits on top).

| File | Scene |
| --- | --- |
| `hero-1.jpg` | Scene 1 |
| `hero-2.jpg` | Scene 2 |
| `hero-3.jpg` | Scene 3 |

---

## 3. Products  → `public/images/products/`

Each product shows up to **4 gallery images**. The first (`-1`) is used everywhere (cards, bag, search, wishlist, recommendations). **Portrait 3:4, ~1200 × 1600.**

Naming: `<product-slug>-1.jpg`, `<product-slug>-2.jpg`, `-3`, `-4`.
Example: `nyota-tailored-jacket-1.jpg` … `nyota-tailored-jacket-4.jpg`.

**The 24 product slugs:**

| # | Slug | # | Slug |
| --- | --- | --- | --- |
| 1 | `nyota-tailored-jacket` | 13 | `eclipse-leather-boots` |
| 2 | `melancholia-oversized-coat` | 14 | `celeste-drop-earrings` |
| 3 | `kongo-double-breasted-blazer` | 15 | `atlas-wool-overshirt` |
| 4 | `obsidian-pleated-trousers` | 16 | `vega-column-dress` |
| 5 | `aurora-draped-gown` | 17 | `solstice-leather-belt` |
| 6 | `sahel-cashmere-knit` | 18 | `zenith-evening-tuxedo` |
| 7 | `lux-embroidered-cap` | 19 | `dune-structured-tote` |
| 8 | `etoile-signature-ring` | 20 | `orion-acetate-sunglasses` |
| 9 | `ombra-cashmere-scarf` | 21 | `mara-pleated-skirt` |
| 10 | `luna-sculptural-bag` | 22 | `helios-shearling-coat` |
| 11 | `noir-belted-trench` | 23 | `nox-ribbed-cardigan` |
| 12 | `savane-silk-shirt` | 24 | `ksar-travel-watch-roll` |

> Minimum needed for a product to show a real photo everywhere: just `<slug>-1.jpg`. Add `-2/-3/-4` to enrich the product-page gallery.

---

## 4. Collections  → `public/images/collections/`

Used on the home tiles, the Collections index and each collection header. **Large, ~1600 × 2000** (covers portrait, square and landscape crops).

| File | Page |
| --- | --- |
| `women.jpg` | Women |
| `men.jpg` | Men |
| `accessories.jpg` | Accessories |
| `new-collection.jpg` | Nyota / New Collection |
| `limited-edition.jpg` | Limited Edition |
| `autumn-winter.jpg` | Autumn Winter 2026 |

---

## 5. Mega-menu features  → `public/images/features/`

The visual inside each desktop dropdown menu. **Landscape 4:3, ~1200 × 900.**

`women.jpg` · `men.jpg` · `accessories.jpg` · `collections.jpg` · `maison.jpg`

---

## 6. Journal articles  → `public/images/journal/`

Article hero + cards. **Landscape, ~1600 × 1200.** Naming: `<article-slug>.jpg`.

`the-language-of-kuba.jpg` · `inside-the-atelier.jpg` · `a-bridge-between-cities.jpg` · `the-colour-of-night.jpg`

---

## 7. Lookbook & campaign  → `public/images/looks/`

The 6 campaign looks (homepage slider + lookbook page). **Large/tall, ~1600 × 2000.**

`look-01.jpg` · `look-02.jpg` · `look-03.jpg` · `look-04.jpg` · `look-05.jpg` · `look-06.jpg`

---

## 8. Editorial / storytelling  → `public/images/editorial/`

Large feature visuals across the site. **~1600 × 2000.**

| File | Where it appears |
| --- | --- |
| `between-two-cities.jpg` | Home — "The Maison" story block |
| `lookbook.jpg` | Home — full-bleed lookbook teaser |
| `lookbook-open.jpg` | Lookbook page — opening hero |
| `lookbook-close.jpg` | Lookbook page — closing "Shop the looks" |
| `account.jpg` | Sign-in / Register page (left panel) |
| `founder.jpg` | About page — the Founder portrait |
| `about-1.jpg` | About page — narrative image 1 |
| `about-2.jpg` | About page — narrative image 2 |

---

## 9. Instagram grid  → `public/images/social/`

The "Follow the Maison" grid on the homepage. **Square 1:1, ~1000 × 1000.**

`social-1.jpg` … `social-6.jpg`

---

## Folder structure (recap)

```
public/images/
├── hero/         hero-1.jpg … hero-3.jpg
├── products/     <slug>-1.jpg … <slug>-4.jpg   (24 products)
├── collections/  women.jpg, men.jpg, accessories.jpg, new-collection.jpg, limited-edition.jpg, autumn-winter.jpg
├── features/     women.jpg, men.jpg, accessories.jpg, collections.jpg, maison.jpg
├── journal/      the-language-of-kuba.jpg, inside-the-atelier.jpg, a-bridge-between-cities.jpg, the-colour-of-night.jpg
├── looks/        look-01.jpg … look-06.jpg
├── editorial/    between-two-cities.jpg, lookbook.jpg, lookbook-open.jpg, lookbook-close.jpg, account.jpg, founder.jpg, about-1.jpg, about-2.jpg
└── social/       social-1.jpg … social-6.jpg

app/
├── icon.svg          favicon (✅ provided)
├── apple-icon.svg    apple touch icon (✅ provided)
└── opengraph-image.png   social share image (add 1200×630)
```

---

## Using a CDN / remote URLs instead of local files

Prefer hosting images elsewhere (Cloudinary, Shopify CDN, S3…)? Open **`lib/media.ts`** and change each helper to return your URL, e.g.:

```ts
const BASE = "https://cdn.yourhost.com/gc";
export function productImage(slug: string, index = 0) {
  return media(`${BASE}/products/${slug}-${index + 1}.jpg`);
}
```

Remote hosts for `next/image` are allow-listed in `next.config.mjs` (`images.remotePatterns`) — `images.unsplash.com` is already enabled; add your host there too.

---

## Where the names come from (for developers)

The single source of truth is **`lib/media.ts`** (path helpers) consumed by `MaisonImage` across the components. Product/collection/article/look identifiers come from **`lib/data.ts`** (the `slug` / `id` fields). Change a slug there and the expected filename changes with it.
