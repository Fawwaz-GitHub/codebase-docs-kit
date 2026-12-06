# ADR-0001: Next.js + Postgres (Drizzle) + Tailwind, hosted on Vercel + Neon

- **Status:** Accepted
- **Date:** 2026-12-06
- **Deciders:** Developer. TODO: client sign-off (owner) — note whether hosting accounts are in FitZone's name or the developer's.

## Context
FitZone needs a responsive web app (no native app) for 3 branches, built by one developer in 8 weeks, live by 1 March 2027. Mostly built with Claude Code, so a mainstream, well-documented stack matters. Traffic is small (one gym chain), data is relational (branches, classes, bookings) and booking capacity needs transactional guarantees.

## Options considered
1. **Next.js + Postgres/Drizzle + Tailwind on Vercel + Neon** — one codebase for UI and server, managed hosting with preview deploys, real relational DB with transactions, typed schema and SQL migrations, very familiar to AI coding agents / two vendors' pricing and accounts to manage, serverless DB connection quirks.
2. **Separate API (e.g. Express/Nest) + React SPA** — clear split / twice the deploy and code surface for one developer.
3. **Low-code / booking SaaS for gyms** — fastest / doesn't match the client's request for a custom app and owner reports; monthly per-member cost.

## Decision
Option 1: Next.js (App Router, TypeScript), Tailwind CSS, Postgres on Neon via Drizzle ORM and drizzle-kit migrations, deployed on Vercel. Region: TODO — prefer Mumbai for both (Vercel `bom1`, Neon `aws-ap-south-1`).

## Consequences
- ✅ One repo and one deploy; preview deploys per PR for client review/UAT.
- ✅ Postgres transactions make capacity checks safe; Neon branches give isolated dev/preview databases.
- ⚠️ Serverless connections: use Neon's serverless driver / pooled connection string, not a long-lived pool.
- ⚠️ Recurring hosting costs and account ownership must be agreed with the client before go-live (goes into `docs/HANDOVER.md`).
- ⚠️ Auth is not decided by this ADR — see ADR-0002 (TODO).
