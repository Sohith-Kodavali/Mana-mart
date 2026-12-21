import App from "../../App";
import { getCatalogue } from "../../lib/supabase/catalogue";
import { getWebsiteData } from "../../sanity/content";

const currentYear = new Date().getFullYear();

export default async function HomePage() {
  const products = await getCatalogue();
  const website = await getWebsiteData(products);
  return (
    <App
      currentYear={currentYear}
      products={website.products}
      content={website.content}
    />
  );
}
