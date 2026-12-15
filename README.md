# RAYAN AGENCY — Website

A premium fashion house website for **RAYAN AGENCY**, featuring the **WINTER 2026** collection.

It has a glassmorphism UI, an interactive 3D jacket showcase, scroll storytelling, five themes with light and dark modes (default: Violet Glow, a purple gradient on crisp white), and an email/WhatsApp enquiry system instead of a checkout.

**Stack:** Next.js 16 (App Router, static export), React 19, TypeScript, Tailwind CSS v4, Motion, GSAP ScrollTrigger, Three.js, React Three Fiber and Drei, Lucide, `next/image`.

---

## Quick start

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production static export into `out/` |
| `npm start` | Serves the exported `out/` folder locally |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |
| `npm run check` | Typecheck, lint and build |
| `npm run assets` | Regenerates the placeholder renders and 3D models (see below) |

## Deploying

The site is a fully static export (`output: "export"`). Upload the contents of `out/` to any static host.

- **Vercel / Netlify / Cloudflare Pages:** set the build command to `npm run build` and the output directory to `out`.
- **GitHub Pages or a sub-folder:** set `NEXT_PUBLIC_BASE_PATH=/repo-name` before building.
- Set `NEXT_PUBLIC_SITE_URL` to your real domain. It is used for canonical URLs, Open Graph tags, `sitemap.xml` and `robots.txt`. See `.env.example`.

No secrets are needed. The enquiry system uses `mailto:` and WhatsApp links, so there is no server or API key.

---

## Folder structure

```
public/
  images/
    hero/                  hero fallback image
    winter/  summer/       collection heroes and editorials
    campaigns/             campaign banners
    about/                 about page imagery
    animations/jacket-sequence/   scroll-story frames (01–07)
    products/<slug>/       <slug>-1.webp … <slug>-4.webp (front, three-quarter, back, detail)
    logo/rayan-logo.svg
    og-image.jpg
  models/
    jacket/jacket.glb      hero 3D model
    products/<slug>.glb    per-product 3D models
scripts/assets/            procedural generator for the placeholder renders and models
src/
  app/                     routes: /, /collections, /collections/winter, /collections/summer,
                           /about, /contact, /information, /products/[slug], sitemap, robots
  components/
    animations/            reveals, split/blur text, magnetic buttons, GSAP scroll story
    hero/                  glass showcase hero
    three/                 3D viewer, scene, input controller, fabric shader
    navigation/  layout/  products/  collections/  forms/  home/  theme/  ui/
  config/site.ts           brand, contact, email, WhatsApp, social links, feature flags
  data/
    products.ts            all products
    collections.ts         Winter and Summer collections
    showcase.ts            the four jackets featured in the home hero
    brand.ts               values, milestones, size chart, fabric guide, FAQs
  lib/                     enquiry/mailto builder, theme script, utilities
  types/                   shared TypeScript types
```

---

## Common edits

### Change the enquiry email, phone or WhatsApp number

Edit `src/config/site.ts`:

```ts
contact: {
  email: "studio@yourdomain.com",
  phoneDisplay: "+91 98765 43210",
  phoneHref: "+919876543210",
  whatsappNumber: "919876543210",
},
enquiry: {
  subject: "Rayan Agency — New Product Enquiry",
},
```

`whatsappNumber` is digits only: country code plus number, with no `+`, spaces or dashes. The contact page, product enquiry drawer, newsletter, footer and WhatsApp buttons all read from this file. Update `social` links there too.

### Add a product

1. Add an entry to `products` in `src/data/products.ts` using `define({...})`. Required fields are `slug`, `name`, `season`, `category`, `tagline`, `description`, `colour`, `sizes`, `fit`, `materials`, `features` and `care`. `bestSeller` and `isNew` are optional.
2. Add four images at `public/images/products/<slug>/<slug>-1.webp` to `<slug>-4.webp` (front, three-quarter, back, detail).
3. Optionally add a 3D model at `public/models/products/<slug>.glb`. If the file is missing or WebGL is unavailable, the viewer automatically shows the photography instead.
4. Rebuild. The product page, collection grids, sitemap and enquiry dropdown pick it up automatically.

