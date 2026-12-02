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
| 1.1 | Foundation: tokens, fonts, layout, header/footer, seed data layer, cart store, banner slider, homepage, 404 | **Done (redesigned clean)** |
| 1.2 | Catalogue: `/shop`, `/shop/[category]`, `/brand/[slug]`, `/offers`, `/search`; URL driven filters (shape, gender, lens, brand, price), sort, pagination | Next |
| 1.3 | Product page `/product/[slug]`: gallery per colour, variant selector (lib/store/variants.js), power lens flow (lens type + power form / prescription photo), phone specs + warranty block, delivery info, related, reviews empty state, JSON-LD. Add vitest + port `variants.test.js` | |
| 1.4 | Cart drawer + `/cart`, `/checkout` UI (mock calculate), `/order/success`, `/track-order`, `/account` + `/wishlist` UI, `/about`, `/contact`, `/policies/[slug]`, sitemap, robots, OG | |
| 2 | Deploy static build to Vercel (private demo link for client, milestone 2) | |
| 3 | Backend inside Next: Mongoose models, route handlers, pricingService (server decides all money), orders with transactions + stock decrement by variant signature, guest token, dual mode cart + merge, JWT httpOnly cookie auth, SSLCommerz (IPN verified), coupons, flash sale, Nodemailer, OTP option, rate limiting, validation (zod) | |
| 4 | Admin at `/admin` (plain grey dashboard style): products/variants/stock, Excel bulk upload, orders + invoice, Steadfast/Pathao, customers, CMS (banners, homepage, FAQ, policies, settings), coupons, reports, staff roles. Meta Pixel + CAPI + catalog feed, GA4 | |
| 5 | Hostinger KVM 1 VPS: Node 22, PM2, Nginx, Certbot, MongoDB (or Atlas), daily backup, image uploads dir, product upload, phone QA, go live | |

---

## What exists now (Phase 1.1, redesigned on 2026-12-02)

First design (eye chart hero, mono labels, numbered eyebrows, paper grain,
handwriting) was rejected by the owner as AI looking and too close to the
Footpath storefront language. **Do not bring any of that back.** Reference for
the feel the owner wants: lunettes.com.bd (clean, white, rounded, product led).
Use it for the level of cleanliness only; do not copy its copy, layout or font
(it uses Instrument Sans).

```
app/
  layout.js           Onest variable (self hosted) + Hind Siliguri (bn, for ৳), metadata
  page.js             homepage, all data via lib/data/catalog.js
  not-found.js
  globals.css         Tailwind v4 @theme tokens
  fonts/              onest-var.woff2, hind-siliguri-bn-500/600.woff2
  icon.png apple-icon.png favicon.ico
components/
  layout/             announcement-bar, site-header (white, sticky), header-nav, cart-button,
                      mobile-menu (left drawer), site-footer (dark)
  home/               hero-slider, quick-links, trust-strip, product-tabs, category-tiles,
                      flash-deals, countdown, shop-by-shape, power-glasses, visit-store, faq
  ui/                 product-card, product-grid (rail on mobile, grid on lg), price,
                      section-title, frame-shape-icon (SVG), accessory-art (SVG, no-photo fallback)
data/seed/
  products.js         33 DEMO products (12 sunglasses, 10 power, 6 phones, 5 accessories)
  taxonomy.js         categories, brands, frame shapes, lens types, power lens options
  banners.js          hero banners (see Banners)
lib/
  site-config.js      ALL client specific values (contacts, showroom, policies, storage keys)
  data/catalog.js     cached readers ("use cache" + cacheLife + cacheTag "catalog"/"banners")
  catalog/view.js     raw product -> card view model (toCard)
  store/variants.js   copied unchanged from Footpath (variant identity rule)
  store/cart-store.js guest cart, localStorage + useSyncExternalStore
  format.js, navigation.js
public/images/
  banners/            timeless-original.jpg (client's FB cover cropped to 1920x720)
  products/           4:3 crops of client photos (baked text overlay and logo badge removed)
  editorial/          model shots, showroom wall, counter still
  brand/              logo-on-dark.png, logo-on-light.png (transparent, keyed from the jpg)
```

Homepage order: banner slider, quick link chips, trust strip, tabbed products
(New in / Best sellers / On sale), category tiles, flash sale with countdown,
shop by frame shape, power glasses how-to, phones, showroom visit, FAQ.

### Banners (admin managed from Phase 4)

`data/seed/banners.js`, read via `getBanners()`. Two types:
- `image`: client designed banner, **1920 x 720 (8:3)**, optional `mobileImage`
  **1080 x 1080**. If every image banner has a mobile version, phones get a 1:1
  slider; otherwise phones show the 8:3 banner uncropped.
- `split`: site rendered headline + subtitle + button + photo on a tone colour,
  for banners without a designer.
Slider: native scroll snap (no library), autoplay 5.5s, pauses on hover/focus/
hidden tab/reduced motion, arrows on md+, dots. Future fields: startsAt, endsAt, active, order.

