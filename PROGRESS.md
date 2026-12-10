# Project Progress & TODOs — Farm to Home Enterprises

## Completed
- **Part A — Content Edits**:
  - Added round banana leaf plate sizes `5"`, `6"`, and `7"` alongside `8"`–`13"` in `src/data/products.ts` and size chips.
  - Renamed `"Banana Leaf Sheets"` / `"Leaf Sheets"` to `"Single Side Banana Leaf"` (`"ஒற்றை பக்க வாழை இலை"`) across `src/data/products.ts`, `src/i18n/en.json`, `src/i18n/ta.json`, headings, category URL (`/products/single-side-banana-leaf`), redirects from legacy slugs, cart migration, WhatsApp templates, image alt text, and site descriptions.
  - Removed all `"100 per pack"`, `"pack of 100"`, and `"(Packs of 100)"` mentions; quantity labels updated to `"Estimated Quantity"` (`"மதிப்பிடப்பட்ட அளவு"`).
- **Part B — SEO & Performance**:
  - Added unique per-page English/Tamil `<title>`, meta descriptions, canonical URLs, `hreflang` (`en`/`ta`/`x-default`), Open Graph, and Twitter tags via `src/lib/seo.ts`.
  - Added `src/app/sitemap.ts` (`/sitemap.xml`) covering all `/en` and `/ta` pages including all 5 category pages, and `src/app/robots.ts` (`/robots.txt`).
  - Added `LocalBusiness`, `Organization`, `Product` / `ItemList`, and `BreadcrumbList` JSON-LD schemas (with zero pack-size mentions).
  - Added accessible `Breadcrumbs` component and internal category links across pages and footer.
  - Converted product & gallery images to compressed `.webp` assets and bundled `@fontsource` fonts locally.
- **Deploy prep**:
  - `npm run build` (Next.js 16.5.1) completed with no errors or warnings (29 static pages).
  - `.gitignore` excludes `node_modules/`, `.next/`, and every `.env*` file.
  - The public site address is the single `siteUrl` value in `src/config/site.ts`. It is the placeholder `https://your-site.vercel.app` until the real Vercel address is known. If `NEXT_PUBLIC_SITE_URL` is set, that value is used instead.
  - Added `README.md` with the project description, local run steps, product and price edits, the WhatsApp number, and deploy steps.
  - Initialized git and created the first local commit. GitHub and Vercel sign-in were left for the owner.

## TODOs
1. **Replace Temporary Placeholder Product Images**:
   - `public/images/products/round-plate-5.webp`, `round-plate-6.webp`, `round-plate-7.webp` (new `5"`, `6"`, `7"` round plates) and `round-plate.webp`, `square-plate.webp`, `rectangle-plate.webp`, `meals-leaf.webp`, and `single-side-banana-leaf-*.webp` are currently cropped from `public/images/source/pamphlet.png`.
   - Replace these temporary placeholder crops with real standalone product photographs when available.
2. **Native Tamil Translation Review**:
   - Review all draft Tamil copy in `src/i18n/ta.json` (`_reviewNotice`, `_needsReview: true`) and `src/data/products.ts` (`// TODO: REVIEW_TAMIL`), specifically:
     - `"ஒற்றை பக்க வாழை இலை"` (*Single Side Banana Leaf*)
     - `"மதிப்பிடப்பட்ட அளவு"` (*Estimated Quantity*)
     - `"மொத்த ஆர்டர்களுக்கு தொடர்பு கொள்ளவும்"` (*Contact for bulk orders*)
3. **Production Domain Configuration**:
   - After Vercel shows the live address, replace the placeholder `siteUrl` in `src/config/site.ts` (or set `NEXT_PUBLIC_SITE_URL` to that same address) so canonical URLs, `hreflang`, `sitemap.xml`, `robots.txt`, and JSON-LD point to the live domain.
