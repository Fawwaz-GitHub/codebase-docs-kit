# Markdown Files for a Modern, AI-Assisted Codebase

> A practical guide to the `.md` files a project needs when it's built with AI coding agents: what each file is for, **when** to add it, what it **must / should / can** contain, **why** it matters, and an example you can copy.
>
> Works for any kind of project: **client work**, **SaaS products**, **open source**, **internal tools**, **libraries / SDKs**, **mobile apps**.

---

## Table of Contents

1. [Why Docs Matter More When AI Writes Code](#1-why-docs-matter-more-when-ai-writes-code)
2. [How to Read This Guide](#2-how-to-read-this-guide)
3. [The Golden Rule](#3-the-golden-rule)
4. [The Five Layers of Project Context](#4-the-five-layers-of-project-context)
5. [Pick Your Project Type](#5-pick-your-project-type)
6. [Phase Roadmap at a Glance](#6-phase-roadmap-at-a-glance)
7. [Recommended Codebase Structure](#7-recommended-codebase-structure)
8. [Phase 0 — Start (Before the First Feature)](#8-phase-0--start-before-the-first-feature)
   - [PROJECT.md — what this is and why it exists](#projectmd)
   - [README.md](#readmemd)
   - [AGENTS.md](#agentsmd)
   - [CLAUDE.md and other tool-specific files](#claudemd-and-other-tool-specific-files)
   - [DESIGN.md](#designmd)
   - [docs/ARCHITECTURE.md](#docsarchitecturemd)
   - [docs/GLOSSARY.md](#docsglossarymd)
9. [Phase 1 — Build the First Version](#9-phase-1--build-the-first-version)
   - [docs/specs/ — feature specs for agents](#docsspecs)
   - [docs/decisions/ — ADRs](#docsdecisions)
   - [docs/DEVELOPMENT.md](#docsdevelopmentmd)
   - [docs/TESTING.md](#docstestingmd)
   - [docs/DATA.md](#docsdatamd)
   - [docs/API.md](#docsapimd)
   - [docs/ENVIRONMENT.md](#docsenvironmentmd)
   - [.github/PULL_REQUEST_TEMPLATE.md](#githubpull_request_templatemd)
   - [Agent commands, prompts and skills](#agent-commands-prompts-and-skills)
10. [Phase 2 — Before Real Users (Launch / Release / Handover)](#10-phase-2--before-real-users-launch--release--handover)
    - [SECURITY.md](#securitymd)
    - [CHANGELOG.md](#changelogmd)
    - [docs/AUTH.md](#docsauthmd)
    - [docs/runbooks/deployment.md](#docsrunbooksdeploymentmd)
    - [docs/runbooks/incident-response.md](#docsrunbooksincident-responsemd)
    - [Type-specific: BILLING.md (SaaS)](#docsbillingmd-saas)
    - [Type-specific: HANDOVER.md (client work)](#docshandovermd-client-work)
    - [Type-specific: LICENSE, CONTRIBUTING.md, CODE_OF_CONDUCT.md (open source)](#license-contributingmd-code_of_conductmd-open-source)
    - [Type-specific: docs/USAGE.md (libraries / SDKs)](#docsusagemd-libraries--sdks)
11. [Phase 3 — Grow, Scale, Maintain](#11-phase-3--grow-scale-maintain)
    - [CONTRIBUTING.md (teams)](#contributingmd-teams)
    - [docs/ONBOARDING.md](#docsonboardingmd)
    - [docs/OBSERVABILITY.md](#docsobservabilitymd)
    - [docs/postmortems/](#docspostmortems)
    - [docs/COMPLIANCE.md](#docscompliancemd)
    - [Nested AGENTS.md files](#nested-agentsmd-files)
    - [Open source extras: GOVERNANCE.md, SUPPORT.md](#open-source-extras-governancemd-supportmd)
12. [Other Situational Files](#12-other-situational-files)
13. [Anti-Patterns to Avoid](#13-anti-patterns-to-avoid)
14. [Maintenance Checklist](#14-maintenance-checklist)

---

## 1. Why Docs Matter More When AI Writes Code

When a human writes code, intent lives in their head. When an AI agent writes code, **intent only exists if it's written down.** An agent starts every session knowing nothing about your project:

| Without written context, an agent will… | The file that prevents it |
|---|---|
| Build features nobody asked for, or solve the wrong problem | `PROJECT.md` (goals and **non-goals**) |
| Run the wrong commands, use the wrong test runner | `AGENTS.md` |
| Produce generic, inconsistent UI | `DESIGN.md` |
| Put code in the wrong place, break boundaries | `docs/ARCHITECTURE.md` |
| Misname domain concepts ("customer" vs "client" vs "account") | `docs/GLOSSARY.md` |
| Guess at requirements and fill gaps with assumptions | `docs/specs/` |
| Re-open settled decisions ("let's switch to MongoDB") | `docs/decisions/` |
| Edit applied migrations, commit secrets, skip auth checks | Guardrails in `AGENTS.md`, `docs/DATA.md`, `docs/AUTH.md` |

The payoff runs both ways: the same files that steer agents also onboard humans, answer client questions, and survive the original author leaving.

---

## 2. How to Read This Guide

Each file section uses the same layout:

| Label | Meaning |
|---|---|
| **Phase** | When to create it |
| **Applies to** | Which project types need it |
| **Audience** | Who reads it (humans, AI agents, clients, users, contributors, auditors) |
| **MUST have** | Without this, the file fails its purpose |
| **SHOULD have** | Default yes, unless you have a reason |
| **CAN have** | Add when it solves a real problem |
| **Why** | The problem this file prevents |
| **Example** | A realistic starter to copy and adapt |

Examples use a mix of project types on purpose, so you can see how the same file adapts.

---

## 3. The Golden Rule

> **Add a doc only when one of these triggers fires:**
> 1. Someone — you, a teammate, a client, or an AI agent — got something wrong or asked the same question **twice**.
> 2. A decision would be **expensive to reverse**.
> 3. Something can **break in production**, **cost money**, or **leak data**.

**Corollaries**
- **Docs live in the repo**, so they change in the same pull request as the code — and agents can actually read them.
- **Generate** what can be generated (API reference, DB diagrams). Hand-write only the *why* and the *rules*.
- **Short beats complete.** Agent-facing files are loaded into context every session; every extra line costs tokens and dilutes the rules that matter.
- **One source of truth per topic.** Other files link to it instead of repeating it.

---

## 4. The Five Layers of Project Context

Think of your docs as layers. Each answers one question. Agents (and people) need them roughly in this order.

| Layer | Question it answers | Key files |
|---|---|---|
| **1. Why** | What is this, who is it for, why does it exist, what does success look like? | `PROJECT.md` |
| **2. What** | What exactly are we building, feature by feature? What do our words mean? | `docs/specs/`, `docs/GLOSSARY.md` |
| **3. How** | How is it built, structured, styled, and tested? Which decisions are settled? | `AGENTS.md`, `docs/ARCHITECTURE.md`, `DESIGN.md`, `docs/decisions/`, `docs/DATA.md`, `docs/API.md`, `docs/TESTING.md` |
| **4. Operate** | How do we run, ship, secure, and fix it? | `docs/runbooks/`, `SECURITY.md`, `docs/OBSERVABILITY.md`, `CHANGELOG.md` |
| **5. Collaborate** | How do people (and agents) contribute, hand over, and join? | `CONTRIBUTING.md`, `docs/ONBOARDING.md`, `docs/HANDOVER.md`, PR template |

**The most commonly missing layer is #1.** Teams jump straight to "how" — and agents happily build the wrong thing, very efficiently.

---

## 5. Pick Your Project Type

Your project type changes which files matter. Core files (✅) apply to everyone.

| File | Client work | SaaS | Open source | Internal tool | Library / SDK |
|---|---|---|---|---|---|
| `PROJECT.md` | ✅ | ✅ | ✅ | ✅ | ✅ |
| `README.md` | ✅ | ✅ | ✅ (critical) | ✅ | ✅ (critical) |
| `AGENTS.md` | ✅ | ✅ | ✅ | ✅ | ✅ |
| `DESIGN.md` | ✅ if UI | ✅ if UI | ✅ if UI | Can | ❌ usually |
| `docs/ARCHITECTURE.md` | ✅ | ✅ | ✅ | ✅ | ✅ |
| `docs/GLOSSARY.md` | ✅ (client's language) | ✅ | Should | Should | Should |
| `docs/specs/` | ✅ (maps to scope) | ✅ | Should (RFCs) | ✅ | Should |
| `docs/decisions/` | ✅ | ✅ | ✅ | ✅ | ✅ |
| `docs/DATA.md` | If data store | ✅ | If data store | If data store | ❌ usually |
| `docs/API.md` | If API | ✅ | If API | If API | → `docs/USAGE.md` |
| `SECURITY.md` | ✅ | ✅ | ✅ | Should | ✅ |
| `CHANGELOG.md` | ✅ (client comms) | ✅ | ✅ | Should | ✅ (critical — semver) |
| `docs/AUTH.md` | If users | ✅ | If users | If users | ❌ |
| `docs/runbooks/` | ✅ (if you operate it) | ✅ | If hosted | ✅ | ❌ usually |
| `docs/BILLING.md` | Rarely | ✅ | ❌ | ❌ | ❌ |
| `docs/HANDOVER.md` | ✅ (critical) | ❌ | ❌ | When team changes | ❌ |
| `LICENSE` | Per contract | Proprietary notice | ✅ (critical) | ❌ | ✅ |
| `CONTRIBUTING.md` | Team only | Team only | ✅ (critical) | Team only | ✅ if public |
| `CODE_OF_CONDUCT.md` | ❌ | ❌ | ✅ | ❌ | If public |
| `docs/USAGE.md` | ❌ | ❌ | If library | ❌ | ✅ (critical) |
| `docs/COMPLIANCE.md` | If client requires | ✅ for B2B | ❌ usually | If personal data | ❌ |
| `GOVERNANCE.md`, `SUPPORT.md` | ❌ | ❌ | When community grows | ❌ | If public |

---

## 6. Phase Roadmap at a Glance

Phases are named generically so they fit any project type.

| Phase | Client work | SaaS | Open source | Internal tool |
|---|---|---|---|---|
| **0 — Start** | Contract signed, kickoff | Idea → first commit | First commit | Request approved |
| **1 — First version** | Building milestones | Building MVP | Building v0.x | Building v1 |
| **2 — Before real users** | UAT, go-live, handover | Launch, first paying customer | First public release | Rollout to team |
| **3 — Grow / maintain** | Support retainer, phase 2 contract | Scaling, hiring | Community growth | More teams, more features |

| File | Phase | Requirement |
|---|---|---|
| `PROJECT.md` | 0 | **Must** |
| `README.md` | 0 | **Must** |
| `AGENTS.md` | 0 | **Must** |
| `CLAUDE.md` / tool pointers | 0 | Should |
| `DESIGN.md` | 0 (once UI starts) | **Must** if UI |
| `docs/ARCHITECTURE.md` | 0 | **Must** |
| `docs/GLOSSARY.md` | 0–1 | Should (Must for client/domain-heavy work) |
| `docs/specs/` | 1 | **Must** for agent-driven development |
| `docs/decisions/` | 1 | **Must** |
| `docs/DEVELOPMENT.md` | 1 | Should |
| `docs/TESTING.md` | 1 | Should |
| `docs/DATA.md` | 1 | **Must** if data store |
| `docs/API.md` | 1 | Should (Must if public API) |
| `docs/ENVIRONMENT.md` | 1 | **Must** |
| PR template | 1 | Should |
| Agent commands / skills | 1 | Can |
| `SECURITY.md` | 2 | **Must** |
| `CHANGELOG.md` | 2 | **Must** |
| `docs/AUTH.md` | 2 | **Must** if users |
| `docs/runbooks/*` | 2 | **Must** if you operate it |
| `docs/BILLING.md` | 2 | **Must** for SaaS |
| `docs/HANDOVER.md` | 2 | **Must** for client work |
| `LICENSE` + `CONTRIBUTING.md` + `CODE_OF_CONDUCT.md` | 2 | **Must** for open source |
| `docs/USAGE.md` | 2 | **Must** for libraries |
| `CONTRIBUTING.md` (team) | 3 | Should |
| `docs/ONBOARDING.md` | 3 | Should |
| `docs/OBSERVABILITY.md` | 3 | Should |
| `docs/postmortems/` | 3 (after any incident) | **Must** |
| `docs/COMPLIANCE.md` | 3 (earlier for B2B) | **Must** if handling personal data commercially |
| Nested `AGENTS.md` | 3 | Can |

---

## 7. Recommended Codebase Structure

### 7.1 The universal skeleton

Every project, whatever its type, can start from this:

```
my-project/
├── PROJECT.md                   # Phase 0 — WHAT this is and WHY it exists
├── README.md                    # Phase 0 — front door: how to run it
├── AGENTS.md                    # Phase 0 — instructions for AI agents (source of truth)
├── CLAUDE.md                    # Phase 0 — one-line pointer to AGENTS.md
├── DESIGN.md                    # Phase 0 — visual design system (if there's a UI)
├── CHANGELOG.md                 # Phase 2
├── SECURITY.md                  # Phase 2
├── .env.example
│
├── .github/
│   ├── PULL_REQUEST_TEMPLATE.md # Phase 1
│   └── workflows/               # CI
│
├── .claude/                     # Phase 1 (optional) — tool-specific agent config
│   └── commands/                # reusable prompts, e.g. new-spec.md, review.md
│
├── src/                         # or apps/ + packages/ for a monorepo (see 7.2)
├── tests/
├── scripts/
│
└── docs/
    ├── ARCHITECTURE.md          # Phase 0
    ├── GLOSSARY.md              # Phase 0–1
    ├── DEVELOPMENT.md           # Phase 1
    ├── TESTING.md               # Phase 1
    ├── DATA.md                  # Phase 1
    ├── API.md                   # Phase 1
    ├── ENVIRONMENT.md           # Phase 1
    ├── AUTH.md                  # Phase 2
    ├── specs/                   # Phase 1 — one folder per feature
    │   └── 001-user-invites/
    │       ├── spec.md          #   what & why (requirements, acceptance criteria)
    │       ├── plan.md          #   how (technical approach)
    │       └── tasks.md         #   checklist the agent works through
    ├── decisions/               # Phase 1 — ADRs
    │   └── 0001-use-postgres.md
    ├── runbooks/                # Phase 2
    │   ├── deployment.md
    │   └── incident-response.md
    └── postmortems/             # Phase 3
```

### 7.2 Variant: full-stack app / SaaS (monorepo)

```
my-saas/
├── PROJECT.md · README.md · AGENTS.md · CLAUDE.md · DESIGN.md
├── CHANGELOG.md · SECURITY.md · CONTRIBUTING.md
├── apps/
│   ├── web/                     # frontend (+ AGENTS.md in Phase 3)
│   │   └── src/
│   │       ├── app/             # routes
│   │       ├── features/        # by domain: billing/, team/, settings/
│   │       └── components/
│   ├── api/                     # backend (if separate)
│   │   └── src/{modules,middleware,jobs}/
│   └── admin/                   # internal admin (later)
├── packages/
│   ├── db/                      # schema, migrations, seed
│   ├── ui/                      # design-system components + tokens ← DESIGN.md points here
│   ├── auth/ · billing/ · email/ · shared/ · config/
├── infra/
└── docs/                        # + BILLING.md, COMPLIANCE.md, OBSERVABILITY.md
```

### 7.3 Variant: client project

```
client-acme-portal/
├── PROJECT.md                   # client, problem, scope, out-of-scope, success criteria
├── README.md · AGENTS.md · CLAUDE.md · DESIGN.md (client's brand)
├── CHANGELOG.md                 # doubles as release notes for the client
├── src/ · tests/
└── docs/
    ├── ARCHITECTURE.md · GLOSSARY.md (client's terminology!)
    ├── specs/                   # each spec maps to a scope item / milestone
    ├── decisions/               # include decisions the client approved
    ├── HANDOVER.md              # Phase 2 — what the client's team needs to own it
    └── runbooks/
```

### 7.4 Variant: open-source project / library

```
awesome-lib/
├── PROJECT.md                   # problem, why existing tools fall short, non-goals
├── README.md                    # install + 30-second example (most-read file)
├── AGENTS.md · CLAUDE.md
├── LICENSE · CONTRIBUTING.md · CODE_OF_CONDUCT.md · SECURITY.md
├── CHANGELOG.md                 # semver, every release
├── GOVERNANCE.md · SUPPORT.md   # Phase 3
├── .github/
│   ├── ISSUE_TEMPLATE/{bug_report.md,feature_request.md}
│   └── PULL_REQUEST_TEMPLATE.md
├── src/ · tests/ · examples/
└── docs/
    ├── USAGE.md                 # guides + API reference (or generated site)
    ├── ARCHITECTURE.md
    ├── decisions/               # or rfcs/ for community proposals
    └── specs/
```

**Why these shapes work**
- **Root-level `.md` files** are reserved for files tools and platforms look for by convention (`README`, `AGENTS`, `CLAUDE`, `DESIGN`, `SECURITY`, `CHANGELOG`, `CONTRIBUTING`, `LICENSE`, `CODE_OF_CONDUCT`) plus `PROJECT.md`, which everyone should see first.
- **Everything else goes in `docs/`** — one predictable place.
- **Feature code grouped by domain** (`features/billing/`) rather than by type (`components/`, `hooks/`), so agents change one folder per feature.

---

## 8. Phase 0 — Start (Before the First Feature)

These files exist before the first real feature. They take an afternoon and decide whether every later AI session starts informed or starts guessing.

---

<a id="projectmd"></a>
### PROJECT.md — what this is and why it exists

**Phase:** 0 · **Applies to:** Every project · **Audience:** Everyone — you, teammates, clients, contributors, and every AI agent

**Why:** This is the missing layer in most codebases. README says *how to run it*; AGENTS.md says *how to work on it*; nothing says *what it's for*. Without it:
- Agents optimize for the wrong thing (polishing an admin panel when the client only cares about the public booking flow).
- Scope creeps, because nobody wrote down what is **out** of scope.
- Trade-offs get made inconsistently ("fast or cheap?" is answered differently every week).
- New people — and future you — can't tell why the project exists at all.

`PROJECT.md` is the north star every other doc and every agent decision refers back to.

> Some teams call this `docs/BRIEF.md`, `VISION.md`, or `docs/PRODUCT.md`. The name matters less than having exactly one, at a predictable path, linked from `README.md` and `AGENTS.md`.

**MUST have**
- **One-line summary** — what it is, for whom
- **Project type & context** — client work / SaaS / open source / internal tool / library, and who it's for (client name, target market, community, internal team)
- **The problem** — what's broken or missing today, in the user's terms
- **Who it's for** — primary users and what they're trying to get done
- **Goals** — the 3–5 outcomes that define success
- **Non-goals / out of scope** — what you are deliberately **not** doing (this is the line agents and stakeholders cross most often)
- **Constraints** — deadline, budget, tech mandates, compliance, hosting, team size

**SHOULD have**
- **Success metrics** — how you'll know it worked (numbers where possible)
- **Priorities / trade-off order** — e.g. "Correctness > Simplicity > Speed of delivery > Performance"
- **Stakeholders & decision-makers** — who approves scope, design, releases
- **Current status / milestone** — one line, kept up to date

**CAN have**
- Alternatives considered and why they don't fit (competitors, existing tools)
- Business model (SaaS) or contract summary (client work — never the full contract or pricing)
- Long-term vision, clearly labeled as *not now*
- Links: designs, contract scope doc, market research, issue tracker

**Writing tips**
- Write the problem **before** the solution. If you can't state the problem without mentioning your tech, you don't understand it yet.
- Make non-goals specific: "No mobile app in v1" beats "Keep it simple."
- Keep it to one page. Detail belongs in `docs/specs/`.
- Update it when goals or scope change — and say so in the PR.

**Example A — client project**

~~~markdown
# PROJECT.md — Clinic Booking Portal

**One line:** An online appointment booking portal for Sunrise Dental's 4 clinics in Bengaluru.

## Context
- **Type:** Client project (fixed scope, 10 weeks) for Sunrise Dental Pvt Ltd.
- **Built by:** Fawwaz (lead), with AI coding agents.
- **Client contacts:** Dr. Rao (decision-maker, scope & sign-off), Priya (ops manager, day-to-day).

## The problem
Patients book by phone only. Front-desk staff spend ~3 hours/day on calls, double-bookings
happen weekly, and the clinic loses patients who call after hours.

## Who it's for
1. **Patients** — book, reschedule, or cancel in under a minute, on mobile, any time.
2. **Front-desk staff** — see the day's schedule, block slots, handle walk-ins.
3. **Clinic manager** — weekly utilisation report.

## Goals (v1)
1. Patients can self-book 24/7 with real-time slot availability.
2. Zero double-bookings.
3. SMS/WhatsApp confirmation + reminder 24h before.
4. Staff can manage schedules without developer help.

## Non-goals (v1) — do NOT build
- Payments or deposits (phase 2, separate contract)
- Patient medical records / treatment notes (handled by their existing software)
- Native mobile apps (responsive web only)
- Multi-language UI (English only in v1)

## Constraints
- Go-live: **15 March 2027** (clinic anniversary campaign).
- Hosting: client's existing AWS account, region ap-south-1.
- Must comply with India's DPDP Act — patient phone numbers are personal data.
- Client's team (1 junior dev) must be able to maintain it after handover.

## Priorities (when in doubt)
Reliability of bookings > Ease of use for patients > Maintainability by client team > Feature breadth

## Success metrics (90 days after launch)
- ≥ 40% of appointments booked online · phone time down 50% · zero double-bookings

## Status
Milestone 2 of 4 — staff schedule management. See `docs/specs/`.
~~~

**Example B — SaaS product**

~~~markdown
# PROJECT.md — Ledgerly

**One line:** Invoicing and payment tracking for small creative agencies in India.

## Context
- **Type:** Bootstrapped B2B SaaS. Solo founder + AI agents. Subscription pricing.

## The problem
Agencies with 2–20 people track invoices in spreadsheets. They miss follow-ups, can't see
cash flow, and spend hours each month on GST-compliant invoice formatting.
Existing tools are built for accountants, not agency owners.

## Who it's for
Agency owners and their ops person. Not accountants (they get a read-only export).

## Goals (first 6 months)
1. Create and send a GST-compliant invoice in under 2 minutes.
2. Automatic overdue reminders.
3. A cash-flow view an owner checks weekly.
4. 50 paying agencies.

## Non-goals
- Full accounting / bookkeeping (we export to Tally/Zoho Books instead)
- Payroll, expenses, time tracking
- Markets outside India until 50 paying customers

## Constraints
Solo developer → favour managed services over self-hosting. Budget ₹15k/month infra.

## Priorities
Correctness of money & tax > Speed to send an invoice > Visual polish > Feature count

## Success metrics
Activation: 60% of signups send an invoice in week 1 · Churn < 4%/month
~~~

**Example C — open source**

~~~markdown
# PROJECT.md — envguard

**One line:** A zero-dependency CLI that validates `.env` files against a schema before your app boots.

## Context
- **Type:** Open source (MIT). Maintained by volunteers. No commercial goals.

## The problem
Apps crash in production because an environment variable is missing or malformed —
and the error appears far from the cause. Existing validators are tied to one language
or framework.

## Who it's for
Developers and CI pipelines in any language.

## Goals
1. One schema file, works with any language's `.env`.
2. Runs in CI in < 100ms. 3. Clear, actionable error messages. 4. Zero runtime dependencies.

## Non-goals
- Secret storage or encryption (use a vault) · Loading env vars into your app · GUI

## Principles
Small surface area. Breaking changes only in major versions. Every feature must work offline.

## Success
Adopted in 3+ ecosystems' starter templates. Issues triaged within 7 days.
~~~

---

### README.md

**Phase:** 0 · **Applies to:** Every project · **Audience:** Humans — developers, users (open source), client's team, reviewers

**Why:** It's the front door. It gets someone from `git clone` to a running project in minutes. For open-source and libraries, it's also your marketing page — the first thing that decides whether someone uses your project.

**MUST have**
- One-sentence description + link to `PROJECT.md`
- Prerequisites
- Quickstart: exact commands to run it locally (aim for ≤ 5)
- Links into `docs/`

**SHOULD have**
- Tech stack (one line per layer)
- Common scripts table
- Top-level folder overview

**CAN have**
- Screenshot / demo GIF · status badges · links to live environments
- **Open source / libraries:** install command + a 30-second usage example right at the top

**Avoid:** architecture essays (→ `docs/ARCHITECTURE.md`), env var details (→ `docs/ENVIRONMENT.md`), contribution rules (→ `CONTRIBUTING.md`), the "why" (→ `PROJECT.md`).

**Example**

~~~markdown
# Clinic Booking Portal

Online appointment booking for Sunrise Dental. **What & why:** see [PROJECT.md](PROJECT.md).

## Stack
Next.js · TypeScript · PostgreSQL (Drizzle) · AWS (ECS + RDS) · MSG91 (SMS/WhatsApp)

## Prerequisites
Node 22+, pnpm 9+, Docker

## Quickstart
```bash
pnpm install
cp .env.example .env.local      # values: docs/ENVIRONMENT.md
docker compose up -d db
pnpm db:migrate && pnpm db:seed
pnpm dev                        # → http://localhost:3000
```

## Scripts
| Command | Does |
|---|---|
| `pnpm dev` | Run locally |
| `pnpm test` | Unit + integration tests |
| `pnpm lint` / `pnpm typecheck` | Static checks |

## Docs
[Architecture](docs/ARCHITECTURE.md) · [Specs](docs/specs/) · [Decisions](docs/decisions/) · [Dev guide](docs/DEVELOPMENT.md)
~~~

---

### AGENTS.md

**Phase:** 0 · **Applies to:** Every project · **Audience:** AI coding agents (Claude Code, Codex, Cursor, Copilot, Jules, Aider, Windsurf, Zed …) and humans

**Why:** `AGENTS.md` is the open, cross-tool standard for agent instructions: one plain-Markdown file at the repo root that most coding agents read automatically. It tells agents how to build, test, and change the code safely — once, instead of in every prompt and in one rules file per tool.

**MUST have**
- **Pointer to `PROJECT.md`** — "Read PROJECT.md first; respect its non-goals."
- **Commands** — exact install, dev, test (all + single file), lint, typecheck, build, migrate. Agents run them literally.
- **Project map** — what lives where (3–8 lines)
- **Guardrails** — what the agent must never do
- **Definition of done** — what must pass before work is complete

**SHOULD have**
- Workflow for features: "Non-trivial work starts from a spec in `docs/specs/`"
- Coding conventions (naming, placement, validation, error handling)
- Testing expectations
- Commit / PR format
- When to stop and ask a human (ambiguous requirements, scope outside PROJECT.md, destructive operations)
- Links to `DESIGN.md`, `docs/ARCHITECTURE.md`, `docs/GLOSSARY.md`, `docs/DATA.md`

**CAN have**
- Known gotchas · preferred vs banned libraries · performance budgets
- **Client work:** confidentiality rules (no real client data in prompts, fixtures, or logs)

**Keep it under ~150 lines.** It's loaded every session.

**Example**

~~~markdown
# AGENTS.md

## Start here
1. Read `PROJECT.md` — goals, **non-goals**, priorities. Do not build anything listed as a non-goal.
2. Use the terms in `docs/GLOSSARY.md` for names in code and UI.
3. For any feature larger than a bug fix, work from `docs/specs/<feature>/`. If no spec exists, write
   `spec.md` first and ask for approval before coding.

## Project map
- `src/app` — Next.js routes. `src/features/<domain>` — feature code (UI + logic together).
- `src/server` — server-only code: `db/` (Drizzle schema, migrations), `services/`, `jobs/`.
- `src/components/ui` — shared components. Visual rules: `DESIGN.md`.

## Commands
- Install: `pnpm install` · Dev: `pnpm dev`
- Test all: `pnpm test` · One file: `pnpm test src/features/booking/slots.test.ts`
- Lint/format: `pnpm lint --fix` · Types: `pnpm typecheck`
- New migration: `pnpm db:generate --name <snake_case>`

## Conventions
- Validate all external input with zod. Server functions return `Result<T, AppError>`.
- Named exports only (except Next.js pages/layouts). Dates stored UTC, shown in Asia/Kolkata.

## Guardrails — NEVER
- Edit an existing migration — create a new one.
- Use real patient names/phone numbers anywhere (fixtures, tests, prompts, logs). Use `faker`.
- Commit `.env*` or hardcode secrets.
- Add a dependency without justifying it in the PR.
- Change auth or booking-conflict logic without a test proving no double-booking.

## Stop and ask a human when
- Requirements in the spec are ambiguous or contradict PROJECT.md.
- A change touches data deletion, auth, or anything listed in Non-goals.

## Definition of done
1. `pnpm typecheck && pnpm lint && pnpm test` pass.
2. New behaviour has tests; spec's acceptance criteria are checked off in `tasks.md`.
3. User-facing change → `CHANGELOG.md` "Unreleased".
4. Schema change → `docs/DATA.md` updated if the model changed.
~~~

---

### CLAUDE.md and other tool-specific files

**Phase:** 0 · **Applies to:** Any project using tools that look for their own file · **Audience:** Specific AI tools

**Why:** Some tools read their own filename (`CLAUDE.md`, `.cursorrules` / `.cursor/rules/`, `.github/copilot-instructions.md`, `GEMINI.md`). Full instructions in each will drift apart and give agents contradictory rules. Keep `AGENTS.md` as the single source of truth; point to it.

**MUST have** — a pointer to `AGENTS.md` (or be a symlink).
**SHOULD have** — nothing else, unless genuinely tool-specific.
**CAN have** — tool-specific features (custom commands, hooks, MCP servers the tool should use).

**Example**

~~~markdown
# CLAUDE.md
Follow @AGENTS.md (source of truth) and @PROJECT.md.
For UI work, also follow @DESIGN.md.
~~~

Or: `ln -s AGENTS.md CLAUDE.md`

---

### DESIGN.md

**Phase:** 0 (once UI work starts) · **Applies to:** Any project with a UI (web, mobile, desktop, even CLIs with rich output) · **Audience:** AI agents doing UI work, designers, frontend developers

**Why:** Without design guidance, agents produce the statistically average UI from their training data — generic colours, default radius, uniform spacing — and every screen comes out slightly different. `DESIGN.md` is the visual counterpart to `AGENTS.md`: a plain-text design system that keeps UI consistent across sessions and tools. The format was introduced in Google Stitch and open-sourced as a spec (optional YAML frontmatter + Markdown body). For client work, it's how you encode the **client's brand**.

Two parts: hard **tokens** (exact values) and **philosophy** (how to apply them).

**MUST have**
- Colour tokens — brand, neutrals, semantic (success / warning / danger / info), light and dark if supported
- Typography — families, scale, weights
- Spacing and radius scale
- Component rule — "use the shared components in `<path>`; don't hand-roll buttons, inputs, modals"
- Pointer to the real tokens in code (Tailwind preset / CSS variables / theme file) — code is the source of truth

**SHOULD have**
- Design principles (density, tone, hierarchy)
- Layout and breakpoints
- State patterns: empty, loading, error, success
- Accessibility minimums (contrast, focus, touch targets)
- Do / Don't list

**CAN have**
- Motion, iconography, UI copy voice, data-viz palette, reference screenshots / Figma links

**Watch out for**
- **Drift** — don't paste values that also live in code and let them diverge. Reference and explain.
- **Bloat** — injected on every UI task; keep to 1–2 pages.
- **Naming collision** — some teams use `DESIGN.md` for software architecture. Here, architecture lives in `docs/ARCHITECTURE.md` and `DESIGN.md` is **visual only**.

**Example**

~~~markdown
---
name: Sunrise Dental Booking
tokens_source: src/styles/tokens.css
---

# DESIGN.md
Real values: `src/styles/tokens.css` + `tailwind.config.ts`. If this file and code disagree,
code wins — then fix this file.

## Principles
1. **Calm and reassuring** — patients may be anxious. Soft colours, generous spacing, plain words.
2. **Mobile first** — 80% of patients book on phones. Design at 375px, then scale up.
3. **One primary action per screen.**

## Colour (semantic tokens only — never raw hex)
| Token | Use |
|---|---|
| `primary` | Main actions, selected slot (client brand teal) |
| `bg` / `bg-subtle` | Page / cards |
| `fg` / `fg-muted` | Text / secondary text |
| `success` / `warning` / `danger` | Confirmed / pending / cancelled |

## Typography
Font: Nunito. Body 16px (never smaller on mobile). Headings 600 weight. Max 2 sizes per screen section.

## Shape & spacing
4px scale · `rounded-xl` for cards and slot buttons · touch targets ≥ 44px.

## Components
Use `src/components/ui`: `Button`, `SlotPicker`, `Calendar`, `Sheet`, `EmptyState`, `Skeleton`, `Toast`.
Missing component? Add it there first.

## States
Loading → `Skeleton` · Empty → `EmptyState` + one action · Error → inline message + retry, never a blank screen.

## Accessibility
Contrast ≥ 4.5:1 · visible focus ring · every icon button has `aria-label`.

## Don't
Red for anything except cancellation/destructive · medical imagery · more than one primary button per view.
~~~

---

### docs/ARCHITECTURE.md

**Phase:** 0 · **Applies to:** Every project · **Audience:** Developers, agents, reviewers, client's tech team

**Why:** The 10,000-foot view. Agents use it to decide *where* a change belongs; humans use it to see what will break. Without it, everyone reverse-engineers the system from files — badly.

**MUST have**
- Diagram (Mermaid renders on GitHub) of main components and external services
- One paragraph per component: what it does, what it owns
- The flow of the single most important path
- Boundaries: what may call what (e.g. "UI never imports from `server/db`")

**SHOULD have**
- Deployment topology and environments
- Async flows (queues, webhooks, cron)
- External dependencies and what each is for
- Multi-tenancy / data isolation model (if relevant)

**CAN have**
- Known limitations and bottlenecks · future direction (labeled *not built*)

**Example**

~~~markdown
# Architecture

```mermaid
flowchart LR
  P[Patient browser] --> W[Next.js app - ECS]
  S[Staff browser] --> W
  W --> DB[(Postgres - RDS)]
  W --> Q[SQS queue] --> J[Worker]
  J --> M[MSG91 SMS/WhatsApp]
```

## Components
- **Next.js app** — patient booking UI, staff dashboard, server actions. Stateless.
- **Postgres** — system of record. Booking conflicts prevented by a DB exclusion constraint, not app logic.
- **Worker** — sends confirmations and 24h reminders from the queue. Retries 3×.
- **MSG91** — SMS/WhatsApp delivery. Templates pre-approved by DLT (India).

## Boundaries
`src/features/*` may call `src/server/services/*`. Only services touch `src/server/db`.

## Key flow: patient books a slot
1. Patient selects slot → server action validates → inserts booking in a transaction.
2. Exclusion constraint rejects overlaps → UI shows "slot just taken" + next options.
3. On success, enqueue `booking.confirmed` → worker sends WhatsApp confirmation.

## Environments
local → staging (client UAT) → production. All in client's AWS account.
~~~

---

### docs/GLOSSARY.md

**Phase:** 0–1 · **Applies to:** Every project; **critical** for client work and domain-heavy products · **Audience:** Agents, developers, clients, designers

**Why:** Naming drift is one of the most common AI-coding failures. If the client says "appointment," the designer says "booking," and the agent invents "reservation," you end up with three names for one thing in your code, database, and UI. A glossary gives everyone — human and agent — one vocabulary (the "ubiquitous language" idea from domain-driven design).

**MUST have**
- Each core domain term with a one-line definition
- The **canonical name to use in code** when it differs from everyday speech

**SHOULD have**
- Terms to avoid (synonyms that cause confusion)
- Relationships between terms
- Status/state names and what they mean

**CAN have**
- Abbreviations and acronyms · client- or industry-specific jargon

**Example**

~~~markdown
# Glossary
Use these exact terms in code, database, API, and UI copy.

| Term | Code name | Meaning | Don't say |
|---|---|---|---|
| Appointment | `appointment` | A patient's booked time with a dentist at a clinic | booking, reservation |
| Slot | `slot` | A bookable time window in a dentist's schedule | opening, availability |
| Clinic | `clinic` | One of Sunrise's physical locations | branch, centre |
| Dentist | `practitioner` | Any clinician who takes appointments (incl. hygienists) | doctor |
| Walk-in | `walk_in` | Appointment created by staff for a patient at the desk | — |
| No-show | `no_show` | Patient didn't arrive within 15 min of start | missed |

## Appointment statuses
`pending` (awaiting confirmation) → `confirmed` → `completed` | `cancelled` | `no_show`
~~~

---

## 9. Phase 1 — Build the First Version

You're writing real features with agents. These files turn vague requests into precise, reviewable work.

---

<a id="docsspecs"></a>
### docs/specs/ — feature specs for agents

**Phase:** 1 · **Applies to:** Every project built with AI agents (for open source, these may be RFCs) · **Audience:** AI agents (primary), developers, clients/stakeholders who approve scope

**Why:** This is the biggest workflow change in AI-assisted development. A one-line prompt ("add appointment reminders") forces the agent to guess dozens of details — timing, channels, opt-out, failure handling — and it will guess confidently and differently each time. **Spec-driven development** flips it: write down *what* and *why* first, agree on *how*, break it into tasks, then let the agent implement against that.

Benefits:
- Agents produce far more accurate code when requirements and acceptance criteria are explicit.
- You review a one-page spec instead of a 900-line diff.
- Specs become the permanent record of *why* a feature behaves the way it does.
- For client work, each spec maps to a scope item the client can sign off.

**Structure:** one folder per feature, numbered: `docs/specs/NNN-feature-name/`

| File | Purpose | Written by |
|---|---|---|
| `spec.md` | **What & why** — user stories, requirements, acceptance criteria, out of scope | Human (agent can draft, human approves) |
| `plan.md` | **How** — technical approach, files to change, data changes, risks | Agent drafts, human reviews |
| `tasks.md` | **Steps** — ordered checklist the agent works through and ticks off | Agent generates from plan |

> Small features can use a single `spec.md` with all three sections. Tooling such as GitHub's Spec Kit uses a similar spec → plan → tasks flow.

**spec.md — MUST have**
- Problem / why (linked to a goal in `PROJECT.md`)
- User stories or scenarios
- Acceptance criteria — testable, specific
- Out of scope for this feature

**spec.md — SHOULD have**
- Edge cases and error cases
- Open questions (resolve before building)
- Status: Draft / Approved / In progress / Done

**plan.md — SHOULD have** — approach, files/modules affected, data model changes, API changes, test plan, risks, rollback.

**tasks.md — SHOULD have** — small, ordered, checkable tasks, each ending in a verifiable state.

**CAN have** — mockups, sequence diagrams, links to related ADRs.

**Example — `docs/specs/004-appointment-reminders/spec.md`**

~~~markdown
# Spec 004: Appointment reminders
**Status:** Approved (Priya, 2027-01-20) · **Goal:** PROJECT.md goal #3

## Why
~12% of appointments are no-shows. A reminder the day before is the cheapest fix.

## User stories
- As a **patient**, I get a WhatsApp reminder 24h before my appointment so I don't forget.
- As a **patient**, I can reply "C" to cancel, freeing the slot for someone else.
- As **staff**, I see which patients were reminded and who cancelled via reply.

## Acceptance criteria
- [ ] Reminder sent 24h (±10 min) before `start_time` for every `confirmed` appointment.
- [ ] Appointments booked < 24h ahead get no reminder (confirmation is enough).
- [ ] Message uses DLT-approved template `appt_reminder_v1`, in clinic's local time.
- [ ] Reply "C"/"c"/"cancel" → status `cancelled`, slot reopened, confirmation sent.
- [ ] Failed send retried 3× over 30 min; then flagged on staff dashboard.
- [ ] No reminder if the appointment was cancelled or rescheduled after scheduling.

## Edge cases
Rescheduled appointment → cancel old reminder, schedule new. Patient with no WhatsApp → SMS fallback.

## Out of scope
Configurable reminder times · email reminders · reminders for staff.

## Open questions
- ~~SMS fallback cost approved?~~ Yes — Dr. Rao, 2027-01-19.
~~~

**Example — `tasks.md`**

~~~markdown
# Tasks — Spec 004
- [x] 1. Add `reminder_scheduled_at`, `reminder_sent_at` to `appointments` (migration + DATA.md)
- [x] 2. `scheduleReminder(appointmentId)` service + unit tests (incl. <24h case)
- [ ] 3. Hook into confirm/reschedule/cancel flows
- [ ] 4. Worker job `appointment.remind` with 3× retry
- [ ] 5. Inbound webhook: parse "C" replies → cancel flow
- [ ] 6. Staff dashboard badge for failed reminders
- [ ] 7. Integration test covering all acceptance criteria
~~~

---

<a id="docsdecisions"></a>
### docs/decisions/ — ADRs

**Phase:** 1 · **Applies to:** Every project · **Audience:** Future you, teammates, agents, clients

**Why:** Agents (and new people) love to "improve" things they don't understand — "let's switch this to MongoDB." An Architecture Decision Record captures the context, options, and trade-offs at decision time, so the question is answered in two minutes instead of re-litigated. ThoughtWorks rates lightweight ADRs as "adopt." Tell agents in `AGENTS.md`: *"Don't reverse an accepted ADR; propose a new one."*

**Format:** `docs/decisions/NNNN-short-title.md`. Never edit an accepted decision — supersede it.

**MUST have** — title · status (Proposed / Accepted / Deprecated / Superseded by NNNN) · context · decision · consequences.
**SHOULD have** — options considered with pros/cons · date and deciders.
**CAN have** — links to specs, benchmarks, related ADRs · for client work: who approved it on the client side.

**Write one when choosing:** language/framework, database, hosting, auth approach, major library, data isolation model, monorepo vs polyrepo, anything expensive to reverse.

**Example**

~~~markdown
# ADR-0002: Prevent double-booking with a Postgres exclusion constraint

- **Status:** Accepted · **Date:** 2027-01-08
- **Deciders:** Fawwaz; approved by Dr. Rao (client) as a reliability requirement

## Context
"Zero double-bookings" is a top goal. Two patients can submit the same slot within milliseconds.
App-level checks ("is the slot free?" then insert) race under concurrent requests.

## Options
1. **App-level check + insert** — simple; races under load.
2. **Row lock on slot table** — works; extra table and lock contention.
3. **DB exclusion constraint** on (practitioner, time range) — the database guarantees it.

## Decision
Option 3 using `btree_gist` and `EXCLUDE USING gist (practitioner_id WITH =, tstzrange(start_time, end_time) WITH &&)`
for non-cancelled appointments.

## Consequences
- ✅ Impossible to double-book, regardless of app bugs or agents' code.
- ⚠️ Requires the `btree_gist` extension on RDS (supported).
- ⚠️ App must catch the constraint error and show "slot just taken" — covered by tests.
~~~

---

### docs/DEVELOPMENT.md

**Phase:** 1 · **Applies to:** Every project · **Audience:** Developers (and agents debugging locally)

**Why:** README gets you running; this gets you *productive*. It captures everything learned the hard way: seeding data, running workers, testing webhooks, common errors.

**MUST have** — seeding realistic data · running background processes · testing integrations locally (webhooks, emails, SMS).
**SHOULD have** — debugging setup · troubleshooting table · resetting local state.
**CAN have** — editor setup · profiling · test accounts and roles.

**Example**

~~~markdown
# Local Development

## Seed data
`pnpm db:seed` → 2 clinics, 5 practitioners, 2 weeks of slots, 40 fake appointments.
Staff login: `staff@demo.test` / `demo1234`. **All data is fake (faker) — never use real patient data.**

## Worker
`pnpm worker:dev` in a second terminal. Messages go to the console, not MSG91 (`MESSAGING_MODE=console`).

## Inbound WhatsApp webhooks
`ngrok http 3000` → set the URL in the MSG91 sandbox → reply to a test message.

## Reset
`pnpm db:reset` — drop, migrate, reseed.

## Troubleshooting
| Symptom | Fix |
|---|---|
| `extension btree_gist does not exist` | `docker compose down -v && docker compose up -d db` (init script creates it) |
| Times off by 5:30 | You're displaying UTC. Use `formatInClinicTz()` |
~~~

---

### docs/TESTING.md

**Phase:** 1 · **Applies to:** Every project · **Audience:** Agents (heavily), developers

**Why:** Agents write a lot of tests — often the wrong kind (mocking everything, testing implementation details, or skipping the risky paths). Tests are also your main safety net for AI-generated code. This file tells agents what to test, how, and where.

**MUST have** — test types used and when to use each · how to run each · what must always be tested (critical paths).
**SHOULD have** — what to mock vs not · fixtures/factories · naming and file placement · coverage expectations for risky areas.
**CAN have** — e2e setup · flaky-test policy · performance tests.

**Example**

~~~markdown
# Testing

| Type | Tool | Location | Use for |
|---|---|---|---|
| Unit | Vitest | next to file: `*.test.ts` | Pure logic (slot calculation, formatting) |
| Integration | Vitest + real Postgres (Docker) | `tests/integration/` | Services + DB, constraints, transactions |
| E2E | Playwright | `tests/e2e/` | Critical user journeys only |

## Always tested
Booking conflicts · cancellation reopening slots · reminder scheduling · auth on every staff route.

## Rules
- Don't mock the database in integration tests — the exclusion constraint *is* the behaviour.
- Mock external services (MSG91) at the HTTP boundary with `msw`.
- Use factories in `tests/factories/` — never hand-built objects with real-looking personal data.
- Test behaviour, not implementation: assert outcomes, not which functions were called.
~~~

---

### docs/DATA.md

**Phase:** 1 · **Applies to:** Any project with a database or persistent data · **Audience:** Developers, agents

**Why:** Data is the hardest thing to change later. This file prevents the most expensive mistakes: destructive migrations, missing indexes, inconsistent naming, broken isolation. Agents especially need it — they'll happily write a migration that drops a column in production.

**MUST have** — core entities and relationships · migration rules (create, never edit applied, safe destructive changes) · naming conventions · isolation rules (multi-tenant / per-user) if any.
**SHOULD have** — ER diagram · IDs and timestamps conventions · soft vs hard delete · indexing rules · how money/time are stored.
**CAN have** — retention per table · backup/restore (or link to runbook) · personal-data columns flagged.

**Example**

~~~markdown
# Data

Postgres 16 via Drizzle. Schema: `src/server/db/schema/`.

```mermaid
erDiagram
  clinics ||--o{ practitioners : employs
  practitioners ||--o{ slots : offers
  patients ||--o{ appointments : books
  practitioners ||--o{ appointments : sees
```

## Conventions
- Tables plural `snake_case`; PK `id uuid` (v7); FK `<entity>_id`.
- `created_at`, `updated_at` as `timestamptz` (UTC). Display in clinic time zone.
- Soft delete (`deleted_at`) for patients and appointments; hard delete for slots.

## Personal data 🔒
`patients.name`, `patients.phone` — personal data under DPDP. Never log them. Covered by retention policy.

## Migrations
- `pnpm db:generate --name <snake_case>`. **Never edit a merged migration.**
- Destructive change = expand → migrate → contract over separate deploys.
- New FK or hot-path `WHERE` column → add an index in the same migration.
~~~

---

### docs/API.md

**Phase:** 1 · **Applies to:** Any project exposing an API (internal or public) · **Audience:** Developers, integrators, agents

**Why:** Without conventions, every endpoint invents its own error shape and pagination, and clients special-case each. This file holds the *rules*; the endpoint *reference* should be generated (OpenAPI, tRPC types, GraphQL schema) so it can't drift.

**MUST have** — base URL and versioning · auth method · error format · pagination.
**SHOULD have** — naming conventions · rate limits · idempotency · link to generated reference.
**CAN have** — outbound webhook catalog · deprecation policy · SDK examples.

**Example**

~~~markdown
# API Conventions
Generated reference: `/api/docs` (from `openapi.yaml`).

- Base: `/api/v1` · JSON · `camelCase` fields · ISO 8601 UTC timestamps
- Auth: session cookie (staff UI) or `Authorization: Bearer <token>` (integrations)
- Resources: plural nouns (`/appointments`); actions as sub-resources (`POST /appointments/{id}/cancel`)

## Errors
```json
{ "error": { "code": "slot_unavailable", "message": "That slot was just taken.", "requestId": "req_..." } }
```
`code` is stable; `message` may change.

## Pagination
Cursor: `?limit=50&cursor=...` → `nextCursor` (null at end).

## Idempotency
`POST` accepts `Idempotency-Key`; repeats within 24h return the original result.
~~~

---

### docs/ENVIRONMENT.md

**Phase:** 1 · **Applies to:** Every project with configuration · **Audience:** Developers, ops, client's team

**Why:** `.env.example` lists *names*; this explains what each does, where to get it, and whether it's secret. It prevents "won't start, no idea which of 30 vars is wrong," and it's the checklist for any new environment.

**MUST have** — every variable: name, purpose, required?, secret?, where to get it.
**SHOULD have** — where secrets live per environment · rotation procedure · validation note.
**CAN have** — per-environment differences table.

**Example**

~~~markdown
# Environment Variables
Validated at boot by `src/env.ts` (zod). Local: `.env.local`. Deployed: AWS SSM Parameter Store.

| Variable | Req | Secret | Purpose | Source |
|---|---|---|---|---|
| `DATABASE_URL` | ✅ | ✅ | Postgres connection | RDS console / local Docker |
| `AUTH_SECRET` | ✅ | ✅ | Signs sessions | `openssl rand -base64 32` |
| `MSG91_API_KEY` | ✅ | ✅ | SMS/WhatsApp | MSG91 dashboard (client's account) |
| `MESSAGING_MODE` | ✅ | ❌ | `console` locally, `live` in prod | — |
| `NEXT_PUBLIC_APP_URL` | ✅ | ❌ | Links in messages | e.g. `http://localhost:3000` |

> ⚠️ `NEXT_PUBLIC_*` values ship to the browser. Never put secrets there.
~~~

---

### .github/PULL_REQUEST_TEMPLATE.md

**Phase:** 1 · **Applies to:** Every project using PRs · **Audience:** Contributors and AI agents opening PRs

**Why:** A checklist at shipping time catches the classic misses — no tests, undocumented env var, missing changelog, spec not updated. Agents fill it in too, which makes AI-generated PRs far easier to review.

**MUST have** — what & why · how it was tested · definition-of-done checklist.
**SHOULD have** — linked issue/spec · screenshots for UI · risk & rollback · **AI disclosure** (which parts were AI-generated, what the human verified).
**CAN have** — deployment notes.

**Example**

~~~markdown
## What & why
<!-- Link spec/issue: Implements docs/specs/004-appointment-reminders -->

## How I tested it
<!-- Commands, scenarios, screenshots -->

## AI assistance
- [ ] Parts of this PR were written by an AI agent
- [ ] I have read and understood every line, and verified behaviour myself

## Checklist
- [ ] `pnpm typecheck && pnpm lint && pnpm test` pass
- [ ] Acceptance criteria in the spec are met and ticked in `tasks.md`
- [ ] Migration is backwards-compatible (or N/A)
- [ ] New env vars documented (or N/A)
- [ ] `CHANGELOG.md` updated (if user-facing)
- [ ] UI follows `DESIGN.md` (if UI)
- [ ] Nothing in PROJECT.md's non-goals was built

## Risk & rollback
~~~

---

### Agent commands, prompts and skills

**Phase:** 1 · **Applies to:** Projects using agents heavily · **Requirement:** Can · **Audience:** AI tools, developers

**Why:** You'll repeat the same agent workflows — "write a spec," "implement next task," "review this PR against our rules." Saving them as files makes the workflow consistent across sessions and teammates instead of living in someone's clipboard.

**Where:** tool-specific folders, e.g. `.claude/commands/*.md`, `.claude/skills/`, `.cursor/rules/`, `.github/prompts/`. Keep project rules in `AGENTS.md`; keep *repeatable workflows* here.

**SHOULD have** — a short purpose line · the steps the agent must follow · which docs to read · what output to produce.

**Example — `.claude/commands/new-spec.md`**

~~~markdown
Create a new feature spec for: $ARGUMENTS

1. Read PROJECT.md and docs/GLOSSARY.md. If the feature conflicts with a non-goal, stop and say so.
2. Find the next number in docs/specs/ and create docs/specs/NNN-<kebab-name>/spec.md.
3. Fill: Why (link a PROJECT.md goal), user stories, testable acceptance criteria,
   edge cases, out of scope, open questions. Status: Draft.
4. Do NOT write plan.md or code. Ask me to review the spec.
~~~

---

## 10. Phase 2 — Before Real Users (Launch / Release / Handover)

Real users, real data, real money, or a client taking ownership. These files protect all of them.

---

### SECURITY.md

**Phase:** 2 · **Applies to:** Every project with users or public code · **Audience:** Security researchers, users, clients, procurement

**Why:** When someone finds a vulnerability, you want them to tell *you* privately. GitHub recognises `SECURITY.md` (root, `docs/`, or `.github/`) and surfaces it in the Security tab. Clients and B2B buyers will ask how you handle vulnerabilities — this is the answer. AI-generated code makes this more important, not less.

**MUST have** — how to report privately (never public issues) · what to include · response time.
**SHOULD have** — scope · safe-harbor statement · supported versions (libraries / versioned software).
**CAN have** — bug bounty · PGP key · summary of security practices.

**Example**

~~~markdown
# Security Policy

## Reporting
Please **don't** open a public issue. Email **security@example.com** with a description,
impact, and steps to reproduce. We acknowledge within **2 business days** and share a fix
timeline within **7 days**.

## Supported versions (library example)
| Version | Supported |
|---|---|
| 2.x | ✅ |
| 1.x | Security fixes until 2027-06-30 |
| < 1.0 | ❌ |

## Safe harbor
Good-faith research that avoids privacy violations, data destruction, and service disruption,
and allows reasonable time to fix before disclosure, won't face legal action from us.
~~~

---

### CHANGELOG.md

**Phase:** 2 · **Applies to:** Every project (critical for libraries and client work) · **Audience:** Users, clients, support, team

**Why:** "What changed and when?" comes up in support tickets, bug hunts, client meetings, and upgrade decisions. For libraries it's essential for semantic versioning; for client work it doubles as release notes you send with each delivery.

**Format:** [Keep a Changelog](https://keepachangelog.com) with an `Unreleased` section on top.

**MUST have** — `Unreleased` · dated entries, newest first · categories (Added / Changed / Fixed / Removed / Security).
**SHOULD have** — user-facing language · version numbers (semver for libraries).
**CAN have** — links to PRs/specs · "Breaking" callouts with migration steps.

**Example**

~~~markdown
# Changelog

## [Unreleased]
### Added
- WhatsApp reminders 24h before appointments (spec 004).

## [0.3.0] — 2027-02-10 (UAT build for client)
### Added
- Staff can block slots for holidays.
### Fixed
- Slots after 8 pm showed in UTC instead of IST.
~~~

---

### docs/AUTH.md

**Phase:** 2 · **Applies to:** Any project with users or roles · **Audience:** Developers, agents

**Why:** Authorization bugs are among the most common serious vulnerabilities — and agents often forget the check on a new endpoint. This file makes the permission model explicit and gives one way to enforce it.

**MUST have** — identity model (users, orgs/teams, roles) · permissions matrix · the one helper to enforce permissions · session handling.
**SHOULD have** — sign-up / invite flows · API keys/tokens · password & MFA policy.
**CAN have** — SSO/SAML/SCIM · support impersonation with audit logging.

**Example**

~~~markdown
# Auth

Staff only (patients book with phone OTP, no account). Sessions: 12h, revoked on password change.

| Action | Admin | Front desk | Manager |
|---|---|---|---|
| View schedule | ✅ | ✅ | ✅ |
| Create/cancel appointments | ✅ | ✅ | ❌ |
| Block slots | ✅ | ✅ | ❌ |
| Manage staff accounts | ✅ | ❌ | ❌ |
| View reports | ✅ | ❌ | ✅ |

## Enforcing
Every staff server action / route starts with:
```ts
const ctx = await requireStaff();
await requirePermission(ctx, "appointment:cancel");
```
Never compare role strings directly — use permission names.
~~~

---

### docs/runbooks/deployment.md

**Phase:** 2 · **Applies to:** Anything you deploy and operate · **Audience:** Whoever deploys — including the client's team after handover

**Why:** Deploys and rollbacks done from memory go wrong under pressure. A runbook makes them boring and repeatable — and lets someone other than you do it.

**MUST have** — normal deploy steps · rollback steps · how migrations run and what to do if one fails.
**SHOULD have** — pre-deploy checklist · post-deploy verification · feature flags for risky changes.
**CAN have** — freeze windows · hotfix procedure.

**Example**

~~~markdown
# Runbook: Deployment

## Normal deploy
1. Merge to `main` → CI tests → image built → staging auto-deploys.
2. Client UAT on staging. 3. Tag `vX.Y.Z` → production deploy (migrations run first).

## Verify (10 min)
- [ ] `/api/health` = 200 · [ ] book a test appointment on the test clinic · [ ] no error spike

## Roll back
ECS → previous task definition → update service. Migrations are backwards-compatible by policy
(docs/DATA.md), so old code runs on the new schema. Never run down-migrations in prod alone.
~~~

---

### docs/runbooks/incident-response.md

**Phase:** 2 · **Applies to:** Anything with real users · **Audience:** On-call, project lead, client contact

**Why:** When production breaks, panic replaces thinking. A short, pre-agreed procedure makes sure someone owns it, users/clients hear from you first, and you learn from it afterwards.

**MUST have** — severity levels · first-steps checklist · where to look · who to notify and when (for client work: the client contact and agreed response times).
**SHOULD have** — roles · communication templates · escalation contacts (incl. vendors).
**CAN have** — playbooks for known failure modes.

**Example**

~~~markdown
# Runbook: Incident Response

| Sev | Meaning | Notify |
|---|---|---|
| 1 | Booking down / data exposure | Priya (client) within 30 min, phone |
| 2 | Reminders failing, staff dashboard broken | Priya within 4h, WhatsApp |
| 3 | Cosmetic / workaround exists | Next weekly update |

## First 15 minutes
1. Acknowledge and own it. 2. Check: error tracker, ECS logs, RDS metrics, MSG91 status.
3. Deploy in the last hour? Roll back first, debug later. 4. Notify per table above.

## After
Postmortem in `docs/postmortems/` within 3 business days; share summary with client.
~~~

---

<a id="docsbillingmd-saas"></a>
### docs/BILLING.md (SaaS)

**Phase:** 2 · **Applies to:** SaaS / anything that charges money · **Audience:** Developers, agents, founders

**Why:** Billing bugs cost real money and trust — double charges, free access after cancellation, broken upgrades. Logic is split between your code and the payment provider's state machine, which nobody remembers correctly.

**MUST have** — plans and entitlements · subscription lifecycle states · webhooks handled and what each does · source-of-truth rule.
**SHOULD have** — upgrade/downgrade/proration · failed-payment behaviour · entitlement checks in code · tax handling (GST/VAT).
**CAN have** — refunds · coupons · test-mode instructions.

**Example**

~~~markdown
# Billing
Provider: Razorpay Subscriptions. All calls in `packages/billing`. **Source of truth: Razorpay**;
our `subscriptions` table mirrors it via webhooks only.

| Plan | Price | Invoices/mo | Members |
|---|---|---|---|
| Free | ₹0 | 5 | 1 |
| Pro | ₹999/mo | Unlimited | 5 |

Lifecycle: `trialing (14d)` → `active` → `past_due` (3 retries) → `cancelled` (read-only, Free limits).
Webhook handlers are idempotent (store processed event IDs).
Check access with `assertEntitlement(orgId, "feature")` — never `if (plan === "pro")`.
~~~

---

<a id="docshandovermd-client-work"></a>
### docs/HANDOVER.md (client work)

**Phase:** 2 · **Applies to:** Client projects, or any project changing owners · **Audience:** Client's team, the next developer, the client's AI agents

**Why:** Client projects succeed or fail at handover. If the client's team can't run, deploy, and change the system without you, you'll get midnight calls forever — or the project gets rewritten. A handover doc (plus the rest of this guide's files) is what makes the codebase genuinely *theirs*. Bonus: a codebase with good `AGENTS.md` and specs lets the client's own AI agents work on it productively.

**MUST have**
- What was delivered vs the agreed scope (link specs) and what was **not** delivered
- Access & ownership: every account, service, domain, and credential location — and confirmation it's in the client's name
- How to run, deploy, and roll back (links to runbooks)
- Known issues and limitations
- Support terms after handover (warranty period, retainer, contacts)

**SHOULD have**
- Recurring costs (hosting, SMS, domains) and who pays
- Recommended next steps / phase 2 backlog
- Handover session recording or checklist signed off

**CAN have** — training notes for non-technical staff · maintenance calendar (certificate renewals, dependency updates).

**Example**

~~~markdown
# Handover — Clinic Booking Portal (v1.0, 2027-03-15)

## Delivered (all signed off by Dr. Rao, 2027-03-12)
Specs 001–007 ✅ — see docs/specs/. Not delivered: none. Deferred to phase 2: payments (non-goal in v1).

## Accounts & ownership (all in Sunrise Dental's name)
| Service | Purpose | Owner account | Credentials |
|---|---|---|---|
| AWS | Hosting, DB | it@sunrisedental.in | AWS IAM — client admin |
| MSG91 | SMS/WhatsApp | it@sunrisedental.in | SSM `/prod/msg91` |
| GitHub | Code | sunrise-dental org | Client org owners |
| Domain | book.sunrisedental.in | Client's registrar | Client |
My access removed on: 2027-04-15 (end of warranty).

## Operate
Deploy: docs/runbooks/deployment.md · Incidents: docs/runbooks/incident-response.md

## Known issues
- Reports page slow beyond 12 months of data (index planned in phase 2).

## Monthly costs (approx.)
AWS ₹6,500 · MSG91 ₹0.15/SMS, ₹0.35/WhatsApp · Domain ₹900/yr

## Support
30-day warranty (bugs only) until 2027-04-15. After that: retainer per proposal #PR-12.
~~~

---

### LICENSE, CONTRIBUTING.md, CODE_OF_CONDUCT.md (open source)

**Phase:** 2 (before first public release) · **Applies to:** Open source and public libraries · **Audience:** Users, contributors, companies evaluating adoption

**Why:**
- **`LICENSE`** — without one, nobody can legally use your code. Companies won't adopt unlicensed projects. (Plain text file, not `.md`, but essential.)
- **`CONTRIBUTING.md`** — tells contributors how to get a PR merged; GitHub links it when people open issues/PRs. Increasingly needs an **AI contributions policy**.
- **`CODE_OF_CONDUCT.md`** — sets behaviour expectations and how violations are handled. Most projects adopt the Contributor Covenant.

**CONTRIBUTING.md — MUST have** — how to set up · how to propose changes (issue first?) · PR requirements.
**SHOULD have** — commit conventions · review process · **AI-generated contribution policy** · good-first-issue label.
**CAN have** — release process · maintainers list.

**Example — `CONTRIBUTING.md` (open source)**

~~~markdown
# Contributing to envguard

Thanks for helping! Read PROJECT.md first — PRs adding non-goals (e.g. secret storage) will be closed.

## Before coding
- Bugs: open an issue with a reproduction.
- Features: open an issue to discuss first. Larger changes need an RFC in `docs/rfcs/`.

## Setup
`pnpm install && pnpm test`

## Pull requests
- One concern per PR, with tests. `pnpm lint && pnpm test` must pass.
- Conventional Commits: `feat:`, `fix:`, `docs:`.
- Add a line to CHANGELOG.md under Unreleased.

## AI-assisted contributions
Welcome — but you are responsible for every line. Disclose AI use in the PR, make sure you
understand and have tested the change, and don't submit unreviewed bulk AI output.
Low-effort generated PRs will be closed.
~~~

---

### docs/USAGE.md (libraries / SDKs)

**Phase:** 2 · **Applies to:** Libraries, SDKs, CLIs, frameworks · **Audience:** Developers using your package — and *their* AI agents

**Why:** For a library, docs **are** the product. Users' AI assistants also read your docs to generate integration code; clear, example-driven docs mean they generate *correct* code.

**MUST have** — installation · core concepts · common tasks with copy-pasteable examples · API reference (generated where possible).
**SHOULD have** — configuration options · error reference · migration guides between major versions.
**CAN have** — recipes/cookbook · framework integrations · `llms.txt` on your docs site for AI assistants.

**Example**

~~~markdown
# Using envguard

## Install
`npm i -D envguard` · or `brew install envguard`

## 1. Write a schema — `env.schema.json`
```json
{ "DATABASE_URL": { "type": "url", "required": true },
  "PORT": { "type": "integer", "default": 3000 } }
```

## 2. Validate
`npx envguard check .env` → exits 1 with a readable report if invalid.

## In CI
```yaml
- run: npx envguard check .env.production --strict
```

## Error reference
| Code | Meaning | Fix |
|---|---|---|
| `E_MISSING` | Required variable absent | Add it to the env file |
| `E_TYPE` | Value doesn't match type | Check the format shown in the report |
~~~

---

## 11. Phase 3 — Grow, Scale, Maintain

More people, more users, bigger customers, longer life.

---

### CONTRIBUTING.md (teams)

**Phase:** 3 · **Applies to:** Private projects once there's more than one contributor · **Audience:** Team members, contractors

**Why:** Shared rules for branching, commits, reviews — and how humans and agents divide work — keep `main` healthy.

**MUST have** — branching · commit convention · review/merge rules.
**SHOULD have** — when an ADR or spec is required · AI usage expectations (human review of all agent output) · link to `AGENTS.md` conventions.
**CAN have** — release process · issue labels.

**Example**

~~~markdown
# Contributing (team)
- Branches: `feat/…`, `fix/…`, `chore/…`. Small PRs (< 400 lines). Squash merge.
- Conventional Commits. One approval required; CI green.
- Features need an approved spec; architectural changes need an ADR.
- Agent-written code gets the same review as human code. The PR author owns it.
~~~

---

### docs/ONBOARDING.md

**Phase:** 3 · **Applies to:** Any project adding people · **Audience:** New team members

**Why:** Turns "ask the lead everything" into a self-serve first week.

**MUST have** — access checklist · reading order · a first task.
**SHOULD have** — who to ask for what · how the team uses AI agents here.
**CAN have** — 30/60/90-day expectations · walkthrough recordings.

**Example**

~~~markdown
# Onboarding
## Day 1 — access
[ ] GitHub · [ ] Hosting (read-only) · [ ] Error tracker · [ ] Team chat · [ ] AI agent seat
## Read in order
1. PROJECT.md 2. README.md (run it) 3. docs/ARCHITECTURE.md 4. docs/GLOSSARY.md
5. AGENTS.md — the rules apply to you too 6. Skim docs/decisions/ and the latest 3 specs
## First task
A `good-first-issue`. Write the spec, have it reviewed, then implement with your agent.
~~~

---

### docs/OBSERVABILITY.md

**Phase:** 3 · **Applies to:** Anything running in production · **Audience:** On-call, developers, agents adding logging

**Why:** Logs, metrics, and alerts only help if consistent. Agents add logging everywhere — this tells them which fields, which levels, and what never to log.

**MUST have** — logging conventions (structured, required fields, **never log** list) · where logs/errors/metrics live · alerts with thresholds and actions.
**SHOULD have** — key system and business metrics · dashboards · tracing.
**CAN have** — SLOs / error budgets · cost monitoring.

**Example**

~~~markdown
# Observability
Errors: Sentry · Logs: CloudWatch · Uptime: Better Stack

## Logging
Use `logger` (JSON). Required: `requestId`, `clinicId`, `userId` (if known).
**Never log:** patient names, phone numbers, OTPs, tokens.

## Alerts
| Alert | Threshold | Action |
|---|---|---|
| Error rate | > 2% for 5 min | Incident runbook |
| Reminder failures | > 5 in 15 min | Check MSG91 status → notify client if Sev 2 |
| DB CPU | > 80% for 10 min | Check slow-query log |
~~~

---

### docs/postmortems/

**Phase:** 3 (really: after any significant incident) · **Applies to:** Anything in production · **Audience:** Team, client

**Why:** Incidents are expensive; learning is the only way to get value back. Over time, patterns emerge ("three incidents from agent-written migrations → add a migration review step").

**Naming:** `YYYY-MM-DD-short-title.md` · **Rule:** blameless — systems and process, not people.

**MUST have** — summary & impact · timeline · root cause · action items with owners and dates.
**SHOULD have** — what went well / poorly · detection gap · whether AI-generated code was involved and what check would have caught it.
**CAN have** — customer/client communications sent.

**Example**

~~~markdown
# Postmortem: Reminders not sent (2027-04-02)
**Sev 2 · 5h · Lead: Fawwaz**

## Impact
212 patients got no reminder; no-shows that day 19% (vs ~12%).

## Timeline (IST)
06:00 deploy v1.2.0 · 06:01 worker failing on new template field · 11:10 client reports · 11:25 rollback

## Root cause
Agent renamed a template variable during a refactor; no test rendered the real template.
Worker caught the error but logged it at `debug`.

## Action items
- [ ] Template render test with real DLT templates — Fawwaz, 04-05
- [ ] Alert on reminder failure rate — Fawwaz, 04-06
- [ ] AGENTS.md: "Never rename message template variables without updating DLT mapping" — Fawwaz, 04-03
~~~

---

### docs/COMPLIANCE.md

**Phase:** 3 (Phase 2 for B2B or sensitive data) · **Applies to:** Anything processing personal data commercially; client projects where the client requires it · **Audience:** Founders, clients, auditors, legal, developers

**Why:** Regulations (India's DPDP Act, EU GDPR, sector rules) impose obligations on collecting, storing, and deleting personal data. B2B buyers send security questionnaires. Written down, this answers them fast and stops developers — and agents — from breaking a commitment (logging PII, keeping data too long, adding an unapproved third-party service).

**MUST have** — personal data collected and why · storage regions and sub-processors · retention and deletion · handling of data subject requests.
**SHOULD have** — applicable regulations · production access control · breach notification process.
**CAN have** — certification roadmap · pre-filled questionnaire answers.

**Example**

~~~markdown
# Compliance & Data Handling
> Not legal advice — reviewed with client's counsel, 2027-02-01.

| Data | Purpose | Retention |
|---|---|---|
| Patient name, phone | Booking, reminders | 2 years after last appointment, then deleted |
| Staff email | Login | Until account removed |

Storage: AWS ap-south-1 (Mumbai). Sub-processors: AWS, MSG91. **Adding any new third-party service
that receives personal data requires client approval and an update here.**

Data requests: patient contacts clinic → staff triggers export/deletion in admin → done within 30 days.
Regulation: India DPDP Act. Breaches: incident runbook Sev 1 + client notification.
~~~

---

### Nested AGENTS.md files

**Phase:** 3 · **Applies to:** Large codebases, monorepos · **Requirement:** Can · **Audience:** AI agents

**Why:** Once the root `AGENTS.md` passes ~150 lines, move folder-specific rules into nested files. Agents supporting the spec read the closest `AGENTS.md` to the files they're editing — focused rules without bloating every session.

**MUST have** — only rules specific to that folder · folder-specific commands.
**SHOULD have** — "Root AGENTS.md still applies."

**Example — `src/server/db/AGENTS.md`**

~~~markdown
# AGENTS.md — src/server/db
Root AGENTS.md still applies.
- One entity per file in `schema/`; re-export from `schema/index.ts`.
- After schema changes: `pnpm db:generate --name <snake_case>` and commit the migration.
- Never interpolate strings into SQL; use Drizzle builders or `sql` template params.
- Columns holding personal data get a `// 🔒 personal data` comment and an entry in docs/DATA.md.
~~~

---

### Open source extras: GOVERNANCE.md, SUPPORT.md

**Phase:** 3 · **Applies to:** Open-source projects with a growing community

- **`GOVERNANCE.md`** — how decisions are made, who maintainers are, how someone becomes one. **Why:** prevents conflict and bus-factor risk as the project grows.
- **`SUPPORT.md`** — where to ask questions (Discussions, Discord, Stack Overflow tag) vs where to file bugs. **Why:** keeps the issue tracker for real issues.

~~~markdown
# SUPPORT.md
- ❓ Questions / how-to → GitHub Discussions
- 🐛 Bugs → Issues (use the bug template, include a reproduction)
- 🔒 Security → see SECURITY.md (never public issues)
- 💼 Commercial support → not offered
~~~

---

## 12. Other Situational Files

| File | Add when… | Why |
|---|---|---|
| `.github/ISSUE_TEMPLATE/*.md` | Issues come from many people | Bug reports arrive with repro steps and environment |
| `docs/FEATURE_FLAGS.md` | You use flags for rollouts | Lists active flags, owners, removal dates — prevents flag debt |
| `docs/I18N.md` | Multiple languages / currencies | Key naming, translation workflow, formatting rules |
| `docs/PERFORMANCE.md` | Performance is a requirement or a problem | Budgets (bundle size, LCP, p95) and how to measure |
| `docs/MOBILE.md` | Native/mobile app | Build signing, store release steps, OTA updates |
| `docs/rfcs/` | Open source with community proposals | Public design discussion before big changes |
| `llms.txt` (on your public docs site) | Public product or library docs | Curated index that helps AI assistants understand your docs |
| `ROADMAP.md` | Rarely — open source, to set expectations | Prefer an issue tracker; roadmap files go stale fast |
| `CODEOWNERS` (not .md) | Team ≥ 3 | Auto-assigns reviewers per folder |

---

## 13. Anti-Patterns to Avoid

1. **Skipping the "why".** No `PROJECT.md` → agents and people build the wrong thing efficiently. Write it first.
2. **Prompting instead of specifying.** Long chat prompts vanish after the session. Put requirements in `docs/specs/` where they persist and can be reviewed.
3. **Documenting everything on day one.** Follow the phases; unneeded docs go stale.
4. **Duplicated rules.** `AGENTS.md`, `CLAUDE.md`, `.cursorrules` drifting apart. One source of truth; the rest point to it.
5. **Giant agent files.** 1,000-line `AGENTS.md` or `DESIGN.md` costs tokens every session and gets followed less. Short + linked.
6. **Hand-writing what can be generated.** API references, schema diagrams, dependency lists.
7. **Docs outside the repo** for code-level rules. Agents can't read your Notion, and it won't change in the same PR as the code.
8. **Rewriting history.** Supersede ADRs; don't edit them. Don't rewrite old postmortems.
9. **Secrets or real personal data in docs, fixtures, or prompts.** Placeholders and fake data only — especially in client work.
10. **Trusting agent output because the docs exist.** Docs make agents better, not infallible. Every line still gets human review.

---

## 14. Maintenance Checklist

**Every PR**
- [ ] Behaviour change → related doc updated in the same PR
- [ ] Feature work → spec's acceptance criteria checked, `tasks.md` ticked
- [ ] Scope or goals changed → `PROJECT.md` updated (and stakeholder informed)
- [ ] New env var → `.env.example` + `docs/ENVIRONMENT.md`
- [ ] User-facing change → `CHANGELOG.md`
- [ ] Significant decision → new ADR
- [ ] Agent got something wrong that a rule would prevent → add it to `AGENTS.md`

**Monthly (15 minutes)**
- [ ] Run the README quickstart on a clean checkout
- [ ] Re-read `PROJECT.md` — still true? Status line current?
- [ ] Check `AGENTS.md` commands and guardrails still work
- [ ] Compare `DESIGN.md` against token files in code
- [ ] Update `docs/GLOSSARY.md` with any new terms

**Quarterly**
- [ ] Review `docs/ARCHITECTURE.md` against reality
- [ ] Review `SECURITY.md`, `docs/COMPLIANCE.md` (sub-processors, regions, contacts)
- [ ] Close or complete stale postmortem action items
- [ ] Archive finished specs if the folder gets noisy (keep them — move to `docs/specs/archive/`)
- [ ] Delete docs nobody reads or needs

---

## Quick Start

1. Write **`PROJECT.md`** — what, why, for whom, goals, **non-goals**.
2. Write **`README.md`** and **`AGENTS.md`** (pointing to PROJECT.md). Add `CLAUDE.md` → `AGENTS.md`.
3. Add **`DESIGN.md`** before the first screen and **`docs/ARCHITECTURE.md`** before the first feature.
4. Start every feature with a **spec**. Record big choices as **ADRs**.
5. Add the rest only when its trigger fires.
