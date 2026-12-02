# Look Exclusive: handover

Read this first in any new chat. Then read `AGENTS.md` (Next.js 16.4 rules: read
`node_modules/next/dist/docs/` before writing Next code) and the proposal
(`Look_Exclusive_Ecommerce_Proposal_STR_Solutions.docx`, BDT 30,000, 25 days).

Client: Look Exclusive, eyewear shop, Level 5 Block C Shop 08, Bashundhara City,
Dhaka. Sells sunglasses, power glasses, mobile phones, accessories. Agency: STR
Solutions. Reference sites the owner likes: sunglasswala.com.bd, lunettes.com.bd.

Reference codebase: `D:\Projects\footpath\footpath-backend` (Express) and
`footpath-frontend` (Vite). This project is **one Next.js app** (store + admin +
API route handlers + MongoDB), as the proposal promises. Footpath is a pattern
source, not something to copy wholesale.

---

## Phase plan

| Phase | What | Status |
|---|---|---|
| 1.1 | Foundation: tokens, fonts, layout, header/footer, seed data layer, cart store, homepage, 404 | **Done** |
| 1.2 | Catalogue: `/shop`, `/shop/[category]`, `/brand/[slug]`, `/offers`, `/search`; URL driven filters (shape, gender, lens, brand, price), sort, pagination | Next |
| 1.3 | Product page `/product/[slug]`: gallery per colour, variant selector (lib/store/variants.js), power lens flow (lens type + power form / prescription photo), phone specs + warranty block, delivery info, related, reviews empty state, JSON-LD. Add vitest + port `variants.test.js` | |
| 1.4 | Cart drawer + `/cart`, `/checkout` UI (mock calculate), `/order/success`, `/track-order`, `/account` + `/wishlist` UI, `/about`, `/contact`, `/policies/[slug]`, sitemap, robots, OG | |
| 2 | Deploy static build to Vercel (private demo link for client, milestone 2) | |
| 3 | Backend inside Next: Mongoose models, route handlers, pricingService (server decides all money), orders with transactions + stock decrement by variant signature, guest token, dual mode cart + merge, JWT httpOnly cookie auth, SSLCommerz (IPN verified), coupons, flash sale, Nodemailer, OTP option, rate limiting, validation (zod) | |
| 4 | Admin at `/admin` (plain grey dashboard style): products/variants/stock, Excel bulk upload, orders + invoice, Steadfast/Pathao, customers, CMS (banners, homepage, FAQ, policies, settings), coupons, reports, staff roles. Meta Pixel + CAPI + catalog feed, GA4 | |
| 5 | Hostinger KVM 1 VPS: Node 22, PM2, Nginx, Certbot, MongoDB (or Atlas), daily backup, image uploads dir, product upload, phone QA, go live | |

---

## What exists now (Phase 1.1)

```
app/
  layout.js           self hosted fonts (next/font/local), metadata, header/footer
  page.js             homepage, all data via lib/data/catalog.js
  not-found.js        eye chart 404
  globals.css         Tailwind v4 @theme tokens (see Design)
  fonts/              Archivo variable (wght+wdth), IBM Plex Mono, Hind Siliguri (bn, for ৳), Caveat
  icon.png apple-icon.png favicon.ico   generated from the logo mark
components/
  layout/             announcement-bar, site-header, header-nav, cart-button, mobile-menu, site-footer
  home/               hero, trust-row, counter-categories, product-rail, flash-deals, countdown,
                      frame-shapes, lens-guide, power-steps, phones-band, showroom, faq
  ui/                 product-card, price, section-head, frame-shape-icon (SVG), accessory-art (SVG)
data/seed/
  products.js         33 DEMO products (12 sunglasses, 10 power, 6 phones, 5 accessories)
  taxonomy.js         categories, brands, frame shapes, lens types, power lens options
lib/
  site-config.js      ALL client specific values (contacts, showroom, policies, storage keys)
  data/catalog.js     cached readers ("use cache" + cacheLife + cacheTag("catalog"))
  catalog/view.js     raw product -> card view model (toCard)
  store/variants.js   copied unchanged from Footpath (variant identity rule)
  store/cart-store.js guest cart, localStorage + useSyncExternalStore
  format.js           formatTaka, discountPercent, formatFrameSize
  navigation.js       main/help/legal nav
public/images/
  products/           4:3 crops of client photos (bottom text overlay and logo badge removed)
  editorial/          model shots (cropped + full), counter still, showroom wall
  brand/              logo-on-dark.png, logo-on-light.png (transparent, keyed from the jpg)
```

