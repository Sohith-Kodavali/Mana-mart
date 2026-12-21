import App from "../App";
import { getCatalogue } from "../lib/supabase/catalogue";

const currentYear = new Date().getFullYear();

export default async function HomePage() {
  const products = await getCatalogue();
  return <App currentYear={currentYear} products={products} />;
}
