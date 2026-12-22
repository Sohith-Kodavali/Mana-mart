import { Boxes } from "lucide-react";
import { EmptyState, PageHeading, SectionLink } from "../../workspace-ui";

export default function InventoryPage() {
  return <><PageHeading eyebrow="STOCK CONTROL" title="Inventory" description="Stock levels, reserved bottles and replenishment will live here." action={<SectionLink href="/packing">Open packing workspace</SectionLink>} />
    <section className="admin-panel"><div className="admin-panel-heading"><div><span className="admin-eyebrow">STOCK LEDGER</span><h2>Bottle inventory</h2></div><span className="admin-pill">Awaiting live stock</span></div>
      <div className="admin-table-wrap"><table><thead><tr><th>Product / size</th><th>On hand</th><th>Reserved</th><th>Available</th><th>Updated</th></tr></thead></table></div>
      <EmptyState icon={Boxes} title="Stock counts are not connected" description="The database has placeholder zero quantities. We will show verified counts here after stock intake and staff permissions are set up." /></section></>;
}
