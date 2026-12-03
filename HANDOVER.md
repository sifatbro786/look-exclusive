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
| 1.2 | Catalogue: `/shop`, `/shop/[category]`, `/brand/[slug]`, `/offers`, `/search`; URL driven filters (shape, gender, lens, brand, price), sort, pagination | **Done (2026-12-03)** |
| 1.3 | Product page `/product/[slug]`: gallery per colour, variant picker, power lens + eye power flow, phone specs and warranty, related, JSON-LD. vitest added (42 tests) | **Done (2026-12-03)** |
| 1.4 | Cart drawer + `/cart`, `/checkout`, `/order/success`, `/track-order`, `/account`, `/wishlist`, `/about`, `/contact`, `/policies/[slug]`, sitemap, robots, canonicals. All money/orders are PREVIEW stand-ins | **Done (2026-12-03)** |
| 2 | **Done (2026-12-03).** Deploy static build to Vercel (private demo link for client, milestone 2) | |
| 3 | **Next.** Backend inside Next: Mongoose models, route handlers, pricingService (server decides all money), orders with transactions + stock decrement by variant signature, guest token, dual mode cart + merge, JWT httpOnly cookie auth, SSLCommerz (IPN verified), coupons, flash sale, Nodemailer, OTP option, rate limiting, validation (zod) | |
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

## Phase 1.2 Catalogue (done 2026-12-03)

Routes: `/shop` (also `?tag=new|bestseller`), `/shop/[category]`, `/brand/[slug]`, `/offers`, `/search` (noindex).
All five render one server component, `components/catalog/catalogue.js`.

```
lib/catalog/query.js         parseQuery / hrefFor / toggleHref / queryPairs (pure, whitelists every URL value)
lib/data/catalog.js          getProducts (multi-value filters, min/max, sort incl. discount), getFacets (counts), getBrands now has count
components/catalog/
  catalogue.js               header, pills, chips, toolbar, grid, empty state (server)
  filter-panel.js            facet sidebar: links + one GET form for price (server, works without JS)
  filter-shell.js            client: phone drawer open/close only, panel is a slot (one copy in DOM)
  sort-select.js             client: native select, option value = finished URL
  pagination.js, catalogue-skeleton.js
```

Decisions and why:
- **URL is the state.** Query keys: `category brand shape gender lens warranty` (comma lists, OR inside a key, AND across keys), `tag q min max sort page`. Every control is a `<Link scroll={false}>` or a GET form. Invalid values are dropped, `min>max` is swapped, page is clamped, `q` is trimmed to 60 chars and only used for substring matching (no regex).
- **Route scope is not URL state.** `fixed` (`{category}`, `{brand}`, `{onSale}`) is merged over the URL and never written to it, so `/shop/sunglasses?category=phones` still shows sunglasses and that facet is hidden.
- **Facet counts** ignore their own selection (so you can see what switching would give). Zero-count options are hidden unless selected. Shape/lens/gender groups disappear on phone pages by themselves because their counts are 0.
- **Gender filter** matches unisex frames too. Price filter and price sort use the effective price (flash price beats list price).
- **Offers** = list price above price, or has a flash sale. Cards from `getProducts` carry `flashPrice`; the countdown is not shown in lists, so Phase 3 must drop expired flash prices server side.
- **Cache Components:** `searchParams` and `params` are awaited inside `<Suspense>` (skeleton fallback). `generateStaticParams` covers categories and brands; unknown slugs return a real 404.
- Filter drawer is below `lg`, sticky sidebar from `lg`. Grid is 3 columns beside the sidebar.
- Verified with `next build` plus Playwright (filters, tampered URLs, sort, price form, pagination, 404s, empty state, phone drawer, no horizontal overflow at 390px).

Known gaps (by design, later phases): product links point to `/product/[slug]` (404 until 1.3); header search icon links to `/search` but there is no header search box yet; canonical/noindex for filtered URLs and sitemap come in 1.4.

