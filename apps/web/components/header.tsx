"use client";

import Link from "next/link";
import { Menu, UserRound, X } from "lucide-react";
import { useState } from "react";
import { Mark } from "./logo";
import { ThemeSwitcher } from "./theme-switcher";

const nav: ReadonlyArray<readonly [string, string]> = [
  ["Stays", "/stays"],
  ["Flights", "/flights"],
  ["Experiences", "/experiences"],
  ["Explore", "/explore"],
  ["My trips", "/trips"],
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <Mark />
      <nav
        className={open ? "main-nav open" : "main-nav"}
        aria-label="Primary navigation"
      >
        {nav.map(([label, href]) => (
          <Link key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </Link>
        ))}
      </nav>
      <div className="header-actions">
        <ThemeSwitcher />
        <Link className="account-button" href="/account">
          <UserRound size={17} />
          <span>Sign in</span>
        </Link>
        <button
          className="menu-button"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
