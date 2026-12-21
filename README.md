# Mana Mart — oil store prototype

English-only Next.js App Router + React + TypeScript storefront. The selected design is Quiet Botanical: pale sage, warm ivory, olive and amber, with a serif headline system. Alternative visual studies are available at `/design-directions.html`.

## Run

```sh
npm install
npm run dev -- --hostname 127.0.0.1
```

Open http://127.0.0.1:5173. Use `npm run build` followed by `npm start` for production, and `npm run lint` and `npm run typecheck` for static checks. After building, stop any running server and run `npm test` for end-to-end checks against the production server. The test configuration uses installed Microsoft Edge. Screenshots are saved to `screenshots/`.

## Deploy the prototype

Import `Sohith-Kodavali/Mana-mart` into Vercel. Choose the Next.js framework, install with `npm ci`, and build with `npm run build`. Keep the standard Next.js output (`.next`); do not select `dist`. The checked-in `vercel.json` sets these values, including overriding an earlier Vite preset. Node.js 24 is suitable. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in the hosting environment before building to connect the catalogue. See `.env.example`; actual values belong in ignored `.env.local` locally, never Git. Other hosts must support a Next.js server, rather than uploading the build as static files.

## Framework choice

The storefront migrated from Vite to Next.js for pre-rendered content, page metadata, responsive image optimization and a place for future server-side payment endpoints. The catalogue now reads published products and active bottle variants from Supabase, with a 60-second public-data cache. Cart and demo order history remain browser-local. Without either Supabase environment variable, design previews use the sample catalogue. Partial configuration or database errors show an error state instead of silently substituting prices. Session and account records are never placed in the public catalogue cache.

## Supabase foundation

Seven tables cover products, bottle variants, private inventory, profiles, addresses, orders and order items. RLS and explicit grants protect each table. Customers can access only their own profiles, addresses and order history; prices, inventory and order/payment writes remain server-only. The current four oils and twelve variants are sample data. No actual stock or real orders have been entered.

Browser/server auth client helpers and account-route session refresh plumbing are prepared. A password-gated admin preview is available at `/admin` (temporary password `2026`), with catalogue browsing and clearly labelled sample analytics/orders. It grants no Supabase admin privileges and cannot modify real records. Customer sign-in screens, checkout persistence, production admin authorization/editing, payments, shipping and monthly-plan execution are not implemented. See [setup and checks](docs/supabase-setup.md) and the [short website scope, including trust videos](docs/website-scope.md).

The admin preview checks its password in a Server Action and uses a signed, two-hour HttpOnly session cookie. `postinstall`/`prebuild` generate an ignored server-only signing key so deployments need no extra variables for this preview. Optional server-only `ADMIN_PREVIEW_PASSWORD` and `ADMIN_SESSION_SECRET` override the defaults. The shared preview password is intentionally temporary; real customer/admin access will use individual accounts and trusted roles.

Run `npm run check:supabase` to verify the live public catalogue and anonymous access restrictions. Transactional customer-isolation checks live in `supabase/tests/access-control.sql`; they run through the management connection and roll back all fixtures.

Documented commerce examples include [Ruggable](https://vercel.com/customers/how-ruggable-saw-more-organic-clicks-by-optimizing-their-frontend), [Sonos](https://vercel.com/customers/how-sonos-amplified-their-devex) and [Cozey](https://vercel.com/customers/how-cozey-turns-its-operators-into-software-builders-on-vercel). Their case studies describe Next.js on Vercel. Vite is also valid commerce tooling: [Shopify documented using it for Hydrogen](https://shopify.engineering/developer-experience-with-hydrogen-and-vite). Vercel is hosting; Next.js is the application framework; Vite is build tooling. This choice fits the planned custom store and does not by itself implement production commerce or guarantee search rankings.

## Website content editor

Sanity Studio is embedded at `/studio` and uses Sanity account login. Editable content includes homepage sections, brand/footer copy, product marketing/photos and trust videos. Commerce data remains in Supabase. Six starter content documents and the existing hero image have been added to project `cu3x3xgr` / dataset `production`. See the [short editor guide](docs/sanity-editor.md).

Run `npm run check:sanity` for published-content checks and `npm run sanity:typegen` after editing CMS schemas/queries. Private draft previews require a server-only `SANITY_API_READ_TOKEN`; published-content editing and updates do not. Do not prefix that token with `NEXT_PUBLIC_` or store it in Sanity documents.

## Store features

- Four illustrative products: groundnut ₹449, sesame ₹599, coconut ₹549, sunflower ₹399 per litre.
- 500 ml, 1 litre and 2 litre variants, product details and allergen notes.
- One-time and monthly purchase options; demo monthly discount of 5%.
- Persistent cart, quantities, removal and complimentary shipping threshold of ₹999 (₹60 below threshold).
- Guest demo checkout with validation, regional pincode-prefix check and explicit demo-plan consent.
- Demo confirmation, browser-local order history, reorder and history clearing.
- Mobile navigation, responsive cards and checkout, dialog focus containment, Escape dismissal, keyboard focus states and reduced-motion support.

## Prototype boundaries

No Razorpay, customer login UI, courier, real billing or automatic renewals. Supabase currently supplies the sample catalogue. Demo orders remain local to the browser and contain only the entered name, selected products and totals. The demo checkout does not retain address, email or phone. Use fictional data. Prices, product claims, packaging and planned subscription benefits are illustrative. Pincode prefixes approximate the launch region and are not courier serviceability checks. The display name is Mana Mart. The project identifier uses the supplied spelling, MENEMART (menemart). The logo remains a placeholder.

Production will need server-authoritative prices, stock reservations, payment verification and webhook handling, customer authentication and row-level access controls, real courier coverage, subscription scheduling, approved product/label content and policy pages.

## Design assets and research

The hero was created with the built-in imagegen tool and saved to `public/images/hero.webp`. Product bottle illustrations are native CSS and remain easy to rebrand. No competitor images were copied. Google Fonts supplies DM Sans and Manrope, with system font fallbacks.

Final image prompt: “Premium editorial still life of three elegant tall clear amber cooking oil glass bottles with dark olive green caps and minimal warm ivory paper labels with tiny generic botanical line art, no readable text or brand. Natural golden oil, pale travertine blocks, raw peanuts and sesame in a shallow ceramic dish, leafy branch, pale sage plaster wall, warm cream linen, soft sunlight and botanical shadows. Quiet luxurious natural Indian pantry mood, authentic glass reflections, landscape 3:2 composition, no people or watermark.”

Sample prices were informed by market ranges, not intended as business pricing: https://www.tatasimplybetter.com/collections/cold-pressed-oil-1litre and https://gramiyaa.com/shop.
