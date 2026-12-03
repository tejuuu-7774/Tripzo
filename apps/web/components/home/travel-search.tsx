"use client";

import { CalendarDays, MapPin, Search, UsersRound } from "lucide-react";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import styles from "./home.module.css";

const modes = ["Stays", "Flights", "Experiences"] as const;

export function TravelSearch() {
  const [mode, setMode] = useState<(typeof modes)[number]>("Stays");
  const [destination, setDestination] = useState("");
  const [error, setError] = useState("");
  const [openPanel, setOpenPanel] = useState<"dates" | "guests" | null>(null);
  const [guests, setGuests] = useState(2);
  const router = useRouter();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (destination.trim().length < 2) {
      setError("Add a destination to start exploring.");
      return;
    }
    setError("");
    router.push(
      `/${mode.toLowerCase()}?destination=${encodeURIComponent(destination.trim())}`,
    );
  }

  return (
    <form className={styles.search} onSubmit={submit} noValidate>
      <div
        className={styles.searchModes}
        role="tablist"
        aria-label="Search travel products"
      >
        {modes.map((item) => (
          <button
            type="button"
            role="tab"
            aria-selected={mode === item}
            className={mode === item ? styles.searchModeActive : ""}
            onClick={() => setMode(item)}
            key={item}
          >
            {item}
          </button>
        ))}
        <span className={styles.demoNote}>Demo inventory</span>
      </div>
      <div className={styles.searchRow}>
        <label className={styles.destinationField}>
          <MapPin aria-hidden="true" />
          <span>
            <small>
              {mode === "Flights" ? "From and to" : "Where do you want to go?"}
            </small>
            <input
              value={destination}
              onChange={(event) => {
                setDestination(event.target.value);
                if (error) setError("");
              }}
              placeholder={
                mode === "Flights"
                  ? "Mumbai to Paris"
                  : "City, region or property"
              }
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "search-error" : undefined}
            />
          </span>
        </label>
        <button
          type="button"
          className={styles.searchField}
          aria-expanded={openPanel === "dates"}
          onClick={() => setOpenPanel(openPanel === "dates" ? null : "dates")}
        >
          <CalendarDays aria-hidden="true" />
          <span>
            <small>
              {mode === "Flights" ? "Depart · Return" : "Check in · Check out"}
            </small>
            <strong>12 Jan · 16 Jan</strong>
          </span>
        </button>
        <button
          type="button"
          className={styles.searchField}
          aria-expanded={openPanel === "guests"}
          onClick={() => setOpenPanel(openPanel === "guests" ? null : "guests")}
        >
          <UsersRound aria-hidden="true" />
          <span>
            <small>Travellers</small>
            <strong>
              {guests} {guests === 1 ? "guest" : "guests"} · 1 room
            </strong>
          </span>
        </button>
        <button className={styles.searchSubmit} type="submit">
          <Search aria-hidden="true" />
          <span>Search</span>
        </button>
      </div>
      {openPanel === "dates" && (
        <div className={styles.searchPopover}>
          <strong>Choose travel dates</strong>
          <div className={styles.dateFields}>
            <label>
              Start date
              <input type="date" defaultValue="2027-01-12" />
            </label>
            <label>
              End date
              <input type="date" defaultValue="2027-01-16" />
            </label>
          </div>
          <button type="button" onClick={() => setOpenPanel(null)}>
            Apply dates
          </button>
        </div>
      )}
      {openPanel === "guests" && (
        <div className={styles.searchPopover}>
          <strong>Who’s travelling?</strong>
          <div className={styles.guestRow}>
            <span>
              <b>Guests</b>
              <small>Ages 2 and above</small>
            </span>
            <div>
              <button
                type="button"
                onClick={() => setGuests(Math.max(1, guests - 1))}
                aria-label="Remove guest"
              >
                −
              </button>
              <strong>{guests}</strong>
              <button
                type="button"
                onClick={() => setGuests(Math.min(12, guests + 1))}
                aria-label="Add guest"
              >
                +
              </button>
            </div>
          </div>
          <button type="button" onClick={() => setOpenPanel(null)}>
            Done
          </button>
        </div>
      )}
      {error && (
        <p className={styles.searchError} id="search-error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
