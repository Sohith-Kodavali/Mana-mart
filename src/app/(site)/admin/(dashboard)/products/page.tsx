import Link from "next/link";
import { getCatalogue } from "../../../../../lib/supabase/catalogue";
import { PageHeading } from "../../workspace-ui";

export default async function ProductsPage() {
  const products = await getCatalogue();
  return <><PageHeading eyebrow="YOUR SHELF" title="Products" description="Review your catalogue and prepare product changes." action={<span className="admin-pill">Product drafts</span>} />
    <section className="admin-panel"><div className="admin-panel-heading"><div><span className="admin-eyebrow">CATALOGUE</span><h2>Product catalogue</h2></div><span className="admin-muted">{products.length} products</span></div>
      <div className="admin-table-wrap"><table><thead><tr><th>Product</th><th>Price / litre</th><th>Available sizes</th><th>Status</th><th></th></tr></thead><tbody>{products.map(product => <tr key={product.id}><td><strong>{product.name}</strong><small className="admin-table-note">{product.note}</small></td><td>₹{product.price.toLocaleString("en-IN")}</td><td>{product.variants.map(v => `${v.size * 1000} ml`).join(" · ")}</td><td><span className="admin-status">Published</span></td><td><Link className="admin-text-link" href={`/admin/products/${product.id}`}>Edit product</Link></td></tr>)}</tbody></table></div>
    </section><p className="admin-hint">Drafts saved in the editor stay on this browser. Product photos and descriptions are edited in Sanity. Live names and prices will need a secure Supabase publishing connection.</p></>;
}
