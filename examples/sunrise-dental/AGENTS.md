# AGENTS.md

Rules for AI coding agents (and people) working on this repo. This is the source of truth for agent rules; other tool files should only point here.

## Start here
1. Read `PROJECT.md`: goals, **non-goals**, priorities. Don't build anything listed as a non-goal (payments, mobile apps, medical records).
2. Use the terms in `docs/GLOSSARY.md` for names in code and UI.
3. For anything bigger than a bug fix, work from `docs/specs/<NNN-feature>/`. If there's no spec, write `spec.md` first (copy the shape of the existing ones) and ask for approval before coding.

## Project map
- `src/app` — Next.js routes and pages (patient booking flow, staff screens)
- `src/server` — services, database (Drizzle), and jobs
- `src/server/jobs/worker.ts` — background worker that sends WhatsApp reminders; runs as its own process
- `docs/` — architecture, environment, runbooks, handover, specs

## Commands
Package manager is **pnpm 9** (`packageManager` in `package.json`); Node 22 (`Dockerfile`). Don't use npm or yarn.
- Install: `pnpm install`
- Dev (web): `pnpm dev` · Worker: `pnpm worker`
- Test all: `pnpm test` · One file: `pnpm test <path>`
- Build: `pnpm build`
- Apply migrations: `pnpm db:migrate`
- New migration: TODO: verify — usually `pnpm drizzle-kit generate` after editing the schema
- Lint / typecheck: no scripts exist yet. TODO: add `lint` and `typecheck` scripts; until then run `pnpm exec tsc --noEmit`.

## Conventions
- Booking rules (slot availability, double-booking prevention) live in `src/server`, never in UI code. TODO: name the constraint/lock that prevents double-bookings so nobody removes it.
- Clinics are in `Asia/Kolkata`. TODO: verify and state how times are stored (UTC `timestamptz` recommended).
- Locally, keep `MESSAGING_MODE=console` so no real WhatsApp messages are sent.

## Guardrails — never
- Edit a migration that has already been merged — create a new one.
- Write a migration that drops or renames a column in one step — expand, migrate data, then contract in a later release.
- Use real patient data (names, phone numbers) in fixtures, tests, logs, screenshots, or prompts.
- Log phone numbers, patient names, or message bodies.
- Commit `.env*` files or hardcode secrets. Production secrets live only in AWS SSM.
- Point a local or test run at the production database.
- Add a dependency without justifying it in the PR.

## Stop and ask a human when
- The spec is ambiguous or conflicts with `PROJECT.md`.
- A change touches booking/availability logic, patient data, data deletion, auth, or a non-goal.
- A migration would lock or rewrite a large table.

## Definition of done
1. `pnpm exec tsc --noEmit && pnpm test` pass (switch to the lint/typecheck scripts once added).
2. New behaviour has tests; double-booking and reminder logic changes always do.
3. User-facing change → `CHANGELOG.md` under "Unreleased".
4. New env var → `.env.example`, `docs/ENVIRONMENT.md`, and the SSM parameter in each environment.

## More context
Architecture: `docs/ARCHITECTURE.md` · Env vars: `docs/ENVIRONMENT.md` · Deploy: `docs/runbooks/deployment.md` · Incidents: `docs/runbooks/incident-response.md` · Handover: `docs/HANDOVER.md`
