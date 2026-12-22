import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight, ExternalLink, Leaf, LogOut, Users } from "lucide-react";
import { logout } from "./actions";
import { packingLogout } from "../packing/actions";
import { WorkspaceNavigation } from "./workspace-navigation";

export function WorkspaceShell({ children, role }: { children: ReactNode; role: "admin" | "packing" }) {
  const packing = role === "packing";
  return <div className="admin-shell">
    <aside className="admin-sidebar">
      <Link href="/" className="admin-brand"><Leaf size={25} /> MANA MART</Link>
      <span className="admin-eyebrow">{packing ? "PACKING WORKSPACE" : "STORE WORKSPACE"}</span>
      <WorkspaceNavigation role={role} />
      <div className="admin-sidebar-bottom">
        <Link href="/">View storefront <ExternalLink size={15} /></Link>
        <form action={packing ? packingLogout : logout}><button type="submit"><LogOut size={16} /> Sign out</button></form>
      </div>
    </aside>
    <main className="admin-main">{children}</main>
  </div>;
}

export function PageHeading({ eyebrow, title, description, action }: { eyebrow: string; title: string; description: string; action?: ReactNode }) {
  return <header className="admin-heading"><div><span className="admin-eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></div>{action}</header>;
}

export function SetupNotice() {
  return <p className="admin-notice">This is a workspace preview. Storefront checkout still saves demo orders in each customer’s browser, so no real customer or order records appear here yet.</p>;
}

export function EmptyState({ title, description, icon: Icon }: { title: string; description: string; icon: typeof Users }) {
  return <div className="admin-empty"><span className="admin-empty-icon"><Icon size={26} /></span><h2>{title}</h2><p>{description}</p></div>;
}

export function SectionLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link className="admin-text-link" href={href}>{children} <ArrowUpRight size={16} /></Link>;
}
