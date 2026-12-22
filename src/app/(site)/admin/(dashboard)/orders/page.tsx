import { ClipboardList } from "lucide-react";
import { EmptyState, PageHeading, SetupNotice } from "../../workspace-ui";

export default function OrdersPage() {
  return <><PageHeading eyebrow="FULFILMENT" title="Orders" description="Review payments, prepare shipments and follow each order through delivery." /><SetupNotice />
    <div className="admin-tabs" aria-label="Order status"><span className="is-active">All orders</span><span>Awaiting payment</span><span>To pack</span><span>Shipped</span></div>
    <section className="admin-panel"><div className="admin-panel-heading"><div><span className="admin-eyebrow">ORDER LIST</span><h2>All orders</h2></div><span className="admin-pill">0 connected orders</span></div>
      <div className="admin-table-wrap"><table><thead><tr><th>Order</th><th>Customer</th><th>Date</th><th>Items</th><th>Total</th><th>Payment</th><th>Fulfilment</th></tr></thead></table></div>
      <EmptyState icon={ClipboardList} title="Orders will appear here" description="Real orders will be shown once checkout, payment verification and admin access are connected." /></section></>;
}
