# Supabase connection

- Project: Mana Mart (`ddrcernctlciwieobupa`), PostgreSQL 17, eu-west-1.
- The local `.env.local` contains the project URL and publishable key and is ignored by Git. `.env.example` contains placeholders only.
- Configure the same two variables in Vercel and redeploy to use the hosted catalogue. No deployment-environment changes have been performed by this setup.
- No database password, secret key or personal access token is required in frontend code. Database migrations were applied through the connected Supabase plugin.

## Applied foundation

Seven RLS-protected tables: `products`, `product_variants`, `inventory`, `profiles`, `addresses`, `orders`, `order_items`. Checked-in migration versions match hosted migration history.

Four sample oils have 500 ml, one-litre and two-litre variants. Prices are stored as integer paise. Zero stock is a placeholder, not a manufacturing or inventory count. Real checkout must use server-controlled stock reservations and payment verification before any order is marked paid.

Public clients can read published products and their active variants. Customers can create/update their own profiles and manage only their own addresses. They can read their own server-created orders and order items, but cannot create orders directly, forge payment status or read inventory. No browser account is an administrator. Admin access must be implemented separately with trusted server-side authorization.

The server reads catalogue data with the publishable key and RLS; the 60-second cache contains public catalogue fields only. Authenticated clients are request-scoped. Account-route proxy plumbing refreshes sessions and uses private/no-store responses. Login screens and protected account/admin route implementations are still pending; the helpers do not grant access by themselves.

## Verification

`npm run check:supabase` performs live read-only catalogue checks and checks anonymous access denials. Its catalogue update probe targets a nonexistent ID, so it cannot change an existing product.

`supabase/tests/access-control.sql` creates transactional test fixtures for three customer identities, verifies ownership isolation, allowed profile/address operations, blocked ownership reassignment, blocked payment/order writes, unpublished product visibility and private inventory. It rolls back all fixtures and does not send signup emails. It is a plain SQL assertion suite for the management connection, not a pgTAP CLI test file.

Security advisors report no findings. Performance advisors reported only unused order-item indexes on this new database; these are retained for foreign-key/order lookups once traffic begins. [Advisor explanation](https://supabase.com/docs/guides/database/database-linter?lint=0005_unused_index).

## Still to connect

Customer-facing authentication, production site/redirect URLs and email delivery, real account/order flows, production admin authorization, inventory workflow, Razorpay, shipping, notifications and monthly-plan scheduling. Existing browser demo orders are never imported as real or paid orders. No sample customer identities or orders were stored in the database. The `/admin` preview has distinct management pages and shows no fabricated customer records or revenue. The `/packing` preview has a separate password and practice queue. Neither password grants database privileges. Strong server-side authorization with separate admin and packing permissions is required before displaying private records or changing orders and stock. No reviews or videos were fabricated.
