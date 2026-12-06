# AGENTS.md

Rules for AI coding agents (and humans) working on this repo. This file is the source of truth; `CLAUDE.md` points here.

## Start here
1. Read `PROJECT.md` — goals, **non-goals**, priorities. Don't build anything listed as a non-goal (no payments/Razorpay, no native app, no push notifications).
2. Use the terms in `docs/GLOSSARY.md` for names in code, database and UI (e.g. `ClassSession`, `Booking` — never "slot", "appointment" or "reservation").
3. For anything bigger than a bug fix, work from `docs/specs/NNN-name/`. If there's no spec, write `spec.md` first from `docs/specs/_template.md` and ask for approval before coding.
4. Check `docs/decisions/` before changing the stack, hosting, auth or data model. Don't "improve" an accepted decision — propose a new ADR.

## Project map (planned — update when scaffolded)
- `src/app/` — Next.js App Router routes: `(member)/`, `trainer/`, `owner/`
- `src/components/ui/` — shared UI components (see `DESIGN.md`)
- `src/server/` — business rules and data access: bookings, attendance, reports. Only this layer touches the DB
- `src/db/schema.ts` — Drizzle schema · `drizzle/` — generated migrations (never hand-edit applied ones)
- `docs/` — architecture, glossary, data rules, decisions, specs

## Commands (TODO: verify against `package.json` once scaffolded)
- Install: `pnpm install` · Dev: `pnpm dev`
- Test all: `pnpm test` · One file: `pnpm test <path>`
- Lint: `pnpm lint` · Typecheck: `pnpm typecheck`
- Build: `pnpm build`
- New migration: edit `src/db/schema.ts`, then `pnpm db:generate` · Apply: `pnpm db:migrate`
- Seed fake data: `pnpm db:seed`

## Conventions
- TypeScript strict. No `any` without a comment explaining why.
- Server Components by default; `"use client"` only for interactive parts.
- Mutations go through Server Actions (or route handlers) that call functions in `src/server/`. Validate all input with Zod at that boundary.
- **Every server action / route checks the user's role and branch access** before reading or writing data — use the single auth helper (TODO: name it once auth is chosen; see open question in PROJECT.md).
- **Capacity is enforced in the database transaction**, not just in the UI: booking = lock/check the `ClassSession` row and count active bookings in one transaction. Two members must never get the last spot.
- **Time:** store `timestamptz` in UTC; display in `Asia/Kolkata`. Never use the server's local time. Use one date helper module for formatting.
- Styling: Tailwind with the semantic tokens from `DESIGN.md`; no raw hex values, no new one-off components inside features.
- Mobile first: build and check every screen at 360px wide first.

## Guardrails — never
- Add payment, Razorpay, checkout or invoice code (non-goal; payments stay on Razorpay links).
- Edit a migration that has already been applied/merged — create a new one. No destructive migration (drop/rename column) without a spec and human approval.
- Run migrations against the production Neon branch from a local machine.
- Commit `.env*` files or hardcode secrets / connection strings.
- Use real member, trainer or FitZone business data in fixtures, seeds, tests, logs, screenshots or prompts. Use fake names and `+91 90000 0000x`-style placeholder phones.
- Log personal data (phone numbers, emails) — log IDs instead.
- Add a dependency without justifying it in the PR. Prefer what's already in the stack.

## Stop and ask a human when
- The spec is ambiguous or conflicts with `PROJECT.md` (especially the open questions listed there).
- A change touches auth/roles, data deletion, member personal data, or anything near a non-goal.
- A change would alter the stack or hosting in `docs/decisions/`.

## Definition of done
1. `pnpm typecheck && pnpm lint && pnpm test` pass.
2. New behaviour has tests — booking/cancellation rules, capacity and permission checks always do. Acceptance criteria ticked in the spec.
3. Screen checked at mobile (360px) and desktop widths; loading, empty and error states present.
4. Schema change → migration generated and `docs/DATA.md` updated. New env var → `.env.example` updated.
5. Vercel preview deploy builds.

## Commits & PRs
- Small PRs, one spec task or bug each. Conventional commits (`feat:`, `fix:`, `chore:`, `docs:`).
- PR description: what & why, linked spec, how tested, screenshots for UI.

## More context
UI: `DESIGN.md` · Architecture: `docs/ARCHITECTURE.md` · Terms: `docs/GLOSSARY.md` · Data: `docs/DATA.md` · Decisions: `docs/decisions/`