### Bangla summary (Phase 1.2)
Ei step e shop-er catalogue pages hoyeche: `/shop`, category page (`/shop/sunglasses`...), brand page, offers ar search. Shob filter (shape, gender, lens, brand, price, warranty), sort ar pagination URL-e thake, tai link share kora jay, back button thik kaj kore, ar JS charao filter chole. Phone-e filter ekta drawer hoye khole. Category/brand page-er scope URL diye bodlano jay na. Data ekhono seed file theke ashe, Phase 3-e MongoDB bosbe, page code bodlabe na.

## Phase 1.3 Product page (done 2026-12-03)

Files: `app/product/[slug]/page.js` (static params, metadata + canonical + OG, breadcrumbs, JSON-LD, related), `components/product/{gallery,variant-picker,power-lens,product-view,product-details,json-ld}.js`, `lib/store/{selection,prescription}.js`, `lib/catalog/{price,seo}.js`, `getRelatedProducts` in `lib/data/catalog.js`, `tests/*.test.js`, `vitest.config.mjs`.
Also fixed in 1.2: no inner scroll or sticky in the filter sidebar; pill row has padding so the hover border is not clipped.

Decisions and why:
- Lens is never part of `options` (that is the stock key). It is a separate `lens` object and the cart line gets `extraKey` (`@@lens=clear|r -1.25 ...`) so different lens or power = different line. `cart-store.js` appends `@@extraKey` to the key.
- `reconcileSelection` moves the other axes to the nearest real variant when a combination does not exist (e.g. phone colour x memory holes). Sold out variants stay selectable and show "Sold out".
- Prescription upload keeps metadata only plus `photoPending: true`. PHASE 3 MUST upload the file for real.
- Flash price applies to the whole product: `min(variant.price, flash.price)`. PHASE 3 must drop expired flash prices server side. Client prices are display only.
- No fake reviews. Only the real Facebook 98% of 28 is shown. WhatsApp order link and mobile sticky add-to-cart bar included.
- Unknown product slug returns 404. Unknown `/shop/[category]` shows the not-found UI but with status 200 (notFound inside Suspense); fix in 1.4 if SEO matters.
- Canonical uses the site URL from config/env; set it before Phase 2.

Run `npm install` after pulling (vitest added to devDependencies), then `npm test`. `package-lock.json` was NOT regenerated here.
Known gaps: colour is not in the URL; cart/checkout routes 404 until 1.4.

### Bangla summary (Phase 1.3)
Product page ready: colour onujayi photo bodle jay, variant (colour/memory) select korle price ar stock bodlay, je combination nei sheta select korle shobcheye kachher real variant e chole jay. Power glasses e lens type (clear/blue cut/photochromic) ar eye power form ache; power thik na dile cart e add hoy na. Lens alada line hishebe cart e jay, tai stock hisab ulta-palta hoy na. Phone e warranty ar specs block ache. Vitest diye 42 ta test pass kore. Rx photo asholei upload hobe Phase 3 e.

## Phase 1.4 Cart, checkout, account, static pages (done 2026-12-03)

Also in this step: accessory photos are TEMPORARY Unsplash images (`data/seed/products.js`, map `stock`, host allowed in `next.config.mjs`). To replace: put the real image `url` on the product (DB in Phase 3). Real uploads will be written by the Node server to a VPS directory and served by Nginx at `/uploads/...` (Phase 5); the UI only reads `url`, so nothing else changes. Remove the `images.unsplash.com` remotePattern then. Photos not seen rendering in the sandbox (no internet); check them on the live site.

