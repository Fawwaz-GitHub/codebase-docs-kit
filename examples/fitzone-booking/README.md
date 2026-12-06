# FitZone Class Booking

Responsive web app for FitZone (Pune, 3 branches): members book group classes, trainers see rosters, the owner gets monthly attendance reports. **What & why:** see [PROJECT.md](PROJECT.md).

## Stack
- **App:** Next.js (App Router) · TypeScript · Tailwind CSS
- **Database:** Postgres on Neon · Drizzle ORM + drizzle-kit migrations
- **Hosting:** Vercel (preview deploy per PR, production from `main`)

## Prerequisites
- Node.js — TODO: pin version (e.g. in `.nvmrc`) when scaffolding
- pnpm — TODO: confirm package manager (assumed pnpm)
- A Neon database (dev branch) connection string

## Quickstart
> No code yet. These are the intended commands; update them once the app is scaffolded. TODO: verify every command against `package.json`.

```bash
pnpm install
cp .env.example .env.local        # set DATABASE_URL to your Neon dev branch
pnpm db:migrate                   # apply Drizzle migrations
pnpm db:seed                      # fake branches, classes, members (never real data)
pnpm dev                          # → http://localhost:3000
```

## Scripts
| Command | What it does |
|---|---|
| `pnpm dev` | Run locally |
| `pnpm build` | Production build |
| `pnpm test` | Run tests (TODO: pick runner — Vitest assumed) |
| `pnpm lint` / `pnpm typecheck` | Static checks |
| `pnpm db:generate` | Generate a migration from schema changes (`drizzle-kit generate`) |
| `pnpm db:migrate` | Apply migrations (`drizzle-kit migrate`) |
| `pnpm db:seed` | Seed fake data |

## Folders (planned)
- `src/app/` — routes: member, trainer and owner areas
- `src/components/ui/` — shared UI components
- `src/server/` — data access and business rules (bookings, attendance, reports)
- `src/db/` — Drizzle schema; `drizzle/` — generated migrations
- `docs/` — architecture, glossary, data rules, decisions, specs

## Docs
[Project](PROJECT.md) · [Agent rules](AGENTS.md) · [Design](DESIGN.md) · [Architecture](docs/ARCHITECTURE.md) · [Glossary](docs/GLOSSARY.md) · [Data](docs/DATA.md) · [Decisions](docs/decisions/) · [Specs](docs/specs/)
