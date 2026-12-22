import Link from "next/link";
import { notFound } from "next/navigation";
import { getCatalogue } from "../../../../../../lib/supabase/catalogue";
import { PageHeading } from "../../../workspace-ui";
import ProductEditor from "./product-editor";

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const products = await getCatalogue();
  const product = products.find(item => item.id === id);
  if (!product) notFound();
  return <><PageHeading eyebrow="PRODUCT EDITOR" title={`Edit ${product.name}`} description="Prepare your product details and bottle prices." action={<Link className="admin-text-link" href="/admin/products">← All products</Link>} />
    <p className="admin-notice">This editor saves a draft in this browser only. It does not change public prices or product names. Use Website content for live photos and descriptions.</p>
    <ProductEditor product={product} />
  </>;
}
