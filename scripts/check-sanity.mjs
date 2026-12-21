import assert from "node:assert/strict";
import { createClient } from "@sanity/client";

try {
  process.loadEnvFile(".env.local");
} catch {
  /* Hosting may provide environment variables. */
}
const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "cu3x3xgr",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2026-12-01",
  useCdn: false,
  perspective: "published",
});
const result = await client.fetch(`{
  "home":*[_id=="homePage"][0]{hero{title,"image":image.asset->url}},
  "settings":*[_id=="siteSettings"][0]{brandName},
  "products":*[_type=="productContent"]{productId}
}`);
assert.ok(result.home?.hero?.title, "A published homepage is required.");
assert.ok(
  result.home.hero.image?.startsWith("https://cdn.sanity.io/"),
  "Hero image must be available in Sanity.",
);
assert.ok(result.settings?.brandName, "Published site settings are required.");
assert.equal(
  result.products.length,
  4,
  "Expected four starter product descriptions.",
);
console.log(
  "Published Sanity homepage, settings, hero image and four product descriptions are readable without a secret token.",
);
