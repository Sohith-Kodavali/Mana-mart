export type Product = {
  id: string;
  name: string;
  note: string;
  price: number;
  color: string;
  seed: string;
  tag: string;
  variants: { size: number; price: number }[];
  description?: string;
  allergenNote?: string;
  imageUrl?: string;
  imageAlt?: string;
};

// Used only when Supabase environment variables are absent in a design preview.
export const demoProducts: Product[] = [
  {
    id: "groundnut",
    name: "Groundnut oil",
    note: "Nutty, familiar & made for everyday cooking.",
    price: 449,
    color: "#c6a267",
    seed: "GROUNDNUT",
    tag: "THE EVERYDAY FAVOURITE",
  },
  {
    id: "sesame",
    name: "Sesame oil",
    note: "Rich, aromatic & a little taste of tradition.",
    price: 599,
    color: "#b6a174",
    seed: "SESAME",
    tag: "ROOTED IN TRADITION",
  },
  {
    id: "coconut",
    name: "Coconut oil",
    note: "Light, mellow & beautifully versatile.",
    price: 549,
    color: "#b7bd9d",
    seed: "COCONUT",
    tag: "A PANTRY ESSENTIAL",
  },
  {
    id: "sunflower",
    name: "Sunflower oil",
    note: "A delicate flavour for your daily favourites.",
    price: 399,
    color: "#dbbc70",
    seed: "SUNFLOWER",
    tag: "LIGHT & LOVELY",
  },
].map((product) => ({
  ...product,
  variants: [0.5, 1, 2].map((size) => ({
    size,
    price: Math.round(product.price * size),
  })),
}));

export function productPrice(product: Product, size: number, monthly: boolean) {
  const variant = product.variants.find((variant) => variant.size === size);
  if (!variant) throw new Error("This bottle size is unavailable.");
  return Math.round(variant.price * (monthly ? 0.95 : 1));
}
