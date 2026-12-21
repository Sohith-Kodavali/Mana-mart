import assert from "node:assert/strict";
import { createClient } from "@supabase/supabase-js";

try {
  process.loadEnvFile(".env.local");
} catch {
  /* CI can provide environment variables. */
}
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
assert.ok(url && key, "Set the Supabase URL and publishable key.");
const client = createClient(url, key, {
  auth: { persistSession: false, autoRefreshToken: false },
  global: {
    fetch: (input, init) =>
      fetch(input, { ...init, signal: AbortSignal.timeout(15000) }),
  },
});
const { data, error } = await client
  .from("products")
  .select("id,product_variants(volume_ml,price_paise)")
  .order("sort_order");
assert.equal(error, null, "Public catalogue must be readable.");
assert.ok(data.length > 0, "Expected sample catalogue.");
assert.ok(
  data.every((product) =>
    product.product_variants.some((variant) => variant.volume_ml === 1000),
  ),
  "Each displayed oil needs an active one-litre variant.",
);
console.log(
  `Public catalogue: ${data.length} products, ${data.reduce((n, product) => n + product.product_variants.length, 0)} variants.`,
);
for (const table of [
  "profiles",
  "addresses",
  "inventory",
  "orders",
  "order_items",
]) {
  const { error: denied } = await client.from(table).select("*").limit(1);
  assert.equal(
    denied?.code,
    "42501",
    `${table} must not be publicly readable.`,
  );
}
// A nonexistent ID prevents a mutation even if permissions were accidentally loosened.
const { error: denied } = await client
  .from("products")
  .update({ name: "permission probe" })
  .eq("id", "permission-probe-does-not-exist");
assert.equal(denied?.code, "42501", "Public catalogue updates must be denied.");
console.log(
  "Anonymous private-data access and catalogue edits correctly denied.",
);
