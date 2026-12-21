"use client";

export default function StoreError({ reset }: { reset: () => void }) {
  return (
    <main style={{ maxWidth: 600, margin: "15vh auto", padding: 24 }}>
      <p>MANA MART</p>
      <h1>We couldn’t load the store.</h1>
      <p>Please try again in a moment.</p>
      <button onClick={reset}>Try again</button>
    </main>
  );
}
