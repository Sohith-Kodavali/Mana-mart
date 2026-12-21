// For client navigation/data panels in the upcoming UI. Keep the initial
// storefront response fully rendered, including when JavaScript is disabled.
export default function StoreSkeleton() {
  return (
    <main className="store-loading" aria-busy="true" aria-label="Loading store">
      <span role="status">Loading Mana Mart…</span>
      <div
        className="skeleton"
        style={{ width: "65%", height: 56, margin: "32px 0" }}
      />
      <div className="skeleton" style={{ height: 260, marginBottom: 40 }} />
      <div className="product-grid">
        {[0, 1, 2, 3].map((key) => (
          <div key={key} aria-hidden="true">
            <div className="skeleton" style={{ height: 240 }} />
            <div className="skeleton" style={{ height: 24, marginTop: 20 }} />
          </div>
        ))}
      </div>
    </main>
  );
}
