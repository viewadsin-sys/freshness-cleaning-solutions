# Freshness Cleaning Solutions – Website Redesign Concept

A premium single-page website redesign demo for **Freshness Cleaning Solutions**, a cleaning company in London. This is a demonstration concept created by **VIEWADS – Ideas. Marketing. Growth.**

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4
- Lucide React icons
- Figtree font, self-hosted with `@fontsource-variable/figtree`
- No Next.js

## Run locally

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check and build to dist/
npm run preview  # preview the production build
```

## Deploy to GitHub Pages

Pushing to `main` runs the workflow in `.github/workflows/deploy.yml`. It builds the site and publishes `dist/` to GitHub Pages.

The demo is published at <https://viewadsin-sys.github.io/freshness-cleaning-solutions/>.

The build uses a relative base (`base: './'` in `vite.config.ts`), and images are loaded through the `asset()` helper in `src/lib/ui.ts`. This lets the site work at a domain root and in a subfolder such as the GitHub Pages project URL.

## Sections

Header and mobile menu · Hero · About Us · Cleaning Services · Airbnb and short-term rental cleaning · Why Choose Us · How It Works · Customer Reviews · Service Areas · Green CTA · Contact and quote form · Footer with Privacy Policy and Terms and Conditions dialogs.

## Content and data notes

- **Company details, services, service area and reviews** come from the existing website, <https://freshnesscleaningsolutions.co.uk/>. The review text is genuine Google review content as published there and must not be edited or replaced with invented reviews.
- **Service area:** the existing website publishes only **London** as its service area, so no other locations are claimed.
- **Logo:** the genuine existing logo is used in the header, footer and favicon.
- **Offer:** the existing "25% off your first clean" promotion was left out because it could not be verified as still active.
- **Enquiry form:** the form validates input in the browser, shows a confirmation state and offers click-to-call and a pre-filled email link. It has no backend and does not send or store data. The page marks it as a demo.
- **No invented claims:** no staff numbers, awards, qualifications, insurance or certification claims were added.
- **SEO URLs:** the canonical, Open Graph and structured-data URLs in `index.html` point to the GitHub Pages demo URL (`https://viewadsin-sys.github.io/freshness-cleaning-solutions/`). Update them to the live domain at launch.

## Images

- Interior photography: Unsplash (hero and domestic/deep cleaning images).
- Service scenes: generated for this concept (about, commercial, end of tenancy, after builders, oven, Airbnb).
- All images are resized and converted to WebP in `public/images/`.