New:
- Cart: `components/cart/*` (drawer via portal, opened by the header bag button; `/cart`), `lib/store/cart-ui.js`, `lib/use-hydrated.js` (skeleton before localStorage is read).
- Checkout: `components/checkout/checkout-form.js`, `lib/checkout/{calculate,validate}.js`, `lib/data/locations.js` (64 districts, area is free text until Phase 3 adds upazilas).
- Orders (preview): `lib/store/orders-store.js` keeps orders in localStorage. `/order/success?o=LE-xxxx`, `/track-order` (order number AND phone must match), `/account` (lists orders on this device; sign in form is UI only).
- Wishlist: `lib/store/wishlist-store.js`, heart on cards (sibling of the link, not inside it) and product page, `/wishlist`.
- Pages: `/about`, `/contact`, `/policies/[delivery|returns|warranty|privacy|terms]` (copy in `lib/policies.js`, first draft). `sitemap.js`, `robots.js`, canonical on catalogue pages (filtered URLs point at the plain page).
- `siteConfig.ordersLive` and `onlinePaymentLive` are false: checkout shows a preview notice and disables "Pay online". Flip them in Phase 3.

PHASE 3 MUST REPLACE (all are stand-ins):
1. `lib/checkout/calculate.js` -> POST /api/checkout/calculate. The only place with shipping rules; server decides all money. Zone is `district === "Dhaka"` here, server needs real zones.
2. `lib/store/orders-store.js` -> POST /api/orders, guestAccessToken stored before gateway redirect, tracking endpoint with rate limit.
3. Account forms -> JWT cookie auth; wishlist -> server wishlist for signed in users; cart -> dual mode + merge.
4. `/wishlist` passes the whole catalogue to the client; use `GET /api/products?ids=`.
5. Rx photo upload (from 1.3) and expiry of flash prices.

Gotchas learned: Next 16 keeps the previous route mounted (hidden) when navigating, so Playwright locators must use `:visible`. Cart lines can differ only by lens/power (`extraKey`). Unknown `/product/x`, `/shop/x`, `/brand/x` return status 200 with `noindex` (notFound inside Suspense); only `/policies/x` is a true 404.

### Bangla summary (Phase 1.4)
Cart drawer (header-er bag e click korle), `/cart`, checkout form (BD phone validation, 64 district, COD), order success, track order (order number + phone dui ta milte hobe), account, wishlist (heart), about, contact, policies, sitemap ar robots ready. Order ekhono browser e save hoy (preview), asol backend Phase 3 e. Delivery charge ekhon ekta mock function theke ashe, server e jawar por oi function bad jabe. Accessories e Unsplash er temporary chhobi boshano, pore real upload dile shudhu `url` bodlabe.

## Phase 2 Vercel (done 2026-12-03)

Live: https://look-exclusive-front.vercel.app with `NEXT_PUBLIC_SITE_URL` set to that URL. Checked on the live site: sitemap lists 60 URLs on the vercel domain, robots.txt blocks cart/checkout/account/order/search/api, product canonical and og:image are correct.
Redesigned after client-side review: `/contact` (forest channel panel, WhatsApp composer `components/contact/whatsapp-form.js` that opens wa.me with the text, embedded map + directions) and `/account` (forest benefits panel + sign in / create account card with inline field errors, orders card with status chips). Product page Save button fixed (icon and label on one line).

Still to do on the live site (owner): look at accessory Unsplash photos and the map embed on a phone; when the real domain is bought, change `NEXT_PUBLIC_SITE_URL` again and redeploy. Do not put DB / payment / SMTP secrets into `NEXT_PUBLIC_*` variables in Phase 3 (those are public); keep them server-only.

### Bangla summary (Phase 2)
Site Vercel e live ache ar SITE_URL set howar por sitemap, robots, canonical shob live URL dhorche. Contact page notun kore banano (call/WhatsApp/Messenger/email, WhatsApp e message pathanor form, map), Account page o notun design (benefit panel + sign in card + orders list). Save button thik kora.

## Next step (Phase 3: backend inside Next)

Mongoose models, route handlers, pricingService (server decides all money), orders with stock decrement by variant signature, guest token, JWT httpOnly cookie, SSLCommerz IPN, coupons, flash sale, email, rate limiting, zod validation. Replace the stand-ins listed under Phase 1.4. Before starting: need MongoDB URI (Atlas or VPS) and decision on image upload dir.
