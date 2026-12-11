# Tripzo

Tripzo is a travel discovery and booking platform foundation spanning stays, flights, experiences, destinations, trip planning, AI assistance, accounts, and administration.

## Local development

Deployment configuration is managed separately in Vercel, Render, Neon, and Upstash. The workflow below uses only the local PostgreSQL and Redis services defined in `docker-compose.yml`; never copy production credentials into the local `.env`.

### Prerequisites

- GNU Make
- Node.js and Corepack
- Docker Desktop on macOS, or Docker Engine with Docker Compose v2 on Linux

The repository pins pnpm in `package.json`. Make targets invoke that version through Corepack, so a separate global pnpm installation is not required.

### First-time setup

```bash
make setup
# Edit .env and replace both local password placeholders with the same secret.
make db-up
make db-migrate
make db-seed
make dev
```

`make setup` checks the required tools, installs dependencies using the frozen lockfile, and creates `.env` from `.env.example` only when `.env` does not already exist. It does not start services or modify a database.

The local `.env` must contain:

- `POSTGRES_PASSWORD`: a local-only password chosen by the developer.
- `DATABASE_URL`: the provided localhost PostgreSQL URL with the same password.
- `DIRECT_URL`: optional locally; leave blank to use `DATABASE_URL` for Prisma commands.
- `REDIS_URL`: keep the provided local Redis URL.
- `NEXT_PUBLIC_API_URL`, `PORT`, and `WEB_ORIGIN`: the provided localhost application values.

`.env` is ignored by Git. `.env.example` contains documentation placeholders only and must never contain Neon, Upstash, Vercel, or Render secrets.

### Local services and application

Start or stop the local database services without deleting their persisted PostgreSQL data:

```bash
make db-up
make db-down
```

Apply existing migrations and load the configured demo seed data:

```bash
make db-migrate
make db-seed
```

Start the Next.js frontend and NestJS backend together:

```bash
make dev
```

- Web: http://localhost:3000
- API health: http://localhost:4000/api/v1/health
- PostgreSQL: localhost:5432
- Redis: localhost:6379

### Makefile command reference

Run `make help` for the complete command list. The main groups are:

- Setup: `make setup`, `make install`, `make env`, and `make doctor`.
- Infrastructure: `make db-up` and `make db-down`.
- Database: `make db-migrate`, `make db-seed`, and the guarded local-only `make db-reset`.
- Application: `make dev` and `make build`.
- Validation: `make lint`, `make typecheck`, `make test`, and `make check`.
- Cleanup: `make clean` removes generated build/test artifacts, never dependencies, source files, `.env`, or Docker data.

`make db-reset` is destructive only to the local `tripzo` database. It refuses non-local database hosts and requires typing `RESET-LOCAL-TRIPZO`; Docker volumes are not deleted.

## Quality checks

```bash
make check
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

## Troubleshooting

- Run `make doctor` to verify Make, Node.js, Corepack, the pinned pnpm version, Docker, and Docker Compose.
- If Docker is installed but unavailable, start Docker Desktop or the Docker daemon, then retry `make doctor`.
- Run `docker compose ps` to inspect PostgreSQL and Redis health.
- Run `docker compose logs postgres redis` to inspect local infrastructure logs without printing `.env` values.
- If dependencies are out of sync with the lockfile, run `make install`.
- If `.env` is missing, run `make env`; an existing file is always preserved.
