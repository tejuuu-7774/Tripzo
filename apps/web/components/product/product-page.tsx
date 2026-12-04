import Image from "next/image";
import Link from "next/link";
import {
  BadgeCheck,
  Bot,
  CalendarDays,
  CheckCircle2,
  Filter,
  MapPin,
  MessageCircle,
  Search,
  Sparkles,
  Star,
  UsersRound,
} from "lucide-react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { ListingView } from "./listing-view";
import styles from "./product.module.css";

type Mode =
  "listing" | "detail" | "dashboard" | "assistant" | "checkout" | "auth";
type PageSpec = { eyebrow: string; title: string; intro: string; mode: Mode };
const specs: Record<string, PageSpec> = {
  explore: {
    eyebrow: "Curated by Tripzo",
    title: "Find your kind of elsewhere.",
    intro:
      "Browse demo places by mood, moment, or the story you want to bring home.",
    mode: "listing",
  },
  stays: {
    eyebrow: "Stays",
    title: "A better place to wake up.",
    intro:
      "Compare thoughtfully presented demo stays with useful detail and transparent price context.",
    mode: "listing",
  },
  flights: {
    eyebrow: "Flights",
    title: "The best way from here to there.",
    intro:
      "A Phase 1 route-comparison preview designed around time, stops, baggage, and complete price.",
    mode: "listing",
  },
  experiences: {
    eyebrow: "Experiences",
    title: "Do more than arrive.",
    intro:
      "Local food, small-group adventures, and the practical details needed to choose well.",
    mode: "listing",
  },
  destinations: {
    eyebrow: "Destination guide",
    title: "A place, properly understood.",
    intro:
      "Neighbourhoods, practical context, and reasons to stay one more night.",
    mode: "detail",
  },
  booking: {
    eyebrow: "Secure booking preview",
    title: "You’re almost there.",
    intro:
      "Review guest details and an itemised demo total before payment integration exists.",
    mode: "checkout",
  },
  checkout: {
    eyebrow: "Secure booking preview",
    title: "You’re almost there.",
    intro:
      "Review guest details and an itemised demo total before payment integration exists.",
    mode: "checkout",
  },
  confirmation: {
    eyebrow: "Confirmation preview",
    title: "This is where the trip comes together.",
    intro:
      "A demonstration of the information a confirmed reservation will contain.",
    mode: "detail",
  },
  account: {
    eyebrow: "Account preview",
    title: "Keep every journey together.",
    intro:
      "Sign-in is not connected yet; this validates the future account experience.",
    mode: "auth",
  },
  login: {
    eyebrow: "Welcome back",
    title: "Your trips, in one place.",
    intro:
      "A Phase 1 form and validation preview. Authentication is not connected.",
    mode: "auth",
  },
  register: {
    eyebrow: "Join Tripzo",
    title: "Make travel feel personal.",
    intro: "A Phase 1 registration preview. No account will be created.",
    mode: "auth",
  },
  dashboard: {
    eyebrow: "Dashboard preview",
    title: "Where to next?",
    intro:
      "Trips, bookings, saved ideas, and travel documents in one coherent workspace.",
    mode: "dashboard",
  },
  trips: {
    eyebrow: "My trips",
    title: "Every journey, organised.",
    intro: "Upcoming plans, past adventures, and drafts worth finishing.",
    mode: "dashboard",
  },
  wishlist: {
    eyebrow: "Saved",
    title: "Places you’re not done thinking about.",
    intro: "A demo shortlist with the context needed to compare and decide.",
    mode: "dashboard",
  },
  assistant: {
    eyebrow: "Tripzo companion",
    title: "Plan by conversation.",
    intro:
      "A controlled assistant preview for discovery and itineraries—not a live booking agent.",
    mode: "assistant",
  },
  admin: {
    eyebrow: "Admin preview",
    title: "Tripzo, in motion.",
    intro:
      "A foundational view of inventory, bookings, exceptions, users, and audit activity.",
    mode: "dashboard",
  },
  about: {
    eyebrow: "Our point of view",
    title: "Travel should feel human.",
    intro:
      "Tripzo brings intelligent tools and editorial clarity to the messy middle of trip planning.",
    mode: "detail",
  },
  support: {
    eyebrow: "Support preview",
    title: "Help without the runaround.",
    intro:
      "A future support experience built around booking context and clear next steps.",
    mode: "assistant",
  },
  privacy: {
    eyebrow: "Privacy",
    title: "Clear choices. Respectful data use.",
    intro:
      "A blueprint for transparent controls and privacy-conscious product decisions.",
    mode: "detail",
  },
};

