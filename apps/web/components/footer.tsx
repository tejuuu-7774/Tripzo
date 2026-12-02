import Link from "next/link";
import { Mark } from "./logo";

export function Footer() {
  const groups = [
    {
      title: "Discover",
      links: [
        ["Stays", "/stays"],
        ["Flights", "/flights"],
        ["Experiences", "/experiences"],
        ["Destinations", "/explore"],
      ],
    },
    {
      title: "Plan",
      links: [
        ["Tripzo assistant", "/assistant"],
        ["My trips", "/trips"],
        ["Saved places", "/wishlist"],
        ["Booking preview", "/checkout"],
      ],
    },
    {
      title: "Tripzo",
      links: [
        ["About", "/about"],
        ["Support", "/support"],
        ["Privacy", "/privacy"],
        ["Admin preview", "/admin"],
      ],
    },
  ] as const;
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <Mark />
        <p>Tripzo it. Go somewhere worth remembering.</p>
        <span>Phase 1 product preview · Demo inventory</span>
      </div>
      {groups.map((group) => (
        <nav key={group.title} aria-label={group.title}>
          <strong>{group.title}</strong>
          {group.links.map(([label, href]) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>
      ))}
      <div className="footer-bottom">
        <small>© 2026 Tripzo. Working brand.</small>
        <small>Daylight · Midnight · System</small>
      </div>
    </footer>
  );
}
