"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Boxes, ChartNoAxesCombined, ClipboardList, Film, LayoutDashboard, Megaphone, Package, Repeat2, Users } from "lucide-react";

const adminLinks = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/orders", label: "Orders", icon: ClipboardList },
  { href: "/admin/customers", label: "Customers", icon: Users },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/inventory", label: "Inventory", icon: Boxes },
  { href: "/admin/plans", label: "Monthly plans", icon: Repeat2 },
  { href: "/admin/analytics", label: "Analytics", icon: ChartNoAxesCombined },
  { href: "/admin/meta-ads", label: "Meta ads", icon: Megaphone },
  { href: "/admin/content", label: "Website content", icon: Film },
];
const packingLinks = [
  { href: "/packing", label: "Packing queue", icon: ClipboardList },
  { href: "/packing/inventory", label: "Stock view", icon: Boxes },
];

export function WorkspaceNavigation({ role }: { role: "admin" | "packing" }) {
  const path = usePathname();
  const links = role === "admin" ? adminLinks : packingLinks;
  return <nav aria-label={role === "admin" ? "Admin navigation" : "Packing navigation"}>{links.map(({ href, label: name, icon: Icon }) => <Link href={href} key={href} aria-current={path === href ? "page" : undefined} className={path === href ? "is-active" : undefined}><Icon size={18} />{name}</Link>)}</nav>;
}
