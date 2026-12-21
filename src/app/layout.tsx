import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "../index.css";
import "../App.css";

const description =
  "Thoughtfully pressed oils for everyday kitchens. Explore the Mana Mart store design prototype.";

export const metadata: Metadata = {
  applicationName: "Mana Mart",
  title: "Mana Mart — Goodness, in its simplest form",
  description,
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Mana Mart — Goodness, in its simplest form",
    description,
    siteName: "Mana Mart",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Mana Mart — Goodness, in its simplest form",
    description,
  },
};

export const viewport: Viewport = { themeColor: "#e6ebdd" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
