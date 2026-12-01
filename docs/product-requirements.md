# Product requirements

## Product promise

Tripzo helps curious travellers discover, compare, plan, and book a complete journey without stitching together disconnected tools. The working phrase is **Tripzo it.** The experience should feel adventurous, intelligent, friendly, and editorial rather than transactional.

## Primary people

1. **Aanya, the thoughtful explorer** — 25–38, mobile-first, values good taste and clarity, wants inspiration that becomes a realistic plan.
2. **Rohan, the practical planner** — 30–45, coordinates family or group logistics, needs transparent totals, flexible filters, and one source of truth.
3. **Mira, the frequent traveller** — compares routes and loyalty value quickly, expects saved preferences and reliable management tools.
4. **Tripzo operator** — manages supply, exceptions, refunds, content quality, users, and platform health with traceable actions.

## Core journeys

```mermaid
flowchart LR
  Discover --> Search --> Compare --> Details --> Checkout --> Confirmation --> Manage
  Discover --> Assistant --> Itinerary --> Compare
  Search --> Save --> Trip --> Checkout
```

Public visitors can discover destinations, search inventory, compare, inspect detail and use a limited AI assistant. Authentication is required to save, create persistent trips, book, and manage reservations. Admin tools require explicit role-based authorization.

## Functional requirements

- Search stays, flights, and experiences with a consistent query model.
- Show availability, date-based pricing, inclusions, fees, policies, and provider provenance.
- Build multi-item itineraries and save flexible trip drafts.
- Complete guest details, payment handoff, confirmation, cancellation, and post-booking management.
- Provide wishlists and personalised recommendations with user control.
- Give the AI companion narrow application tools for search, trip editing, and recommendation; booking mutations require confirmation and normal domain services.
- Provide admin inventory, booking, user, content, audit, and exception workflows.

## Non-functional requirements

- WCAG 2.2 AA target; keyboard navigation, visible focus, labelled controls, reduced-motion support, and semantic structure.
- Responsive from 360 px upward; desktop-first density without compromised mobile tasks.
- p75 LCP under 2.5 seconds and INP under 200 ms on representative production traffic.
- Idempotent booking/payment mutations, audit history, structured logs, trace IDs, no secrets in clients or logs.
- All monetary values stored as integers with currency; all instants stored in UTC and rendered in context.
- Provider failures degrade clearly and never invent availability or confirmation.

## Dependency map

```mermaid
flowchart TD
  Identity --> Profile
  Destination --> Hotel
  Destination --> Experience
  Hotel --> Search
  Flight --> Search
  Experience --> Search
  Search --> Wishlist
  Search --> Trip
  Search --> Booking
  Inventory --> Booking
  Booking --> Payment
  Booking --> Notification
  Profile --> AI
  Search --> AI
  Trip --> AI
  Admin --> Destination
  Admin --> Inventory
  Admin --> Booking
```

## Out of scope for the Phase 1 foundation

Live supplier contracts, production payments, ticket issuance, real booking inventory, trained recommendation models, and public launch readiness. Phase 1 creates reviewed designs, contracts, and runnable technical foundations only.
