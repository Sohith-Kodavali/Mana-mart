import { Repeat2 } from "lucide-react";
import { EmptyState, PageHeading } from "../../workspace-ui";

export default function PlansPage() {
  return <><PageHeading eyebrow="REPEAT DELIVERY" title="Monthly plans" description="See active plans, next deliveries, skips and pauses." />
    <section className="admin-panel"><div className="admin-panel-heading"><div><span className="admin-eyebrow">SUBSCRIPTIONS</span><h2>Customer plans</h2></div><span className="admin-pill">Planned</span></div>
      <div className="admin-table-wrap"><table><thead><tr><th>Customer</th><th>Products</th><th>Frequency</th><th>Next delivery</th><th>Status</th></tr></thead></table></div>
      <EmptyState icon={Repeat2} title="No plans yet" description="The storefront currently demonstrates the monthly offer. Automatic renewals and plan controls need the payment and scheduling integration." /></section></>;
}
