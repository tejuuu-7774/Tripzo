# Tripzo

Tripzo is a travel discovery and booking platform foundation spanning stays, flights, experiences, destinations, trip planning, AI assistance, accounts, and administration.

## Start locally

```bash
pnpm install
cp .env.example .env
# Replace both placeholder password values in .env with the same local secret.
docker compose up -d
pnpm --filter @tripzo/api prisma:migrate
pnpm --filter @tripzo/api prisma:seed
pnpm dev
```

- Web: http://localhost:3000
- API health: http://localhost:4000/api/v1/health
- PostgreSQL: localhost:5432
- Redis: localhost:6379

## Quality checks

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

Phase 1 deliverables and the manual approval tracker live in [`docs/phase-1-report.md`](docs/phase-1-report.md). No Phase 2 work should begin until the owner approves the acceptance gates.

## DBeaver (local PostgreSQL)

- Host: `localhost`
- Port: `5432`
- Database: `tripzo`
- Username: `tripzo`
- Password: the local value you set as `POSTGRES_PASSWORD` in the ignored `.env`
- SSL: disabled for local development

Never commit `.env` or include its contents in screenshots or reports.
