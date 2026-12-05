import Link from "next/link";

export default function NotFound() {
  return (
    <main className="state-page">
      <span className="state-kicker">404 · Route not found</span>
      <h1>This journey isn’t on the map.</h1>
      <p>The link may have moved, or this Phase 1 route may not exist yet.</p>
      <Link href="/">Return home</Link>
    </main>
  );
}