To use different image filenames, pass `images: [{ src, alt, label }]` to `define`. To use a different model path, pass `model: "/models/..."`.

### Change the hero showcase

Edit `src/data/showcase.ts`. Each entry references a product `slug`, plus the giant vertical word, eyebrow, two-line headline, blurb and fallback image.

### Replace images

Replace any file in `public/images/...` with your own photograph, keeping the same filename and path. No code change is needed. Recommended formats:

| Asset | Size | Notes |
| --- | --- | --- |
| Product images | 1600 × 2000 (4:5) WebP | Neutral background, garment centred |
| Collection heroes, campaign | 2400 × 1350 WebP | Subject in the upper half (text sits bottom-left) |
| Editorials, about | 1600 × 2000 WebP | |
| Scroll-story frames | 1600 × 2000 WebP | 01 model, 02 jacket, 03 model wearing, 04–07 details |
| `og-image.jpg` | 1200 × 630 JPG | Social share card |
| `logo/rayan-logo.svg` | SVG | The navbar logo is text-based in `components/navigation/Logo.tsx` |
| 3D models | GLB, ≤ 2 MB, Y-up, metres | Materials named `fabric_*` get the woven fabric detail automatically |

### Themes

Five themes (Violet Glow — the default purple gradient and white look — plus Luxury Dark, Minimal Light, Editorial Beige and Midnight Blue) are defined in `src/app/globals.css` under `[data-theme][data-mode]`. Each has light and dark palettes and brand colours (`--brand`, `--brand-2`, `--brand-deep`). The visitor's choice is saved in `localStorage`.

---

## Asset checklist

Every asset the site references exists in `public/`. The current files are **procedurally generated placeholders** created by `scripts/assets/`, and they should be replaced with real photography and models before launch:

- [ ] `images/hero/hero-fallback.webp`
- [ ] `images/winter/winter-hero.webp`, `winter-editorial-1.webp`, `winter-editorial-2.webp`
- [ ] `images/summer/summer-hero.webp`, `summer-editorial-1.webp`, `summer-editorial-2.webp`
- [ ] `images/campaigns/campaign-winter-2026.webp`, `campaign-atelier.webp`
- [ ] `images/about/about-studio.webp`, `about-craft.webp`, `about-vision.webp`
- [ ] `images/animations/jacket-sequence/01-model.webp` … `07-detail-stitching.webp`
- [ ] `images/products/<slug>/<slug>-1…4.webp` for all 14 products
- [ ] `images/og-image.jpg`
- [ ] `models/jacket/jacket.glb` and `models/products/<slug>.glb`

Content to confirm before launch:

- [ ] Contact email, phone, WhatsApp, address and hours (`src/config/site.ts`)
- [ ] Social profile URLs
- [ ] Brand milestones and years (`src/data/brand.ts`)
- [ ] Material and fill claims on each product (`src/data/products.ts`)
- [ ] `NEXT_PUBLIC_SITE_URL`

### Regenerating placeholders

The placeholder renders and models are built with three.js in headless Chromium:

```bash
npm i -D playwright
npx playwright install chromium
npm run assets
```

You can also pass filters, for example `node scripts/assets/generate.mjs glb` (models only), `og`, or a product slug.

---

## Enquiry flow

There is no cart or checkout. Visitors fill in the enquiry form (name, email, phone, collection, product, size, quantity, message). The form validates the fields and opens the visitor's email app with a pre-filled message to the configured address, with every value URL-encoded. A confirmation reminds them to press **Send**. Product pages also offer a one-tap WhatsApp enquiry that includes the selected size.

## Accessibility and performance

- Semantic landmarks, a skip link, visible focus states, and keyboard-operable menus, carousels, dialogs and the 3D viewer (arrow keys, +/−, 0).
- `prefers-reduced-motion` disables autoplay, pinned scroll animation and the float effects.
- The 3D canvas only renders while on screen and is code-split. Photography loads first and the model fades in over it.
