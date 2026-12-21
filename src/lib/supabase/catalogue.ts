import "server-only";
import { createClient } from "@supabase/supabase-js";
import { demoProducts, type Product } from "../products";
import type { Database } from "./database.types";

export async function getCatalogue(): Promise<Product[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url && !key) return demoProducts;
  if (!url || !key)
    throw new Error("Both Supabase environment variables are required.");

  // Public catalogue only: no session, secret key, or customer data in this cache.
  const client = createClient<Database>(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
    global: {
      fetch: (input, init) =>
        fetch(input, {
          ...init,
          next: { revalidate: 60 },
          signal: AbortSignal.timeout(10000),
        }),
    },
  });
  const { data, error } = await client
    .from("products")
    .select(
      "id,name,note,color,seed,tag,product_variants(volume_ml,price_paise)",
    )
    .eq("published", true)
    .order("sort_order");
  if (error) {
    console.error("Catalogue load failed:", error.code);
    throw new Error("The product catalogue is temporarily unavailable.");
  }
  return data.flatMap((product) => {
    const variants = product.product_variants
      .map((variant) => ({
        size: variant.volume_ml / 1000,
        price: variant.price_paise / 100,
      }))
      .sort((a, b) => a.size - b.size);
    const litre = variants.find((variant) => variant.size === 1);
    if (!litre) return [];
    return [
      {
        id: product.id,
        name: product.name,
        note: product.note,
        color: product.color,
        seed: product.seed,
        tag: product.tag,
        price: litre.price,
        variants,
      },
    ];
  });
}
