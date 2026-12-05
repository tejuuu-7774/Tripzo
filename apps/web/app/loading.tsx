export default function Loading() {
  return (
    <main className="state-page" aria-busy="true" aria-live="polite">
      <span className="state-kicker">Preparing your view</span>
      <div className="state-skeleton state-skeleton-title" />
      <div className="state-skeleton" />
      <div className="state-skeleton" />
      <p>Loading Tripzo…</p>
    </main>
  );
}