function CompactSearch({ section }: { section: string }) {
  return (
    <div className={styles.compactSearch}>
      <Search />
      <span>
        <small>{section === "flights" ? "Route" : "Where"}</small>
        <strong>
          {section === "flights" ? "Mumbai to Paris" : "Jaipur, Rajasthan"}
        </strong>
      </span>
      <span>
        <CalendarDays />
        <small>Dates</small>
        <strong>12–16 Jan</strong>
      </span>
      <span>
        <UsersRound />
        <small>Travellers</small>
        <strong>2 adults</strong>
      </span>
      <Link href={`/${section}`}>Update search</Link>
    </div>
  );
}

function DetailView() {
  return (
    <div className={styles.detail}>
      <div className={styles.detailGallery}>
        <div>
          <Image
            src="/images/stay-jaipur.jpg"
            alt="Saffron Courtyard haveli"
            fill
            loading="eager"
            sizes="70vw"
          />
        </div>
        <div>
          <Image
            src="/images/hero-udaipur.jpg"
            alt="Udaipur at sunrise"
            fill
            sizes="30vw"
          />
        </div>
        <div>
          <Image
            src="/images/experience-jaipur.jpg"
            alt="Jaipur food experience"
            fill
            sizes="30vw"
          />
        </div>
        <span>Demo content</span>
      </div>
      <div className={styles.detailBody}>
        <article>
          <span className={styles.demoBadge}>Phase 1 detail preview</span>
          <h2>Saffron Courtyard</h2>
          <p className={styles.location}>
            <MapPin /> Jaipur, Rajasthan · 1.2 km from the old city
          </p>
          <div className={styles.detailHighlights}>
            <span>
              <BadgeCheck /> Demo guest favourite
            </span>
            <span>
              <Star /> 4.9 illustrative score
            </span>
            <span>
              <CheckCircle2 /> Flexible demo policy
            </span>
          </div>
          <p>
            Restored arches, a calm inner courtyard, and thoughtful local
            detail. This page demonstrates how Tripzo will explain a property
            before asking a traveller to commit.
          </p>
          <h3>What matters here</h3>
          <div className={styles.amenities}>
            <span>Breakfast included</span>
            <span>Courtyard pool</span>
            <span>Airport pickup</span>
            <span>Step-free room available</span>
            <span>24-hour desk</span>
            <span>Free Wi-Fi</span>
          </div>
          <h3>Choose a room</h3>
          <div className={styles.room}>
            <div>
              <strong>Courtyard king</strong>
              <small>2 guests · King bed · 32 m²</small>
            </div>
            <span>
              <small>Demo total</small>
              <strong>₹34,944</strong>
            </span>
            <Link href="/checkout">Select room</Link>
          </div>
        </article>
        <aside>
          <small>Four-night demo total</small>
          <strong>₹34,944</strong>
          <span>Includes estimated taxes and fees</span>
          <hr />
          <p>
            <CalendarDays /> 12–16 January
          </p>
          <p>
            <UsersRound /> 2 guests · 1 room
          </p>
          <Link href="/checkout">Check demo availability</Link>
          <small>No real reservation will be made.</small>
        </aside>
      </div>
    </div>
  );
}

function DashboardView() {
  const metrics = [
    ["Upcoming trips", "03"],
    ["Active bookings", "07"],
    ["Saved places", "24"],
    ["Open exceptions", "02"],
  ];
  return (
    <div className={styles.dashboard}>
      <div className={styles.metrics}>
        {metrics.map(([label, value]) => (
          <article key={label}>
            <small>{label}</small>
            <strong>{value}</strong>
            <span>Demo data</span>
          </article>
        ))}
      </div>
      <div className={styles.dashboardPanels}>
        <article>
          <div className={styles.panelHead}>
            <div>
              <small>Next journey</small>
              <h3>Jaipur, then Udaipur</h3>
            </div>
            <Link href="/trips/details">Open itinerary</Link>
          </div>
          <div className={styles.timeline}>
            <span>12 JAN</span>
            <i />
            <div>
              <strong>Arrive in Jaipur</strong>
              <small>Flight and transfer details will appear here</small>
            </div>
          </div>
          <div className={styles.timeline}>
            <span>14 JAN</span>
            <i />
            <div>
              <strong>Continue to Udaipur</strong>
              <small>Stay, experience, and route context</small>
            </div>
          </div>
        </article>
        <article>
          <div className={styles.panelHead}>
            <h3>Recent activity</h3>
            <Filter />
          </div>
          {[
            "Stay shortlisted",
            "Itinerary draft updated",
            "Price context refreshed",
          ].map((item) => (
            <p className={styles.activity} key={item}>
              <span />
              {item}
              <small>Demo</small>
            </p>
          ))}
        </article>
      </div>
    </div>
  );
}