### Design system

Tokens (`app/globals.css`): white page, `surface #f4f4f1` behind product photos,
`ink #121313`, `ink-2`, `muted`, `line`, mint family: `mint #a7ffd7` is the exact logo colour but
looks neon at panel size (owner rejected it on the power glasses panel), so it is
for tiny accents only. Larger areas use desaturated tints of the same hue:
`mint-200 #cfeee0` (announcement bar, icon circles, tile arrow hover) and
`mint-100 #e8f5ef` (power glasses panel, showroom panel). Never behind product
photos (keeps photo colours true; product tiles stay on `surface`), `brand #0e5c46` (mint darkened for text/fills on white), `sale`.
Radius `--radius-card` 14px, large blocks 20px, pills for buttons/chips.
One font, Onest; hierarchy by size/weight only. Section heads are a plain h2 +
optional subtitle + "View all" (`SectionTitle`). No eyebrows, no mono labels,
no grain, no gradients, no glass. Cards: 4:3 image on surface, no border, small
white badges, red discount pill, brand / name / price. Eyewear cards show no
meta line; phones show memory options.

### Decisions and why

- **Data layer contract.** Pages only call `lib/data/catalog.js`. Phase 3 swaps
  the bodies for Mongoose and keeps signatures. List envelope matches Footpath:
  `{ products, total, totalPages, currentPage }`. Cards always go through `toCard`.
  `getProducts` filters: category, brand, shape, gender, lens, tag, onSale, q, sort, page.
- **Product shape** (= future Mongoose model): `variantOptions[{name, values[{value, swatch}]}]`,
  `variants[{options[{name,value}], sku, price, compareAtPrice, stock}]` (no variant _id),
  `imageGroups[{key: colour, images[{url, alt}]}]`, `attributes{frameShape, frameMaterial, lens[], lensColour, size{lens,bridge,temple}}`,
  `phone{warranty: official|unofficial, warrantyNote, display, battery, camera, network}`,
  `lensEligible`, `tags[new|bestseller]`, `flashSale{price, endsAt}`, accessories use `art` + `compatibleWith`.
- **Money:** prices in seed are display only. From Phase 3 the server recomputes
  everything (Footpath pricingService rule). Never compute shipping/total on client.
- **Cart:** key `look-exclusive.cart.v1`, line key = `variantCartKey(productId, options)`.
  `useSyncExternalStore` so SSR snapshot is empty and no hydration mismatch.
- **Cache Components is ON** (`cacheComponents`, `partialPrefetching`). Data
  readers are `"use cache"`; runtime APIs (searchParams, cookies) must sit inside
  `<Suspense>`; no `new Date()` in server components outside cache (so the footer
  has no year and countdowns are client side). Dynamic routes:
  `generateStaticParams` + await params inside Suspense (docs
  `02-guides/incremental-static-regeneration-cache-components.md`).
- **Images:** `next/image` with `preload` (not `priority`, deprecated in 16). Default
  qualities `[75]`; do not pass other `quality` values.
- **Trap fixed:** anything `position:absolute` inside a horizontal scroll rail
  needs a positioned ancestor inside the rail (the card `<article>` is `relative`),
  or it escapes the scroller and widens the whole page on mobile (`sr-only` did this).
- **Trap fixed:** the header uses `backdrop-blur` (backdrop-filter), which makes
  it the containing block for any `position:fixed` child. The mobile drawer is
  therefore portalled to `<body>` (`createPortal` in mobile-menu.js). Any future
  fixed overlay opened from the header (cart drawer, search sheet) must do the same.
- Horizontal scroll rows (`overflow-x-auto`) also get `overflow-y-hidden`, so they never scroll vertically.
- **No fake reviews/testimonials.** Only the real FB numbers (98% of 28, 16K) in site-config.
- **No Unsplash:** this environment cannot reach images.unsplash.com, so no URLs
  were guessed. Accessories show SVG line drawings until real photos arrive.
- Original FB image files are still in `public/` root (unused, ~13 MB). Delete them before deploy.

### CONFIRM with client (placeholders in lib/site-config.js)

Messenger/Facebook username, showroom hours, delivery charges (70 / 130),
exchange days (7), lens prices (800 / 1400 / 2200), lens ready time (2 to 3 days), free delivery threshold,
domain. All products, prices, specs and stock are demo data.

---

## Next step (1.2 Catalogue)

1. `app/shop/page.js` and `app/shop/[category]/page.js` (generateStaticParams over categories).
2. Filters in URL (`?shape=&gender=&lens=&brand=&min=&max=&sort=&page=`), the URL is the source of truth (Footpath rule). Server reads searchParams inside Suspense, client filter sidebar/drawer pushes URL.
3. Extend `getProducts` with brand list facets, price range, multi value filters; `/offers` = items with compareAtPrice or flashSale; `/search` page.
4. Mobile filter sheet, sort select, pagination, empty state.
