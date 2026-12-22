import { Boxes } from "lucide-react";
import { EmptyState, PageHeading } from "../../../admin/workspace-ui";

export default function PackingInventoryPage() {
  return <><PageHeading eyebrow="PACKING TEAM" title="Stock view" description="The product quantities packers need for each order." />
    <section className="admin-panel"><div className="admin-panel-heading"><div><span className="admin-eyebrow">AVAILABLE BOTTLES</span><h2>Stock by size</h2></div><span className="admin-pill">Read-only preview</span></div>
      <div className="admin-table-wrap"><table><thead><tr><th>Product</th><th>Size</th><th>On hand</th><th>Reserved</th><th>Available</th></tr></thead></table></div>
      <EmptyState icon={Boxes} title="Live stock is not ready" description="The current database contains zero placeholders. Verified stock intake and packer permissions are needed before this page can show quantities." /></section></>;
}
