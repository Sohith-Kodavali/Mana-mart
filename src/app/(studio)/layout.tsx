import type { ReactNode } from "react";

export default function StudioRootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        <script
          src="https://core.sanity-cdn.com/bridge.js"
          async
          type="module"
        />
        {children}
      </body>
    </html>
  );
}
