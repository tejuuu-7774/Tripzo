import Link from "next/link";

export function Mark({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="brand" aria-label="Tripzo home">
      <svg className="brand-mark" viewBox="0 0 48 48" aria-hidden="true">
        <path
          d="M9 15.5c0-3.6 2.9-6.5 6.5-6.5h17C36.1 9 39 11.9 39 15.5c0 9.6-6.2 17.7-15 24.5-8.8-6.8-15-14.9-15-24.5Z"
          fill="currentColor"
        />
        <path
          d="M15 18.5c5.7-4.4 12.3-4.4 18 0-4.7 1-8.3 4.2-9 9.8-.7-5.6-4.3-8.8-9-9.8Z"
          fill="var(--citrus)"
        />
        <circle cx="24" cy="16" r="3" fill="var(--ink)" />
      </svg>
      {!compact && <span>tripzo</span>}
    </Link>
  );
}
