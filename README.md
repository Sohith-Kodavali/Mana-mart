# Mana Mart — oil store prototype

English-only React + TypeScript + Vite storefront. The selected design is Quiet Botanical: pale sage, warm ivory, olive and amber, with a serif headline system. Alternative visual studies are available at `/design-directions.html`.

## Run

```sh
npm install
npm run dev -- --host 127.0.0.1
```

Open http://127.0.0.1:5173. Use `npm run build` for production output in `dist`, `npm run lint` for linting and `npx playwright test` for end-to-end checks. The test configuration uses installed Microsoft Edge. Screenshots are saved to `screenshots/`.

## Deploy the prototype

Import `Sohith-Kodavali/Mana-mart` into your hosting provider. This is a Vite project: install with `npm ci`, build with `npm run build`, and publish the `dist` directory. No environment variables or external integrations are required for this prototype. Use a hosting Node.js version that satisfies the installed Vite release (Node 22.12+ or Node 24 is suitable).

## Store features

- Four illustrative products: groundnut ₹449, sesame ₹599, coconut ₹549, sunflower ₹399 per litre.
- 500 ml, 1 litre and 2 litre variants, product details and allergen notes.
- One-time and monthly purchase options; demo monthly discount of 5%.
- Persistent cart, quantities, removal and complimentary shipping threshold of ₹999 (₹60 below threshold).
- Guest demo checkout with validation, regional pincode-prefix check and explicit demo-plan consent.
- Demo confirmation, browser-local order history, reorder and history clearing.
- Mobile navigation, responsive cards and checkout, dialog focus containment, Escape dismissal, keyboard focus states and reduced-motion support.

## Prototype boundaries

No Razorpay, Supabase, login, courier, real billing or automatic renewals. Orders are local to the browser and contain only the entered name, selected products and totals. Address, email and phone are not retained. Use fictional data. Prices, product claims, packaging and planned subscription benefits are illustrative. Pincode prefixes approximate the launch region and are not courier serviceability checks. The display name is Mana Mart. The project identifier uses the supplied spelling, MENEMART (menemart). The logo remains a placeholder.

Production will need server-authoritative prices, stock reservations, payment verification and webhook handling, customer authentication and row-level access controls, real courier coverage, subscription scheduling, approved product/label content and policy pages.

## Design assets and research

The hero was created with the built-in imagegen tool and saved to `public/images/hero.webp`. Product bottle illustrations are native CSS and remain easy to rebrand. No competitor images were copied. Google Fonts supplies DM Sans and Manrope, with system font fallbacks.

Final image prompt: “Premium editorial still life of three elegant tall clear amber cooking oil glass bottles with dark olive green caps and minimal warm ivory paper labels with tiny generic botanical line art, no readable text or brand. Natural golden oil, pale travertine blocks, raw peanuts and sesame in a shallow ceramic dish, leafy branch, pale sage plaster wall, warm cream linen, soft sunlight and botanical shadows. Quiet luxurious natural Indian pantry mood, authentic glass reflections, landscape 3:2 composition, no people or watermark.”

Sample prices were informed by market ranges, not intended as business pricing: https://www.tatasimplybetter.com/collections/cold-pressed-oil-1litre and https://gramiyaa.com/shop.
