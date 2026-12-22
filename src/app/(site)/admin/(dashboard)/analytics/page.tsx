import { ChartNoAxesCombined } from "lucide-react";
import { EmptyState, PageHeading, SetupNotice } from "../../workspace-ui";

export default function AnalyticsPage() {
  return <><PageHeading eyebrow="PERFORMANCE" title="Analytics" description="Track sales, customers, repeat purchases and top products." /><SetupNotice />
    <div className="admin-stats"><article><span>Revenue</span><strong>—</strong><small>Verified payments only</small></article><article><span>Orders</span><strong>—</strong><small>Real orders only</small></article><article><span>Repeat customers</span><strong>—</strong><small>Accounts pending</small></article><article><span>Average order</span><strong>—</strong><small>Payments pending</small></article></div>
    <section className="admin-panel"><div className="admin-panel-heading"><div><span className="admin-eyebrow">SALES TREND</span><h2>Store performance</h2></div></div><EmptyState icon={ChartNoAxesCombined} title="Analytics starts with real orders" description="We will show actual trends after payment verification and order records are live. No sample revenue is mixed into business metrics." /></section></>;
}
