# Engineering architecture

## System

```mermaid
flowchart LR
  Browser[Next.js web] -->|REST /api/v1| API[NestJS modular monolith]
  API --> PG[(PostgreSQL)]
  API --> Redis[(Redis)]
  API --> Queue[BullMQ workers]
  API --> Providers[Travel and payment adapters]
  AI[AI application module] --> Tools[Controlled application tools]
  Tools --> API
```

The initial deployment is a modular monolith: one API runtime with enforced code boundaries, one relational database, and separately scalable workers. This avoids premature distributed transactions while keeping extraction paths clear.

## Phase 1 implementation boundary

The running Phase 1 foundation includes configuration validation, Prisma's PostgreSQL adapter, an ioredis client, dependency-aware health checks, the initial migration and an idempotent demo seed. The domain modules, queues, provider adapters, authentication and payment boundaries below are the reviewed target architecture; they are not presented as implemented product workflows.

## Backend boundaries

Identity, User, Destination, Hotel, Flight, Experience, Search, Booking, Payment, Trip, Wishlist, Notification, AI, Admin, and Integration modules expose application services. A module may use another module only through exported services or events—not its repository.

Booking owns the reservation state machine and transaction boundary. Inventory owns availability. Payment owns attempts and provider reconciliation. Integrations translate provider contracts into internal types. AI has no database adapter; it invokes allow-listed tools with the current user and authorization context.

## API conventions

- Versioned base path `/api/v1`; plural resources; JSON request/response.
- Success envelope: `{ data, meta? }`. Error envelope: `{ error: { code, message, details?, traceId } }`.
- Cursor pagination for evolving feeds; offset only for bounded admin tables.
- `Idempotency-Key` required for booking, payment, and cancellation commands.
- Optimistic concurrency via version/ETag on mutable booking and inventory resources.
- Dates use ISO 8601. Prices use `{ amountMinor, currency }`.

## Authentication and authorization

Use an external OpenID Connect provider with short-lived, HTTP-only, secure, same-site session cookies. Rotate sessions and protect state-changing requests against CSRF. Nest guards establish subject, roles, and resource policy. Roles are coarse (`TRAVELLER`, `PARTNER`, `ADMIN`); policies enforce ownership and scoped partner access. Sensitive admin actions require stronger assurance and audit records.

## Reliability and security

- Validate configuration on boot and payloads at the boundary; secrets come from runtime secret storage.
- Booking commands lock/check inventory in a transaction, write an outbox event, and return a stable reference.
- Workers retry with exponential backoff and dead-letter handling. Provider webhooks are signature-checked, deduplicated, and replay-safe.
- Structured JSON logs include trace, actor, module, operation, latency, and safe error code. Never log tokens, payment data, or full traveller documents.
- Rate-limit auth, assistant, search aggregation, and mutation endpoints independently.

## Testing strategy

1. Unit tests for domain policy, pricing, transitions, and mapping.
2. Integration tests against disposable PostgreSQL/Redis for repositories, transactions, and queues.
3. API contract tests for envelopes, auth, idempotency, and provider adapters.
4. Component tests for states and accessibility; Playwright journeys for search, checkout, themes, and management.
5. Visual snapshots at representative desktop/mobile widths for both themes.
6. Load and failure-injection tests before any live inventory launch.

## Decisions

- ADR-001: pnpm + Turborepo for deterministic workspace tasks.
- ADR-002: modular monolith until independently scaling domains is justified by evidence.
- ADR-003: REST first; provider adapters prevent external schemas leaking into domains.
- ADR-004: PostgreSQL source of truth, Redis for cache/locks/queues—not canonical booking state.
- ADR-005: theme tokens are CSS custom properties in one shared package.
