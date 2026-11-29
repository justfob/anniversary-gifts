# Anniversary Gifts

An SEO-friendly wedding anniversary gift guide site built with Astro. Visitors can browse gifts by anniversary year or by traditional gift material. Featured years have a complete guide with 18 curated gift ideas, detailed buying advice, FAQs and structured data.

## Features

- 60 anniversary years, browsable by year and by material
- 26 complete in-depth guides (years 1–22, 25, 35, 45, 55), each with 18 gifts and around 500 words per gift
- Original 400x400 SVG illustrations, white background
- Category filters, quick index, buying guides and FAQ sections
- SEO schema: Article, FAQPage and ItemList
- Static build ready for Cloudflare Pages or any static host

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The static site is generated in `dist/`.

## Content structure

- `src/data/years.ts` — anniversary years and materials
- `src/data/materials.ts` — gift material pages
- `src/data/giftsN.ts` — gift data for each complete guide
- `src/pages/anniversaries/` — complete guide pages and dynamic year pages
- `scripts/build-pages.mjs` — page generator from template
- `scripts/generate-images-materials.mjs` — SVG illustration generator

## Deployment

Deploy the `dist/` directory to Cloudflare Pages (build command `npm run build`, output directory `dist`).
