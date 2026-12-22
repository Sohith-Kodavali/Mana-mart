import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeading } from "../../../../admin/workspace-ui";
import { packingDemoOrders } from "../../packing-demo-data";
import PackingChecklist from "./packing-checklist";

function Detail({ label, value }: { label: string; value: string }) {
  return <div className="admin-detail-row"><dt>{label}</dt><dd>{value}</dd></div>;
}

export default async function PackingOrderDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const order = packingDemoOrders.find(item => item.id === id);
  if (!order) notFound();
  return <><PageHeading eyebrow="PACKING ORDER · PRACTICE" title={order.id} description="All information needed to pick, pack and hand off an order." action={<Link className="admin-text-link" href="/packing">← Packing queue</Link>} />
    <p className="admin-notice">This is a sample order with no real customer. The fields below show the full layout that will be populated by verified checkout orders.</p>
    <div className="admin-detail-grid">
      <section className="admin-panel"><span className="admin-eyebrow">CUSTOMER & DELIVERY</span><h2>Recipient details</h2><dl><Detail label="Customer name" value="Available with a real order" /><Detail label="Mobile number" value="Available with a real order" /><Detail label="Email" value="Available if provided at checkout" /><Detail label="Address line 1" value="Available with a real order" /><Detail label="Address line 2" value="Available if provided" /><Detail label="City / district" value="Available with a real order" /><Detail label="State" value="Andhra Pradesh or Telangana" /><Detail label="PIN code" value="Available with a real order" /><Detail label="Delivery instructions" value="Available if provided" /></dl></section>
      <section className="admin-panel"><span className="admin-eyebrow">ORDER & PAYMENT</span><h2>Order summary</h2><dl><Detail label="Order number" value={order.id} /><Detail label="Placed on" value="Sample order" /><Detail label="Payment method" value="Available with verified payment" /><Detail label="Payment status" value="Not a real payment" /><Detail label="Order total" value="Available with a real order" /><Detail label="Fulfilment status" value="Practice queue" /><Detail label="Courier" value="Assigned after shipping integration" /><Detail label="Tracking number" value="Assigned after shipping integration" /></dl></section>
    </div>
    <section className="admin-panel"><span className="admin-eyebrow">PICK LIST</span><h2>Products to pack</h2><div className="admin-table-wrap"><table><thead><tr><th>Product</th><th>Bottle size</th><th>Quantity</th><th>Check</th></tr></thead><tbody><tr><td>{order.item}</td><td>{order.size}</td><td>{order.quantity}</td><td>Confirm label and seal</td></tr></tbody></table></div></section>
    <PackingChecklist />
  </>;
}
