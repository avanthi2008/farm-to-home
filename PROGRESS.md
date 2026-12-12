# Project Progress & TODOs — Farm to Home Enterprises

## Completed
- **Part A — Content Edits**:
  - Round banana leaf plate sizes `5"`, `6"`, `7"`, `8"`, `9"`, `10"`, `11"`, `12"`, `13"` exist in `src/data/products.ts`, the size chips (rendered from `product.sizes` in `ProductsCatalog.tsx` and the home page category cards), `src/i18n/en.json` (`allRoundSizesLabel`, meta descriptions), and `src/i18n/ta.json`.
  - Category is `"Single Side Banana Leaf"` (`"ஒற்றை பக்க வாழை இலை"`) everywhere: slug `/products/single-side-banana-leaf`, permanent redirects from legacy slugs (`/products/banana-leaf-sheets`, `/products/leaf-sheets`, `/products/sheets`, and non-locale variants) in `next.config.ts`, `LEGACY_CATEGORY_SLUGS` + `resolveCategorySlug` in `products.ts`, cart storage migration in `CartContext.tsx`, and all en/ta copy.
  - No `"Packs of 100"`, `"pack of 100"`, or `"100 per pack"` remains in `src/` or any site-facing file. (Note: `BUSINESS_DATA.txt` still lists "Pack quantity: 100 per pack" as source data — it is not rendered on the site.)
  - Quantity label reads only `"Estimated Quantity"` (`"மதிப்பிடப்பட்ட அளவு"`) in `products.quantity`, `cart.itemCountLabel`, and `wholesale.packsLabel` in both `en.json` and `ta.json`.
- **Part B — SEO & Performance** (done previously, verified again this session — nothing was missing):
  - Unique per-page `<title>` + meta description in English and Tamil for every route: home (via `[locale]/layout.tsx`), `/products`, all 5 `/products/[category]` pages (generated from product name + size list), `/wholesale`, `/about`, `/gallery`, `/contact`, `/cart` — all via `generateMetadata` + `dict.meta.*`.
  - Canonical URLs, `hreflang` (`en`, `ta`, `x-default`), Open Graph, and Twitter cards for every page via `buildPageMetadata` in `src/lib/seo.ts`. Cart page is `noIndex`.
  - `src/app/sitemap.ts` covers all static pages + all 5 category pages in both locales with `hreflang` alternates; `src/app/robots.ts` allows all, disallows `/en/cart` + `/ta/cart`, and references the sitemap.
  - JSON-LD: `Organization` + `LocalBusiness` (name, PostalAddress, telephone, openingHours, hasMap) rendered site-wide in `[locale]/layout.tsx`; `Product` + `ItemList` on products index and each category page; `BreadcrumbList` via the `Breadcrumbs` component on every subpage. No prices or pack sizes in any schema — only data present in `BUSINESS_DATA.txt`.
  - Breadcrumbs, semantic HTML (`header`/`main`/`footer`/`nav`, ARIA labels), descriptive localized alt text on all images, and internal links (nav, footer category list, related-category cards, CTAs).
  - Natural keyword coverage confirmed in `en.json`/`ta.json`: "banana leaf supplier in Theni", "banana leaf wholesale", "banana leaves for catering and hotels", "single side banana leaf", "banana leaf plates", "meals leaf", and Tamil terms (தேனி வாழை இலை விற்பனை, மொத்த வாழை இலை விற்பனை, கேட்டரிங் வாழை இலை, ஒற்றை பக்க வாழை இலை) — no stuffing.
  - Single site address: `siteConfig.siteUrl` in `src/config/site.ts` = `https://farm-to-home-six.vercel.app` (`NEXT_PUBLIC_SITE_URL` overrides).
  - Compressed `.webp` assets and bundled `@fontsource` fonts.
