import Link from "next/link";
import { ArrowUpRight, Boxes, ClipboardList, Megaphone, Package, Repeat2, Users } from "lucide-react";
import { getCatalogue } from "../../../../lib/supabase/catalogue";
import { PageHeading, SetupNotice } from "../workspace-ui";

const sections = [
  { href: "/admin/orders", label: "Orders", description: "Review orders and their fulfilment status.", icon: ClipboardList },
  { href: "/admin/customers", label: "Customers", description: "See customer profiles and order history.", icon: Users },
  { href: "/admin/products", label: "Products", description: "Browse the current product catalogue.", icon: Package },
  { href: "/admin/inventory", label: "Inventory", description: "Check stock and the packing queue.", icon: Boxes },
  { href: "/admin/plans", label: "Monthly plans", description: "Manage repeat deliveries when plans go live.", icon: Repeat2 },
  { href: "/admin/meta-ads", label: "Meta ads", description: "Prepare Facebook and Instagram campaigns.", icon: Megaphone },
];

export default async function AdminPage() {
  const products = await getCatalogue();
  return <>
    <PageHeading eyebrow="STORE OVERVIEW" title="Your store overview." description="Everything your team needs, one page at a time." />
    <SetupNotice />
    <div className="admin-stats">
      <article><span>Published products</span><strong>{products.length}</strong><small>Current catalogue</small></article>
      <article><span>Real orders</span><strong>—</strong><small>Checkout integration pending</small></article>
      <article><span>Customers</span><strong>—</strong><small>Account integration pending</small></article>
      <article><span>Monthly plans</span><strong>—</strong><small>Plan engine pending</small></article>
    </div>
    <div className="admin-section-heading"><div><span className="admin-eyebrow">WORKSPACE</span><h2>Choose what to manage</h2></div></div>
    <div className="admin-route-grid">
      {sections.map(({ href, label, description, icon: Icon }) => <Link className="admin-route-card" href={href} key={href}>
        <span className="admin-route-icon"><Icon size={23} /></span><span><strong>{label}</strong><small>{description}</small></span><ArrowUpRight size={17} />
      </Link>)}
    </div>
    <section className="admin-panel admin-next-step"><div><span className="admin-eyebrow">WEBSITE CONTENT</span><h2>Keep the storefront fresh</h2><p>Edit homepage copy, product stories, FAQs and trust videos in Sanity.</p></div><a className="admin-button" href="/studio">Open content editor <ArrowUpRight size={16} /></a></section>
  </>;
}
