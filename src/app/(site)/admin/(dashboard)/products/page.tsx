import { getCatalogue } from "../../../../../lib/supabase/catalogue";
import { PageHeading } from "../../workspace-ui";

export default async function ProductsPage() {
  const products = await getCatalogue();
  return <><PageHeading eyebrow="YOUR SHELF" title="Products" description="The current published catalogue and bottle sizes." action={<span className="admin-pill">Read-only preview</span>} />
    <section className="admin-panel"><div className="admin-panel-heading"><div><span className="admin-eyebrow">CATALOGUE</span><h2>Product catalogue</h2></div><span className="admin-muted">{products.length} products</span></div>
      <div className="admin-table-wrap"><table><thead><tr><th>Product</th><th>Price / litre</th><th>Available sizes</th><th>Source</th></tr></thead><tbody>{products.map(product => <tr key={product.id}><td><strong>{product.name}</strong><small className="admin-table-note">{product.note}</small></td><td>₹{product.price.toLocaleString("en-IN")}</td><td>{product.variants.map(v => `${v.size * 1000} ml`).join(" · ")}</td><td><span className="admin-status">Published</span></td></tr>)}</tbody></table></div>
    </section><p className="admin-hint">Product photos and descriptions are edited in Website content. Prices and variants will be managed here after secure product editing is connected.</p></>;
}
