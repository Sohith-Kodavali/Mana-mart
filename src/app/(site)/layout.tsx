import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { draftMode } from "next/headers";
import { VisualEditing } from "next-sanity/visual-editing";
import { SanityLive } from "../../sanity/live";
import DraftRefresh from "../../components/draft-refresh";
import "../../index.css";
import "../../App.css";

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

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const preview = (await draftMode()).isEnabled;
  return (
    <html lang="en">
      <body>
        {children}
        {preview ? (
          <>
            <DraftRefresh />
            <VisualEditing />
          </>
        ) : (
          <SanityLive />
        )}
      </body>
    </html>
  );
}