Build: `npm run build` passes, `npm run lint` clean. Home prerenders static
(revalidate 1h). Links to /shop, /product etc. 404 until 1.2 to 1.4.

### Decisions and why

- **Data layer contract.** Pages only call `lib/data/catalog.js`. Phase 3 swaps
  the bodies for Mongoose and keeps signatures. List envelope matches Footpath:
  `{ products, total, totalPages, currentPage }`. Cards always go through `toCard`.
- **Product shape** (= future Mongoose model): `variantOptions[{name, values[{value, swatch}]}]`,
  `variants[{options[{name,value}], sku, price, compareAtPrice, stock}]` (no variant _id),
  `imageGroups[{key: colour, images[{url, alt}]}]`, `attributes{frameShape, frameMaterial, lens[], lensColour, size{lens,bridge,temple}}`,
  `phone{warranty: official|unofficial, warrantyNote, display, battery, camera, network}`,
  `lensEligible`, `tags[new|bestseller]`, `flashSale{price, endsAt}`, accessories use `art` + `compatibleWith`.
- **Money:** prices in seed are display only. From Phase 3 the server recomputes
  everything (Footpath pricingService rule). Never compute shipping/total on client.
- **Cart:** key `look-exclusive.cart.v1`, line key = `variantCartKey(productId, options)`.
  `useSyncExternalStore` so SSR snapshot is empty and no hydration mismatch.
- **Cache Components is ON** (`cacheComponents`, `partialPrefetching`). Rules:
  data readers are `"use cache"`; runtime APIs (searchParams, cookies) must sit
  inside `<Suspense>`; no `new Date()` in server components outside cache (that is
  why the footer has no year and the flash countdown is client side). Dynamic
  routes: `generateStaticParams` + await params inside Suspense (see docs
  `02-guides/incremental-static-regeneration-cache-components.md`).
- **Images:** `next/image` with `preload` (not `priority`, deprecated in 16). Default
  qualities `[75]`; do not pass other `quality` values.
- **No fake reviews/testimonials.** Only the real FB numbers (98% of 28, 16K) in site-config.
- **No Unsplash yet:** this environment cannot reach images.unsplash.com, so no
  URLs were guessed. Accessories use drawn SVG placeholders ("Sketch, photo soon").
  If stock photos are wanted, add `images.remotePatterns` for images.unsplash.com and use verified IDs.
- Original FB image files are still in `public/` root (unused, ~13 MB). Delete them before deploy.

### Design system

Concept: an optician's counter. Hero is a Snellen eye chart (20/200 ... 20/20),
hang tag price label, duochrome test strip, prescription card with handwritten
values, frame shape line drawings, lens guide (same photo through UV400 /
polarized / blue cut), showroom block set like a mall directory sign.

Tokens (`app/globals.css`): paper `#f2f0ea`, paper-2, card, ink `#0d0e0e`, ink-2,
muted, line, **mint `#a7ffd7` (exact logo colour)**, mint-ink `#0e5c46` (mint on
light grounds), g15 `#1d3a2b` (lens green), tortoise, signal `#d9432a` (sale).
Classes: `.display` (Archivo at font-stretch 125%, 800), `.chart-label` (mono
letterspaced caps), `.paper-grain`. Square corners, 1px rules, no glass, no
gradient text, no blurry shadows. Avoid em dashes in UI copy.
Sections are numbered 01..09 with `SectionHead`.

### CONFIRM with client (placeholders in lib/site-config.js)

Messenger/Facebook username, showroom hours, delivery charges (70 / 130),
exchange days (7), lens prices (800 / 1400 / 2200), free delivery threshold,
domain. All products, prices, specs and stock are demo data.

---

## Next step (1.2 Catalogue)

1. `app/shop/page.js` and `app/shop/[category]/page.js` (generateStaticParams over categories).
2. Filters in URL (`?shape=&gender=&lens=&brand=&min=&max=&sort=&page=`), the URL is the source of truth (Footpath rule). Server reads searchParams inside Suspense, client filter sidebar/drawer pushes URL.
3. Extend `getProducts` with brand list facets, price range, multi value filters; `/offers` = items with compareAtPrice or flashSale; `/search` page.
4. Mobile filter sheet, sort select, pagination, empty state.
