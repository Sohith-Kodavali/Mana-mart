import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../admin/admin.css";

export const metadata: Metadata = {
  title: "Mana Mart — Packing",
  robots: { index: false, follow: false },
};

export default function PackingLayout({ children }: { children: ReactNode }) {
  return <div className="admin-root">{children}</div>;
}
