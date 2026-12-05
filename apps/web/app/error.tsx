"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="state-page">
      <span className="state-kicker">Something interrupted the journey</span>
      <h1>We couldn’t load this view.</h1>
      <p>Try again. If the issue persists, return to the Tripzo home page.</p>
      <button type="button" onClick={reset}>
        Try again
      </button>
    </main>
  );
}
