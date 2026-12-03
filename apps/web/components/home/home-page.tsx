import Image from "next/image";
import Link from "next/link";
import {
  BadgeCheck,
  Bot,
  Check,
  ChevronDown,
  CircleHelp,
  Compass,
  Headphones,
  Heart,
  Luggage,
  Map,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { destinations, planningSteps, stays } from "@/lib/demo-data";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { TravelSearch } from "./travel-search";
import styles from "./home.module.css";

function SectionHeading({
  eyebrow,
  title,
  copy,
  action,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
  action?: { label: string; href: string };
}) {
  return (
    <div className={styles.sectionHeading}>
      <div>
        <span>{eyebrow}</span>
        <h2>{title}</h2>
        {copy && <p>{copy}</p>}
      </div>
      {action && <Link href={action.href}>{action.label}</Link>}
    </div>
  );
}

function Hero() {
  return (
    <section className={styles.heroWrap}>
      <Header />
      <div className={styles.heroMedia}>
        <Image
          src="/images/hero-udaipur.jpg"
          alt="A traveller overlooking Lake Pichola in Udaipur at sunrise"
          fill
          priority
          sizes="100vw"
        />
        <div className={styles.heroShade} />
        <div className={styles.heroCopy}>
          <span className={styles.eyebrow}>
            <Sparkles size={15} /> Travel, thoughtfully put together
          </span>
          <h1>
            Go somewhere
            <br />
            <em>worth remembering.</em>
          </h1>
          <p>
            Discover stays, compare journeys, and build one connected
            trip—without losing the joy of finding it.
          </p>
          <div className={styles.heroProof}>
            <span>
              <Check /> Clear demo pricing
            </span>
            <span>
              <Check /> Flexible trip planning
            </span>
            <span>
              <Check /> Daylight & Midnight
            </span>
          </div>
        </div>
        <div className={styles.locationTag}>
          <Map size={17} />
          <span>
            <small>On the horizon</small>
            <strong>Udaipur, Rajasthan</strong>
          </span>
        </div>
      </div>
      <TravelSearch />
    </section>
  );
}

function DestinationSection() {
  return (
    <section className={styles.section}>
      <SectionHeading
        eyebrow="Explore by feeling"
        title="A good trip starts with the right place."
        copy="Editorial destination ideas for when you know how you want to feel—even if you don’t know where to go yet."
        action={{ label: "Explore all destinations", href: "/explore" }}
      />
      <div className={styles.destinationGrid}>
        {destinations.map((destination, index) => (
          <Link
            href={`/destinations/${destination.name.toLowerCase()}`}
            className={
              index === 0 ? styles.destinationWide : styles.destinationCard
            }
            key={destination.name}
          >
            <Image
              src={destination.image}
              alt={`${destination.name}, ${destination.country}`}
              fill
              sizes={
                index === 0
                  ? "(max-width: 800px) 100vw, 50vw"
                  : "(max-width: 800px) 100vw, 25vw"
              }
            />
            <div className={styles.imageShade} />
            <div className={styles.destinationMeta}>
              <span>{destination.tag}</span>
              <h3>{destination.name}</h3>
              <p>{destination.note}</p>
            </div>
            <span className={styles.country}>{destination.country}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function StaySection() {
  return (
    <section className={`${styles.section} ${styles.surfaceSection}`}>
      <SectionHeading
        eyebrow="Stay somewhere special"
        title="Places with a point of view."
        copy="A polished preview of Tripzo inventory. Prices, ratings and availability are illustrative until supplier connections are added."
        action={{ label: "Browse demo stays", href: "/stays" }}
      />
      <div className={styles.stayGrid}>
        {stays.map((stay) => (
          <article className={styles.stayCard} key={stay.name}>
            <Link className={styles.stayImage} href="/stays/details">
              <Image
                src={stay.image}
                alt={stay.name}
                fill
                sizes="(max-width: 700px) 100vw, 33vw"
              />
              <span className={styles.demoPill}>Demo stay</span>
              <span className={styles.savePreview} aria-hidden="true">
                <Heart />
              </span>
            </Link>
            <div className={styles.stayContent}>
              <div>
                <small>{stay.location}</small>
                <h3>
                  <Link href="/stays/details">{stay.name}</Link>
                </h3>
              </div>
              <span className={styles.rating}>
                <Star size={14} fill="currentColor" />
                {stay.rating}
              </span>
              <p>{stay.detail}</p>
              <div className={styles.priceRow}>
                <span>
                  <small>From</small>
                  <strong>{stay.price}</strong> / night
                </span>
                <small>{stay.reviews}</small>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section className={`${styles.section} ${styles.experience}`}>
      <div className={styles.experienceImage}>
        <Image
          src="/images/experience-jaipur.jpg"
          alt="A small-group street-food experience in Jaipur"
          fill
          sizes="(max-width: 800px) 100vw, 55vw"
        />
        <span>Demo experience · Jaipur</span>
      </div>
      <div className={styles.experienceCopy}>
        <span className={styles.eyebrow}>More than a booking</span>
        <h2>
          Come home with
          <br />a better story.
        </h2>
        <p>
          Find neighbourhood walks, food trails, and small-group experiences
          with the practical detail needed to decide: duration, inclusions,
          meeting point, language, and cancellation policy.
        </p>
        <ul>
          <li>
            <BadgeCheck /> Clear inclusions and accessibility notes
          </li>
          <li>
            <Compass /> Local context without tourist-trap clutter
          </li>
          <li>
            <ShieldCheck /> Policies before checkout
          </li>
        </ul>
        <Link href="/experiences">Explore demo experiences</Link>
      </div>
    </section>
  );
}

function PlanningSection() {
  return (
    <section className={`${styles.section} ${styles.planning}`}>
      <SectionHeading
        eyebrow="One connected journey"
        title="From first idea to final itinerary."
        copy="Tripzo is designed to reduce the tabs, screenshots and scattered notes that make trip planning feel like work."
      />
      <div className={styles.steps}>
        {planningSteps.map((step, index) => (
          <article key={step.title}>
            <span>0{index + 1}</span>
            <div className={styles.stepIcon}>
              {index === 0 ? <Compass /> : index === 1 ? <Luggage /> : <Map />}
            </div>
            <h3>{step.title}</h3>
            <p>{step.copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function TrustSection() {
  return (
    <section className={`${styles.section} ${styles.trust}`}>
      <div>
        <span className={styles.eyebrow}>Built for clearer decisions</span>
        <h2>Confidence comes from useful detail.</h2>
        <p>
          No invented awards, partner logos, or customer claims. Phase 1
          demonstrates the product principles Tripzo will use when real
          inventory arrives.
        </p>
      </div>
      <div className={styles.trustGrid}>
        {[
          {
            icon: ShieldCheck,
            title: "Price clarity",
            copy: "Itemised totals, taxes, fees, and cancellation terms before a booking decision.",
          },
          {
            icon: Headphones,
            title: "Self-service first",
            copy: "Trips, changes, documents, and support context designed to live in one account.",
          },
          {
            icon: BadgeCheck,
            title: "Demo honesty",
            copy: "Illustrative ratings and inventory remain visibly labelled until verified supplier data exists.",
          },
        ].map(({ icon: Icon, title, copy }) => (
          <article key={title}>
            <Icon />
            <h3>{title}</h3>
            <p>{copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function AiSection() {
  return (
    <section className={`${styles.section} ${styles.ai}`}>
      <div className={styles.aiGraphic}>
        <div className={styles.aiOrb}>
          <Bot />
          <span />
        </div>
        <div className={styles.chatOne}>
          “Five quiet days near the sea, excellent food, under ₹60k.”
        </div>
        <div className={styles.chatTwo}>
          <Sparkles /> I’ll compare places, travel time, and a realistic plan.
        </div>
      </div>
      <div>
        <span className={styles.eyebrow}>Tripzo companion</span>
        <h2>Plan the way you naturally think.</h2>
        <p>
          Start with a half-formed idea. The Phase 1 assistant preview shows how
          conversational discovery can produce controlled recommendations and
          itinerary drafts without bypassing booking services.
        </p>
        <Link href="/assistant">Open assistant preview</Link>
      </div>
    </section>
  );
}

function FaqSection() {
  const faqs = [
    {
      q: "Can I make a real booking yet?",
      a: "No. Phase 1 uses clearly labelled demo inventory while the product, design system, and technical foundation are reviewed.",
    },
    {
      q: "Will Tripzo support flights and experiences too?",
      a: "Yes. The architecture and shared search system cover stays, flights, experiences, destinations, trip planning, accounts, AI, and administration.",
    },
    {
      q: "How does theme preference work?",
      a: "Choose Daylight, Midnight, or System in the header. Your selection persists locally and applies across every current page without a reload.",
    },
  ];
  return (
    <section className={`${styles.section} ${styles.faq}`}>
      <SectionHeading
        eyebrow="Good to know"
        title="Useful answers, before you ask."
      />
      <div>
        {faqs.map((faq, index) => (
          <details key={faq.q} open={index === 0}>
            <summary>
              <span>
                <CircleHelp />
                {faq.q}
              </span>
              <ChevronDown />
            </summary>
            <p>{faq.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function Newsletter() {
  return (
    <section className={`${styles.section} ${styles.newsletter}`}>
      <div>
        <span>Tripzo it.</span>
        <h2>Ideas worth leaving home for.</h2>
        <p>
          A visual preview of future destination notes. No emails are collected
          in Phase 1.
        </p>
      </div>
      <form>
        <label htmlFor="travel-email">Email address</label>
        <div>
          <input
            id="travel-email"
            type="email"
            placeholder="you@example.com"
            disabled
          />
          <button type="button" disabled>
            Coming later
          </button>
        </div>
        <small>Preview only · email capture is not connected.</small>
      </form>
    </section>
  );
}

export function HomePage() {
  return (
    <main className={styles.page}>
      <Hero />
      <DestinationSection />
      <StaySection />
      <ExperienceSection />
      <PlanningSection />
      <TrustSection />
      <AiSection />
      <FaqSection />
      <Newsletter />
      <Footer />
    </main>
  );
}
