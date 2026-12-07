# Database design

```mermaid
erDiagram
  USER ||--o{ BOOKING : makes
  USER ||--o{ TRIP : plans
  USER ||--o{ WISHLIST_ITEM : saves
  DESTINATION ||--o{ HOTEL : contains
  DESTINATION ||--o{ EXPERIENCE : offers
  HOTEL ||--o{ ROOM_TYPE : defines
  ROOM_TYPE ||--o{ INVENTORY : has
  FLIGHT ||--o{ INVENTORY : has
  EXPERIENCE ||--o{ INVENTORY : has
  BOOKING ||--|{ BOOKING_ITEM : contains
  INVENTORY ||--o{ BOOKING_ITEM : reserves
  BOOKING ||--o{ BOOKING_TRANSITION : records
```

The proposal is encoded in `apps/api/prisma/schema.prisma`. Inventory is date-grained with remaining capacity and price snapshots; a production implementation will reserve capacity atomically and introduce hold expiry. Booking items snapshot unit price so historical totals do not change when inventory pricing changes. `BookingTransition` is append-only audit history.

## Local verified state

The initial migration under `apps/api/prisma/migrations` creates 12 domain tables plus Prisma migration history with foreign keys, unique constraints and search-oriented indexes. The idempotent seed creates labelled demo records: one traveller, Jaipur and Udaipur destinations, Saffron Courtyard, a room/inventory row and a Rajasthan trip.

### DBeaver connection

| Setting  | Value                                                                        |
| -------- | ---------------------------------------------------------------------------- |
| Driver   | PostgreSQL                                                                   |
| Host     | `localhost`                                                                  |
| Port     | `5432`                                                                       |
| Database | `tripzo`                                                                     |
| Username | `tripzo`                                                                     |
| Password | Local `POSTGRES_PASSWORD` value from ignored `.env` (not printed in reports) |
| SSL      | Disabled for local development                                               |

Before migrations are approved, refine: traveller/contact models, payment attempts/refunds, provider sync cursors, hotel policies/amenities/media, flight segments/fare rules, experience sessions, taxes/fees, promo allocation, outbox events, audit actor foreign keys, soft-delete/retention policy, and timezone rules for local inventory dates.
