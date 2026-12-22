# Mana Mart: agreed short scope

1. Short hero, best sellers, all products, monthly plan, then a short trust/FAQ section.
2. Clear product photos, sizes, prices and delivery information.
3. Trust videos showing the actual manufacturing, packing and team. Use poster images, captions and tap-to-play controls. Do not autoplay audio or load all full video files on first visit. Keep purchase buttons easy to reach. Final clips will be supplied by the business.
4. Simple cart, clear totals, guest checkout and Razorpay integration.
5. Customer accounts, addresses, order history and reorder.
6. Monthly plans with reminders, skip, pause and cancellation.
7. Admin dashboard for products, stock, orders, plans and sales analytics.
8. Mobile layouts, skeleton loaders, accessible controls and loading/error/empty states.

## Management preview

The owner workspace now has separate pages for overview, orders, customers, products, inventory, monthly plans, analytics and website content. The packing workspace at `/packing` has only a packing queue and stock view, with its own signed preview session and password. Its practice queue does not change real orders. Owner and packing passwords are separate, but both are temporary preview gates, not production staff accounts.

Real orders, customer details and stock changes require verified checkout records and server-side authorization that keeps admin and packing permissions separate. Until then, those pages show honest empty states and do not expose customer data or fake revenue. Sanity remains the editor for storefront text, photos, FAQs and videos.

Product editor drafts under `/admin/products/[id]` save names, notes, badges, visibility choices and bottle prices in the current browser only. They are not published to Supabase or the storefront. Product photos, long descriptions and allergen notes are still edited in Sanity. Live catalogue writes need a stronger admin credential and server-only Supabase access before they can be enabled.

The packing queue links to individual sample order detail screens with recipient, contact, address, item, payment, courier and tracking fields. All customer data remains unfilled until verified orders exist. Checklists are practice-only.

`/admin/meta-ads` includes connection requirements and local campaign drafts. No campaigns are created, published or billed through the website. A later Meta integration needs the business assets, approved API permissions, tracking and a final budget review before launch.

Build sequence: Supabase foundation, redesigned customer/admin screens, then verified payments, delivery and notifications. These are planned features; database tables alone do not make the corresponding UI live. The existing checkout remains a browser-local demo until real checkout is implemented.
