# Domain boundaries

Each future module owns its application services and persistence adapter: identity, users, destinations, hotels, flights, experiences, search, bookings, payments, trips, wishlists, notifications, AI, admin, and integrations.

The AI module calls explicitly exposed application tools. It never imports Prisma repositories or reads domain tables directly.
