SHELL := /bin/sh
.DEFAULT_GOAL := help

PNPM := corepack pnpm
LOCAL_DATABASE_HOSTS := localhost 127.0.0.1 ::1 [::1]

.PHONY: help setup install env doctor db-up db-down db-migrate db-seed db-reset dev build lint typecheck test check clean

help: ## Display all available commands and descriptions
	@printf "Tripzo local development commands:\n\n"
	@awk 'BEGIN { FS = ":.*## " } /^[a-zA-Z0-9_-]+:.*## / { printf "  %-16s %s\n", $$1, $$2 }' $(MAKEFILE_LIST)

setup: doctor install env ## Install dependencies and prepare local configuration
	@printf "\nSetup complete. Before starting Tripzo:\n"
	@printf "  1. Set a local-only password in POSTGRES_PASSWORD in .env.\n"
	@printf "  2. Put the same password in the local DATABASE_URL in .env.\n"
	@printf "  3. Run: make db-up\n"
	@printf "  4. Run: make db-migrate && make db-seed\n"
	@printf "  5. Run: make dev\n"

install: ## Install dependencies with the pinned pnpm version and frozen lockfile
	$(PNPM) install --frozen-lockfile

env: ## Create .env from .env.example without overwriting an existing file
	@if [ -e .env ]; then \
		printf ".env already exists; leaving it unchanged.\n"; \
	else \
		cp .env.example .env; \
		printf "Created .env from .env.example. Replace both local password placeholders with the same local secret.\n"; \
	fi

doctor: ## Check required tools and display their versions
	@set -eu; \
	missing=0; \
	for tool in make node corepack docker; do \
		if ! command -v "$$tool" >/dev/null 2>&1; then \
			printf "ERROR: %s is required but was not found.\n" "$$tool" >&2; \
			missing=1; \
		fi; \
	done; \
	if [ "$$missing" -ne 0 ]; then exit 1; fi; \
	if ! docker compose version >/dev/null 2>&1; then \
		printf "ERROR: Docker Compose v2 is required (the 'docker compose' command).\n" >&2; \
		exit 1; \
	fi; \
	if ! docker info >/dev/null 2>&1; then \
		printf "ERROR: Docker is installed, but its daemon is not running. Start Docker and retry.\n" >&2; \
		exit 1; \
	fi; \
	expected_pnpm="$$(node -p "require('./package.json').packageManager.split('@').pop()")"; \
	actual_pnpm="$$(corepack pnpm --version)"; \
	if [ "$$actual_pnpm" != "$$expected_pnpm" ]; then \
		printf "ERROR: Corepack resolved pnpm %s; this project requires pnpm %s.\n" "$$actual_pnpm" "$$expected_pnpm" >&2; \
		exit 1; \
	fi; \
	printf "Make: %s\n" "$$(make --version | sed -n '1p')"; \
	printf "Node.js: %s\n" "$$(node --version)"; \
	printf "Corepack: %s\n" "$$(corepack --version)"; \
	printf "pnpm (pinned): %s\n" "$$actual_pnpm"; \
	printf "Docker: %s\n" "$$(docker --version)"; \
	printf "Docker Compose: %s\n" "$$(docker compose version --short)"

db-up: ## Start the local PostgreSQL and Redis services
	docker compose up -d postgres redis

db-down: ## Stop local PostgreSQL and Redis without deleting their data
	docker compose stop postgres redis

db-migrate: ## Apply existing Prisma migrations to the local database
	$(PNPM) --filter @tripzo/api prisma:migrate

db-seed: ## Seed the local database with the existing Prisma seed script
	cd apps/api && node --env-file=../../.env --import tsx prisma/seed.ts

db-reset: ## Reset only the local database after a typed confirmation
	@set -eu; \
	if [ ! -f .env ]; then \
		printf "ERROR: .env is required. Run 'make env' and configure local values first.\n" >&2; \
		exit 1; \
	fi; \
	node --env-file=.env -e 'const allowed = new Set(process.argv.slice(1)); const raw = process.env.DIRECT_URL?.trim() || process.env.DATABASE_URL; if (!raw) { console.error("ERROR: DATABASE_URL is not configured."); process.exit(1); } let url; try { url = new URL(raw); } catch { console.error("ERROR: The configured database URL is invalid."); process.exit(1); } if (!allowed.has(url.hostname) || url.pathname !== "/tripzo") { console.error("ERROR: Refusing to reset a non-local or unexpected database. Expected the local tripzo database."); process.exit(1); }' $(LOCAL_DATABASE_HOSTS); \
	printf "WARNING: This permanently deletes and recreates all data in the LOCAL tripzo PostgreSQL database.\n"; \
	printf "Docker volumes will not be deleted. Type RESET-LOCAL-TRIPZO to continue: "; \
	read answer; \
	if [ "$$answer" != "RESET-LOCAL-TRIPZO" ]; then \
		printf "Database reset cancelled.\n"; \
		exit 1; \
	fi; \
	$(PNPM) --filter @tripzo/api exec prisma migrate reset --force

dev: ## Start the frontend and backend in development mode
	$(PNPM) dev

build: ## Run all production builds
	$(PNPM) build

lint: ## Run all lint checks
	$(PNPM) lint

typecheck: ## Run all TypeScript checks
	$(PNPM) typecheck

test: ## Run all existing tests
	$(PNPM) test

check: ## Run formatting, lint, typecheck, tests, and production builds
	$(PNPM) format:check
	$(PNPM) lint
	$(PNPM) typecheck
	$(PNPM) test
	$(PNPM) build

clean: ## Remove generated build and test artifacts without deleting dependencies or data
	rm -rf .turbo apps/api/dist apps/api/coverage apps/web/.next apps/web/coverage packages/*/dist packages/*/coverage
	find . -name '*.tsbuildinfo' -not -path './node_modules/*' -delete
