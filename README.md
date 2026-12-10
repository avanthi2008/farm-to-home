# Farm to Home Enterprises

Website for Farm to Home Enterprises, a banana leaf supplier in Theni District, Tamil Nadu. Visitors can browse banana leaf plates, meals leaf, and Single Side Banana Leaf in English or Tamil, then send an order or price enquiry on WhatsApp. There is no shop login and no online payment.

## Run it on your computer

1. Install [Node.js](https://nodejs.org/) (the version that includes npm).
2. Open a terminal in this project folder.
3. Install the project:

```bash
npm install
```

4. Start the local site:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Edit prices and products

Open `src/data/products.ts`.

Each product is one block in the `PRODUCTS` list. Inside it, `sizes` is the list of sizes. Every size has:

- `label` — the size shown on the button, such as `8"`
- `name` — the English (`en`) and Tamil (`ta`) name
- `price` — the price in rupees

Leave `price` as `null` to show “Contact for price”. To show a price, replace `null` with a number, for example `price: 250`.

To add a size, copy one size block, paste it beside the others, and change the label, names, and price. To change a product name or short description, edit the `name` and `shortDescription` lines in that same product block.

## Change the WhatsApp number

Open `src/config/site.ts` and change these three lines together. Keep the country code `91` and do not add spaces or a `+` inside `whatsappNumber`.

- `whatsappNumber` — full number used for WhatsApp links, for example `917639443344`
- `displayPhone` — the number people see, for example `7639443344`
- `telHref` — the tap-to-call link, for example `tel:+917639443344`

Two pieces of visible text also spell the number. Update them so the buttons match:

- `src/i18n/en.json` — `meta.contactDescription` and `contact.callNowBtn`
- `src/i18n/ta.json` — `meta.contactDescription` and `contact.callNowBtn`

## Change the site address

The live address is one value: `siteUrl` in `src/config/site.ts`. It is a placeholder (`https://your-site.vercel.app`) until you know the real Vercel address. After Vercel gives you a link, replace that placeholder with the link, save, commit, and push. The site uses this address for page links, the sitemap, and search previews.

## Deploy

This folder is ready to publish. GitHub stores the code. Vercel builds the site and gives you a public link.

1. Create a free account at [github.com](https://github.com) if you do not have one.
2. On GitHub, create a new empty repository. Do not add a README, a license, or a `.gitignore` there.
3. On your computer, in this project folder, connect that empty repository and upload the code. Replace the example address with the one GitHub shows for your new repository:

```bash
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git branch -M main
git push -u origin main
```

4. Create a free account at [vercel.com](https://vercel.com) and sign in with GitHub.
5. Click **Add New…** then **Project**, choose this repository, and click **Deploy**. Leave the framework as Next.js. You do not need to add any settings.
6. When the deploy finishes, copy the site address Vercel shows (it ends in `.vercel.app`).
7. Put that address in `siteUrl` in `src/config/site.ts`, then save and upload the change:

```bash
git add src/config/site.ts
git commit -m "Set the live site address."
git push
```

Vercel will publish the update on its own. Later changes work the same way: edit the files, commit, and push.
