"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

// Only change notifications cross this connection; the Sanity token stays server-side.
export default function DraftRefresh() {
  const router = useRouter();
  useEffect(() => {
    const source = new EventSource("/api/draft-mode/live");
    let pending: ReturnType<typeof setTimeout> | undefined;
    source.onmessage = () => {
      clearTimeout(pending);
      pending = setTimeout(() => router.refresh(), 300);
    };
    return () => {
      clearTimeout(pending);
      source.close();
    };
  }, [router]);
  return (
    <a className="exit-draft-mode" href="/api/draft-mode/disable">
      Exit content preview
    </a>
  );
}
