# Editing Mana Mart

Open [Mana Mart Studio](https://mana-mart.vercel.app/studio) and sign in with the Sanity account that owns the Mana Mart project. The temporary `2026` admin-preview password is separate and does not sign you into Sanity.

1. Choose **Homepage**, **Site settings**, **Product descriptions & photos**, or **Trust videos**.
2. Edit the fields and images. Changes are drafts until published.
3. Use **Presentation** to preview before publishing once the server preview token is configured.
4. Click **Publish**. Published content updates through Sanity Live; normal content edits do not require a GitHub commit or Vercel rebuild.

## What is editable

- Homepage introduction, image, button wording and captions.
- Product-section headings, story text/points, monthly-plan marketing text, FAQs and closing message.
- Brand name, tagline, announcement and footer copy.
- Product descriptions, allergen notes and photography, linked by the Supabase product ID.
- Real manufacturing, packing and team clips, titles, captions, posters and optional English WebVTT subtitles. Publish a visible video to show the section; no placeholder footage is displayed.

For video, upload an optimized MP4/WebM or provide its direct HTTPS file URL. Social-media page URLs are not playable video files. Clips use tap-to-play controls and `preload="none"`; they do not autoplay. Keep videos short and compressed to control loading and bandwidth.

Names, prices, bottle sizes, inventory, order/customer records, payment status and the actual monthly discount are not editable through this CMS. They stay in Supabase or the commerce workflow. Updating marketing copy does not create an operational subscription or change checkout prices. New page layouts/features still require development.

## Technical setup

- Sanity project `cu3x3xgr`, dataset `production`, embedded Studio at `/studio`.
- Dataset is public deliberately: only approved website content belongs here. No customer data or secrets are stored in documents.
- Exact authorized origins: `http://localhost:5173`, `http://127.0.0.1:5173`, `https://mana-mart.vercel.app`, plus the pre-existing standalone-Studio localhost origin.
- Separate Next.js root layouts isolate Studio from storefront CSS. `/admin` remains the demo commerce dashboard, with a link to Studio.
- Local schema source: `sanity.config.ts`, `src/sanity/schema.ts`. Run `npm run sanity:typegen` after schema/query changes. Generated schema/types are committed.
- The local schema is deployed to Sanity. Re-register the externally hosted Studio after schema changes with `sanity deploy --external --url https://mana-mart.vercel.app/studio`, using a server-side deploy token or an authenticated local CLI. The Studio route includes Sanity's Dashboard bridge and permits framing by Sanity Dashboard.
- `npm run check:sanity` verifies published starter content without a token. `npm test` covers the storefront, admin login, Studio shell and draft access denials.
- Public identifiers have project defaults, so published-content integration works without new hosting variables.

## Private previews

`SANITY_API_READ_TOKEN` is a Viewer token stored only in local/hosting environment variables. It is not a public variable and is never committed. Separate local and production preview tokens expire on **21 March 2027**; replace them in the relevant environment before expiry. The production token is stored as a sensitive Vercel environment variable, not in Git.

`/api/draft-mode/enable` uses Sanity's preview-secret verification. No visitor can turn on draft mode by simply opening the route. Draft requests use a server-only token and `browserToken: false`. A short-lived server event relay refreshes the preview without giving the token to the browser. The Studio's own authenticated account handles content writes.

Publishing and published-content updates work without the preview token. Production preview access has been configured on Vercel using its separately labelled Viewer token. The two public Supabase connection variables are also configured in production, so the live catalogue reads Supabase rather than relying on the design-preview fallback. Redeploy after replacing environment variables.

The screenshot showed a Growth trial. This setup does not depend on scheduled publishing or paid editor roles; no paid upgrade or billing change was made.
