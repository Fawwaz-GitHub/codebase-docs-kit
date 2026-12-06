# Architecture

One Next.js app on Vercel, one Postgres database on Neon. No separate backend, no queues. Planned — update as it's built.

```mermaid
flowchart LR
  M[Member - phone browser] --> A
  T[Trainer - phone/tablet] --> A
  O[Owner - laptop/phone] --> A
  subgraph Vercel
    A[Next.js app<br/>pages + server actions]
    C[Vercel Cron<br/>monthly report - if needed]
  end
  A --> S[src/server<br/>business rules]
  C --> S
  S --> DB[(Neon Postgres<br/>via Drizzle)]
  A -.-> AUTH[Auth provider<br/>TODO: choose]
```

## Components
- **Next.js app (`src/app/`)** — all UI and the server entry points (Server Components for reads, Server Actions for writes). Three areas: member (timetable, my bookings), trainer (my classes, roster, attendance), owner (timetable management TODO: confirm who, monthly report).
- **Business rules (`src/server/`)** — the only code that touches the database. Owns booking/cancellation rules, capacity checks, attendance marking, and report queries. Each function takes the current user and enforces role and branch access.
- **Database (`src/db/`, Neon Postgres)** — branches, users and roles, class types, class sessions, bookings, attendance. Rules in `docs/DATA.md`.
- **Auth** — TODO: not chosen yet (see PROJECT.md open questions). Record the choice in `docs/decisions/0002-auth.md`.

## Boundaries
- UI components never import from `src/db/` — they call `src/server/` (via server actions or in Server Components).
- Every function in `src/server/` that reads or writes data receives the session user and checks role + branch. No unauthenticated writes.
- No client-side DB access, no direct SQL from routes.
- No payment provider calls anywhere (non-goal).

## Key flow: member books a class
1. Member opens the timetable for their branch and a day → server component loads `ClassSession`s with spots left.
2. Member taps **Book** → server action validates input and session, calls `bookClassSession(user, sessionId)`.
3. In one DB transaction: lock the class session row, check it's bookable (not started, within booking window, not cancelled), count active bookings < capacity, member not already booked → insert `Booking` (`booked`).
4. Return success or a specific reason (full / too late / already booked); UI shows it. Trainer's roster reflects it on next load.

## Other flows
- **Trainer marks attendance:** roster for a class session → mark each booking `attended` or `no_show` (TODO: rules for walk-ins and when marking closes).
- **Monthly report:** aggregate query over bookings/attendance by branch, class type, trainer and month. Computed on demand in the owner area; TODO: confirm if it must also be emailed (then a Vercel Cron job on the 1st).

## Async work
None yet. Possible: Vercel Cron for a monthly report email or reminders — only if a spec asks for it.

## Environments
- **Local:** `pnpm dev` against a personal Neon dev branch.
- **Preview:** Vercel preview per PR, using a Neon preview branch (TODO: set up Neon ↔ Vercel integration).
- **Production:** Vercel production from `main`, Neon main branch. Region: TODO — prefer Mumbai (`bom1` on Vercel / `aws-ap-south-1` on Neon) for latency and keeping data in India.
