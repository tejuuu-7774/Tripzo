"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, Heart, MapPin, SlidersHorizontal, Star } from "lucide-react";
import { useMemo, useState } from "react";
import { stays } from "@/lib/demo-data";
import styles from "./product.module.css";

const filterOptions = [
  "Free cancellation",
  "Breakfast included",
  "Guest favourite",
  "Pool",
] as const;

export function ListingView({ section }: { section: string }) {
  const [filters, setFilters] = useState<string[]>([]);
  const [sort, setSort] = useState("recommended");
  const [showFilters, setShowFilters] = useState(false);
  const [saved, setSaved] = useState<string[]>([]);
  const isFlight = section === "flights";
  const isExperience = section === "experiences";
  const title = isFlight
    ? "6 demo routes"
    : isExperience
      ? "18 demo experiences"
      : "24 demo stays";
  const inventory = useMemo(
    () =>
      [...stays].sort((a, b) =>
        sort === "price"
          ? Number(a.price.replace(/\D/g, "")) -
            Number(b.price.replace(/\D/g, ""))
          : b.rating.localeCompare(a.rating),
      ),
    [sort],
  );

  function toggleFilter(label: string) {
    setFilters((current) =>
      current.includes(label)
        ? current.filter((item) => item !== label)
        : [...current, label],
    );
  }

  return (
    <div>
      <div className={styles.resultsToolbar}>
        <div>
          <span className={styles.demoBadge}>Demo inventory</span>
          <strong>{title}</strong>
          <p>Illustrative pricing and availability for Phase 1 review.</p>
        </div>
        <div>
          <label>
            Sort by
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
            >
              <option value="recommended">Recommended</option>
              <option value="price">Lowest price</option>
            </select>
          </label>
          <button
            className={styles.filterToggle}
            onClick={() => setShowFilters(!showFilters)}
          >
            <SlidersHorizontal />
            Filters{filters.length > 0 && <b>{filters.length}</b>}
          </button>
        </div>
      </div>
      <div className={styles.resultsLayout}>
        <aside className={showFilters ? styles.filtersOpen : ""}>
          <div>
            <h3>Shape your search</h3>
            <button onClick={() => setFilters([])}>Clear</button>
          </div>
          {filterOptions.map((label) => (
            <label key={label}>
              <input
                type="checkbox"
                checked={filters.includes(label)}
                onChange={() => toggleFilter(label)}
              />
              <span>{filters.includes(label) && <Check />}</span>
              {label}
            </label>
          ))}
          <hr />
          <strong>Price per night</strong>
          <input
            type="range"
            min="2000"
            max="30000"
            defaultValue="18000"
            aria-label="Maximum nightly price"
          />
          <small>Up to ₹18,000</small>
        </aside>
        <section className={styles.resultList}>
          {inventory.map((stay, index) => (
            <article className={styles.resultCard} key={stay.name}>
              <div className={styles.resultImage}>
                <Link
                  href={`/${section}/details`}
                  aria-label={`View ${stay.name}`}
                >
                  <Image
                    src={
                      isExperience
                        ? "/images/experience-jaipur.jpg"
                        : stay.image
                    }
                    alt={stay.name}
                    fill
                    sizes="(max-width: 700px) 100vw, 280px"
                  />
                  <span>
                    {index === 0 ? "Tripzo shortlist" : "Demo option"}
                  </span>
                </Link>
                <button
                  type="button"
                  aria-label={`${saved.includes(stay.name) ? "Remove" : "Save"} ${stay.name}`}
                  aria-pressed={saved.includes(stay.name)}
                  onClick={() =>
                    setSaved((current) =>
                      current.includes(stay.name)
                        ? current.filter((item) => item !== stay.name)
                        : [...current, stay.name],
                    )
                  }
                >
                  <Heart
                    fill={saved.includes(stay.name) ? "currentColor" : "none"}
                  />
                </button>
              </div>
              <div className={styles.resultMain}>
                <small>
                  {isFlight
                    ? "BOM → CDG · 1 stop"
                    : isExperience
                      ? "3 hours · Small group"
                      : stay.location}
                </small>
                <h2>
                  <Link href={`/${section}/details`}>
                    {isFlight
                      ? [
                          "Vistara + Air France",
                          "Emirates via Dubai",
                          "Qatar Airways",
                        ][index]
                      : isExperience
                        ? [
                            "Jaipur after-dark food walk",
                            "Old city craft trail",
                            "Morning market table",
                          ][index]
                        : stay.name}
                  </Link>
                </h2>
                <p>
                  <MapPin />
                  {isFlight
                    ? "12h 45m total · 1 checked bag"
                    : isExperience
                      ? "Jaipur old city · English & Hindi"
                      : stay.detail}
                </p>
                <div className={styles.rating}>
                  <span>
                    <Star fill="currentColor" />
                    {stay.rating}
                  </span>
                  <small>{stay.reviews}</small>
                </div>
                <div className={styles.resultChips}>
                  {filters.slice(0, 2).map((filter) => (
                    <span key={filter}>{filter}</span>
                  ))}
                  {filters.length === 0 && (
                    <>
                      <span>Clear policy</span>
                      <span>Price breakdown</span>
                    </>
                  )}
                </div>
              </div>
              <div className={styles.resultPrice}>
                <small>Total from</small>
                <strong>{stay.price}</strong>
                <span>
                  {isFlight
                    ? "return · incl. taxes"
                    : isExperience
                      ? "per guest · incl. fees"
                      : "per night · incl. taxes"}
                </span>
                <Link href={`/${section}/details`}>View details</Link>
              </div>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}
