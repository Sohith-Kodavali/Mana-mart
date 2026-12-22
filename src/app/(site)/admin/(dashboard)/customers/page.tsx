import { Users } from "lucide-react";
import { EmptyState, PageHeading, SetupNotice } from "../../workspace-ui";

export default function CustomersPage() {
  return <><PageHeading eyebrow="YOUR COMMUNITY" title="Customers" description="Find customer profiles, contact details and buying history in one place." /><SetupNotice />
    <section className="admin-panel"><div className="admin-panel-heading"><div><span className="admin-eyebrow">CUSTOMER DIRECTORY</span><h2>Customer details</h2></div><span className="admin-pill">Private</span></div>
      <div className="admin-table-wrap"><table><thead><tr><th>Name</th><th>Email / phone</th><th>Orders</th><th>Last order</th><th>Total spent</th></tr></thead></table></div>
      <EmptyState icon={Users} title="No customer records connected" description="Customer details stay private until account sign-in and role-based staff access are ready. Browser demo orders do not create customer records." /></section></>;
}
