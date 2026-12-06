# Sunrise Clinic Booking

Online appointment booking with WhatsApp confirmations and reminders for Sunrise Dental's clinics. **What & why:** see [PROJECT.md](PROJECT.md).

## Stack
- Next.js (web app and API) · TypeScript · Node 22
- PostgreSQL via Drizzle ORM (AWS RDS in production)
- Background worker (`src/server/jobs/worker.ts`) for reminders
- WhatsApp messages via MSG91
- Hosting: Docker on AWS ECS (ap-south-1), secrets in AWS SSM Parameter Store

## Prerequisites
- Node 22 and pnpm 9 (`corepack enable` gives you the right pnpm)
- A local PostgreSQL database (TODO: add a `docker-compose.yml` or document the local DB setup)

## Quickstart
```bash
pnpm install
cp .env.example .env.local      # fill in DATABASE_URL and AUTH_SECRET; see docs/ENVIRONMENT.md
pnpm db:migrate
pnpm dev                        # → http://localhost:3000
pnpm worker                     # in a second terminal, for reminders
```
Keep `MESSAGING_MODE=console` locally: messages are printed to the terminal instead of sent.

## Scripts
| Command | What it does |
|---|---|
| `pnpm dev` | Run the web app locally |
| `pnpm worker` | Run the reminder worker |
| `pnpm test` | Run tests (Vitest) |
| `pnpm build` | Production build |
| `pnpm db:migrate` | Apply database migrations (Drizzle) |

## Folders
- `src/app` — routes and pages
- `src/server` — services, database, jobs
- `docs/` — architecture, environment, runbooks, specs, handover

## Docs
[Handover](docs/HANDOVER.md) · [Architecture](docs/ARCHITECTURE.md) · [Environment](docs/ENVIRONMENT.md) · [Deploy & rollback](docs/runbooks/deployment.md) · [Incidents](docs/runbooks/incident-response.md) · [Specs](docs/specs/) · [Glossary](docs/GLOSSARY.md) · [Agent rules](AGENTS.md)