- **Deploy prep**:
  - `npm run build` (Next.js 16.5.1) completed with no errors or warnings (29 static pages).
  - `.gitignore` excludes `node_modules/`, `.next/`, and every `.env*` file.
  - Public site address is the single `siteUrl` in `src/config/site.ts` = `https://farm-to-home-six.vercel.app` (`NEXT_PUBLIC_SITE_URL` overrides).
- **Verification pass (this session)**:
  - Fixed all `src/data/products.ts` image paths from `.png` to `.webp` to match the actual files in `public/images/products/` (previously every product/category/gallery image 404'd; `/images/source/pamphlet.png` kept as `.png` since that file exists).
  - Address normalized to `Rajlakshmi Complex, Theni Main Road, Jakkampatty, Aunipatty, Theni District, Tamil Nadu` and hours `9:00 AM to 6:00 PM` in `src/config/site.ts` (`address`, `addressLocality`, `googleMapsUrl`, `workingHours`, `openingHoursSchema`) and `src/i18n/en.json` (`aboutDescription`, `contactDescription`, `contact.subtitle`). Contact page, Footer, home contact strip, About page, and WhatsApp config all read from `siteConfig`.
  - Note: `BUSINESS_DATA.txt` spells the village "Aundipatty"; the site uses "Aunipatty" per the latest instruction. Confirm which spelling is correct and update both if needed.

## Images / Fonts / Lighthouse pass (this session)
- **Fonts**: `src/app/layout.tsx` now imports only the needed fontsource subsets instead of every subset per weight — Playfair Display `latin` 600/700, Plus Jakarta Sans `latin` 400–700, Noto Sans Tamil `tamil` + `latin` 400–700. All fontsource `@font-face` rules keep `font-display: swap`. Build output confirms only latin/tamil woff2+woff files are emitted (28 media files; previously cyrillic/vietnamese/latin-ext were bundled too).
- **Images**:
  - `GALLERY_ITEMS["pamphlet-full"]` in `src/data/products.ts` now points to `/images/gallery/pamphlet-catalogue.webp` (verified pixel-identical to the old PNG). The 4 MB `public/images/source/pamphlet.png` was deleted; `public/images/source/` removed. Largest remaining file in `public/` is `pamphlet-catalogue.webp` at ~91 KB — nothing over 300 KB remains.
  - All `<Image>` usages already had correct `width`/`height` (or `fill` + `sizes`), lazy loading by default, and `priority` only on the two hero foliage images — no layout-shift changes were needed.
  - Gallery modal image `width`/`height` corrected to the catalogue's real aspect (950×1344).
- **Accessibility / Lighthouse fixes**:
  - `src/app/globals.css`: added `:focus-visible` outline (forest-mid on light backgrounds, gold-light on forest/forest-deep/dark sections) so keyboard focus is always visible.
  - `ProductsCatalog.tsx`: `role="tablist"` → `role="group"` (children were never tabs); size chips now expose `aria-pressed`; quantity input no longer uses `focus:outline-none`.
  - `CartClient.tsx` / `WholesaleForm.tsx`: removed `focus:outline-none` from all inputs/select/textarea so the global focus ring applies; quantity +/- buttons now use localized `dict.products.qtyDecrease` / `qtyIncrease` aria-labels (new keys added to `en.json` and `ta.json`, Tamil: "அளவைக் குறை" / "அளவை அதிகரி" — draft, covered by the Tamil review TODO).
  - `GalleryGrid.tsx`: card titles/captions changed from `h2`/`p` to `span` inside `<button>` (valid phrasing content); lightbox now closes on `Escape`, moves initial focus to the close button, and keeps `role="dialog"`/`aria-modal`.
- **Cleanup**: deleted stray `public/.next/` — a stale Next.js build output directory inside `public/` (from Dec 10) that would have been publicly deployed. Current build output remains in root `.next/` only.
- `npm run build` (Next.js 16.5.1) completed with no errors or warnings (29 static pages).

## Gallery reduced to catalogue only (this session)
- `GALLERY_ITEMS` in `src/data/products.ts` now contains only `pamphlet-full` (`/images/gallery/pamphlet-catalogue.webp`); the five plate/leaf gallery cards were removed.
- `GalleryGrid.tsx`: grid replaced with a centred `flex` layout and the single card capped at `max-w-md` so it stays centred and unstretched; lightbox unchanged (still opens on click, closes on backdrop click / Escape / close button).
- `src/app/[locale]/gallery/page.tsx`: OG image switched from `single-side-banana-leaf-lineup.webp` to `pamphlet-catalogue.webp`.
- `en.json` / `ta.json`: `meta.galleryTitle`, `meta.galleryDescription`, and `gallery.title` / `gallery.subtitle` reworded to refer only to the Farm to Home Enterprises product catalogue (no more "plates & leaves showcase" wording). Tamil strings remain draft (`TODO: REVIEW_TAMIL` applies).
- Deleted `public/images/products/single-side-banana-leaf-lineup.webp` — after the changes above it was referenced nowhere. All other `public/images/products/` files are still used (category cards, Products page OG image, About page, JSON-LD logo, cart fallback) and were kept.
- Homepage has no gallery preview (it never used `GALLERY_ITEMS`); sitemap and JSON-LD contain no gallery image references, so nothing else needed changes.
- `npm run build` (Next.js 16.5.1) completed with no errors (29 static pages).

## Live URL set (this session)
- `siteConfig.siteUrl` in `src/config/site.ts` updated from the `https://your-site.vercel.app` placeholder to `https://farm-to-home-six.vercel.app`.
- All SEO surfaces read this single value — no other code changes needed:
  - Canonical URLs + `hreflang` (`en`, `ta`, `x-default`) + Open Graph/Twitter `url` via `buildPageMetadata` (`src/lib/seo.ts`) and `metadataBase` in `src/app/layout.tsx`.
  - `src/app/sitemap.xml` (`sitemap.ts` → `getAbsoluteUrl`) and `src/app/robots.ts` (sitemap line) confirmed in build output: both emit `https://farm-to-home-six.vercel.app` URLs.
  - JSON-LD `Organization`/`LocalBusiness`/`Product`/`BreadcrumbList` in `src/components/JsonLd.tsx` use `siteConfig.siteUrl` / `getAbsoluteUrl`.
- `npm run build` (Next.js 16.5.1) completed with no errors or warnings (29 static pages).

## TODOs
1. **Replace Temporary Placeholder Product Images**:
   - `public/images/products/round-plate-5.webp`, `round-plate-6.webp`, `round-plate-7.webp` (new `5"`, `6"`, `7"` round plates) and `round-plate.webp`, `square-plate.webp`, `rectangle-plate.webp`, `meals-leaf.webp`, and `single-side-banana-leaf-*.webp` are currently cropped from `public/images/source/pamphlet.png` (deleted; recover from git history if needed). `single-side-banana-leaf-lineup.webp` was removed from `public/` when the gallery was reduced to the catalogue only.
   - Replace these temporary placeholder crops with real standalone product photographs when available.
2. **Native Tamil Translation Review**:
   - Review all draft Tamil copy in `src/i18n/ta.json` (`_reviewNotice`, `_needsReview: true`) and `src/data/products.ts` (`// TODO: REVIEW_TAMIL`), specifically:
     - `"ஒற்றை பக்க வாழை இலை"` (*Single Side Banana Leaf*)
     - `"மதிப்பிடப்பட்ட அளவு"` (*Estimated Quantity*)
     - `"மொத்த ஆர்டர்களுக்கு தொடர்பு கொள்ளவும்"` (*Contact for bulk orders*)
3. **Production Domain Configuration**: ~~Done~~ — `siteUrl` now points to `https://farm-to-home-six.vercel.app`; canonical, `hreflang`, OG, sitemap, robots, and JSON-LD all emit the live URL.