function AssistantView() {
  return (
    <div className={styles.assistant}>
      <aside>
        <button type="button" disabled title="Available in a later phase">
          New journey
        </button>
        {[
          "Rajasthan in January",
          "Beach break near Mumbai",
          "Japan food trip",
        ].map((item) => (
          <p key={item}>
            <MessageCircle />
            {item}
          </p>
        ))}
      </aside>
      <section>
        <Bot />
        <span className={styles.demoBadge}>Controlled preview</span>
        <h2>What would make this trip feel right?</h2>
        <p>
          Describe a feeling, budget, pace, or practical constraint. The preview
          does not access databases or make bookings.
        </p>
        <div className={styles.prompts}>
          {[
            "Five quiet days in Kerala",
            "A food-first weekend under ₹25k",
            "Warm places in February",
          ].map((item) => (
            <button
              type="button"
              key={item}
              disabled
              title="Available in a later phase"
            >
              {item}
            </button>
          ))}
        </div>
        <form>
          <input
            aria-label="Message Tripzo"
            placeholder="Ask about your next trip…"
          />
          <button type="button" disabled title="Available in a later phase">
            Send
          </button>
        </form>
      </section>
    </div>
  );
}

function CheckoutView() {
  return (
    <div className={styles.checkout}>
      <section>
        <div className={styles.progress}>
          <span>1</span>
          <i />
          <span>2</span>
          <i />
          <span>3</span>
        </div>
        <span className={styles.demoBadge}>No payment will be taken</span>
        <h2>Who’s travelling?</h2>
        <div className={styles.formGrid}>
          <label>
            First name
            <input placeholder="Aanya" />
          </label>
          <label>
            Last name
            <input placeholder="Shah" />
          </label>
          <label>
            Email
            <input type="email" placeholder="aanya@example.com" />
          </label>
          <label>
            Phone
            <input placeholder="+91 98765 43210" />
          </label>
        </div>
      </section>
      <aside>
        <Image
          src="/images/stay-jaipur.jpg"
          alt="Saffron Courtyard"
          width={520}
          height={300}
        />
        <h3>Saffron Courtyard</h3>
        <p>12–16 January · 2 guests</p>
        <hr />
        <p>
          Stay <span>₹31,200</span>
        </p>
        <p>
          Taxes & fees <span>₹3,744</span>
        </p>
        <strong>
          Total <span>₹34,944</span>
        </strong>
        <button type="button" disabled>
          Payments are not connected
        </button>
      </aside>
    </div>
  );
}

function AuthView() {
  return (
    <div className={styles.auth}>
      <div>
        <Sparkles />
        <span>Tripzo it.</span>
        <h2>
          One account.
          <br />
          Every journey.
        </h2>
        <p>Account creation is not active in Phase 1.</p>
      </div>
      <form>
        <span className={styles.demoBadge}>Form preview</span>
        <h2>Continue with email</h2>
        <label>
          Email address
          <input type="email" placeholder="you@example.com" required />
        </label>
        <label>
          Password
          <input
            type="password"
            placeholder="At least 8 characters"
            minLength={8}
            required
          />
        </label>
        <button type="button" disabled>
          Accounts are not connected
        </button>
        <small>No credentials are transmitted or stored.</small>
      </form>
    </div>
  );
}

export function ProductPage({ slug }: { slug: string[] }) {
  const section = slug[0] ?? "";
  const spec = specs[section];
  if (!spec) return null;
  const mode: Mode =
    slug.length > 1 &&
    ["stays", "flights", "experiences", "destinations"].includes(section)
      ? "detail"
      : spec.mode;
  return (
    <main>
      <div className={styles.productHeader}>
        <Header />
      </div>
      <header className={styles.intro}>
        <span>{spec.eyebrow}</span>
        <h1>{spec.title}</h1>
        <p>{spec.intro}</p>
      </header>
      <div className={styles.content}>
        {mode === "listing" && (
          <>
            <CompactSearch section={section} />
            <ListingView section={section} />
          </>
        )}
        {mode === "detail" && <DetailView />}
        {mode === "dashboard" && <DashboardView />}
        {mode === "assistant" && <AssistantView />}
        {mode === "checkout" && <CheckoutView />}
        {mode === "auth" && <AuthView />}
      </div>
      <Footer />
    </main>
  );
}

export function hasProductPage(section: string) {
  return Boolean(specs[section]);
}
