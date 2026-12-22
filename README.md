# Best Buy Discounts — static Cloudflare Pages export

This source builds the landing page into static HTML with JavaScript for the FAQs. The three shopper photos are bundled locally. No Cloudflare Worker is required at runtime.

## Upload to GitHub

Back up the existing repository first. Replace its old source rather than uploading over it: GitHub uploads do not remove old files. Remove old Next.js folders/configuration, pnpm lock/workspace files, and the old root wrangler.json. Upload the CONTENTS of this zip at the repository root, with package.json at the top level. Do not upload the zip itself.

## Cloudflare Pages settings

- Framework preset: None
- Build command: npm run build
- Build output directory: dist/client
- Root directory: blank (repository root)
- Environment variable: NODE_VERSION = 22

Replace the old next-on-pages build command and .vercel/output/static directory. Do not use the generated dist/server worker or a Workers deploy command. Only dist/client is published.

## Local check

npm install
npm run build
python3 -m http.server 8000 --directory dist/client

Open http://localhost:8000 and check the page, photos, buttons and FAQs.

## Domain and analytics

Canonical and social URLs remain https://www.bestbuydiscounts.com. Change these in src/routes/index.tsx if the final domain differs. Vercel Analytics remains from the imported project; analytics delivery on Cloudflare has not been verified.

The static export was built and checked locally on desktop and phone. A live Cloudflare deployment has not been tested.
