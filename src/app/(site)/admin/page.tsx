import Link from "next/link";
import {
  Leaf,
  LayoutDashboard,
  ShoppingBag,
  Package,
  Repeat2,
  Film,
  ExternalLink,
  LogOut,
  ArrowUpRight,
  Users,
  IndianRupee,
} from "lucide-react";
import { requireAdminPreview } from "../../../lib/admin/session";
import { getCatalogue } from "../../../lib/supabase/catalogue";
import { logout } from "./actions";

const sales = [32, 48, 38, 65, 52, 78, 60, 68, 49, 83, 74, 95];
const sampleOrders = [
  {
    id: "DEMO-1004",
    product: "Groundnut oil · 2 litres",
    total: "₹898",
    status: "Processing",
  },
  {
    id: "DEMO-1003",
    product: "Sesame oil · 1 litre",
    total: "₹599",
    status: "Packed",
  },
  {
    id: "DEMO-1002",
    product: "Coconut oil · 1 litre",
    total: "₹549",
    status: "Shipped",
  },
];

export default async function AdminPage() {
  await requireAdminPreview();
  const products = await getCatalogue();
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <Link href="/" className="admin-brand">
          <Leaf size={26} /> MANA MART
        </Link>
        <span className="admin-eyebrow">STORE WORKSPACE</span>
        <nav aria-label="Admin navigation">
        <a href="/studio"><Film size={18} /> Website content</a>
          <a href="#overview">
            <LayoutDashboard size={18} /> Overview
          </a>
          <a href="#orders">
            <ShoppingBag size={18} /> Orders
          </a>
          <a href="#products">
            <Package size={18} /> Products
          </a>
          <a href="#plans">
            <Repeat2 size={18} /> Monthly plans
          </a>
          <a href="#videos">
            <Film size={18} /> Trust videos
          </a>
        </nav>
        <div className="admin-sidebar-bottom">
          <Link href="/">
            View storefront <ExternalLink size={15} />
          </Link>
          <form action={logout}>
            <button type="submit">
              <LogOut size={16} /> Sign out
            </button>
          </form>
        </div>
      </aside>
      <main className="admin-main" id="overview">
        <header className="admin-heading">
          <div>
            <span className="admin-eyebrow">A LITTLE CLARITY, EVERY DAY</span>
            <h1>Your store overview.</h1>
            <p>Good things start with knowing where you stand.</p>
          </div>
          <span className="admin-pill">Dashboard preview</span>
        </header>
        <p className="admin-notice">
          Analytics and orders below are sample data. Product information comes
          from your catalogue. No real orders or payments are changed here.
        </p>
        <div className="admin-stats">
          {[
            {
              label: "Sample sales",
              value: "₹24,680",
              icon: IndianRupee,
              note: "Illustrative revenue",
            },
            {
              label: "Sample orders",
              value: "42",
              icon: ShoppingBag,
              note: "Not actual orders",
            },
            {
              label: "Sample customers",
              value: "31",
              icon: Users,
              note: "Illustrative customer count",
            },
            {
              label: "Listed products",
              value: String(products.length),
              icon: Package,
              note: "Current catalogue",
            },
          ].map((item) => (
            <article key={item.label}>
              <div>
                <span>{item.label}</span>
                <item.icon size={18} />
              </div>
              <strong>{item.value}</strong>
              <small>{item.note}</small>
            </article>
          ))}
        </div>
        <div className="admin-two-columns">
          <section className="admin-panel" aria-labelledby="sales-title">
            <div className="admin-panel-heading">
              <div>
                <span className="admin-eyebrow">SAMPLE ANALYTICS</span>
                <h2 id="sales-title">A view of your growth.</h2>
              </div>
              <span className="admin-muted">Illustrative month</span>
            </div>
            <div
              className="admin-chart"
              role="img"
              aria-label="Illustrative sales chart, not actual store revenue"
            >
              {sales.map((height, index) => (
                <div key={index}>
                  <span style={{ height: `${height}%` }} />
                  <small>{index * 2 + 1}</small>
                </div>
              ))}
            </div>
            <div className="admin-chart-caption">
              <span>Daily sales</span>
              <span>
                Sample trend <ArrowUpRight size={15} />
              </span>
            </div>
          </section>
          <section className="admin-panel admin-plan-panel" id="plans">
            <Repeat2 size={27} />
            <span className="admin-eyebrow">COMING TO YOUR WORKSPACE</span>
            <h2>Goodness, every month.</h2>
            <p>
              Upcoming deliveries, active plans, skips and pauses will live here
              when the monthly-plan workflow is connected.
            </p>
            <span className="admin-pill">Planned</span>
          </section>
        </div>
        <section className="admin-panel" id="orders">
          <div className="admin-panel-heading">
            <div>
              <span className="admin-eyebrow">
                HOW ORDER MANAGEMENT WILL LOOK
              </span>
              <h2>Recent sample orders</h2>
            </div>
            <span className="admin-muted">Preview only</span>
          </div>
          <div className="admin-table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Product</th>
                  <th>Item subtotal</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {sampleOrders.map((order) => (
                  <tr key={order.id}>
                    <td>{order.id}</td>
                    <td>{order.product}</td>
                    <td>{order.total}</td>
                    <td>
                      <span className="admin-status">{order.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <section className="admin-panel" id="products">
          <div className="admin-panel-heading">
            <div>
              <span className="admin-eyebrow">YOUR SHELF</span>
              <h2>Product catalogue</h2>
            </div>
            <span className="admin-muted">Read-only</span>
          </div>
          <div className="admin-table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price / litre</th>
                  <th>Sizes</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id}>
                    <td>{product.name}</td>
                    <td>₹{product.price.toLocaleString("en-IN")}</td>
                    <td>
                      {product.variants
                        .map((variant) => `${variant.size * 1000} ml`)
                        .join(" · ")}
                    </td>
                    <td>
                      <span className="admin-status">Sample product</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <section className="admin-panel admin-video-panel" id="videos">
          <div className="admin-video-icon">
            <Film size={30} />
          </div>
          <div>
            <span className="admin-eyebrow">LET PEOPLE SEE THE CARE</span>
            <h2>Your story, in motion.</h2>
            <p>
              We’re reserving space for your manufacturing, packing and team
              videos. The final video manager will include a preview image,
              caption and publishing controls.
            </p>
          </div>
          <span className="admin-pill">Clips to be added</span>
        </section>
      </main>
    </div>
  );
}
