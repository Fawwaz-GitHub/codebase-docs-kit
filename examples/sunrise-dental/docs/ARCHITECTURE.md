# Architecture

Short by design. Code is the detail; this is the map.

```mermaid
flowchart LR
  patient[Patient browser] --> alb[AWS load balancer]
  staff[Clinic staff browser] --> alb
  alb --> web[ECS service: web<br/>Next.js app + API]
  web --> db[(RDS Postgres)]
  worker[ECS service: worker<br/>src/server/jobs/worker.ts] --> db
  web --> msg91[MSG91 WhatsApp API]
  worker --> msg91
  ssm[SSM Parameter Store] -. secrets at task start .-> web
  ssm -. secrets at task start .-> worker
```
TODO: verify whether the web app sends confirmations directly or queues them for the worker, and whether there is a load balancer/CloudFront in front.

## Components
- **Web (`src/app`, `src/server`)** — Next.js app. Patients pick a clinic and slot and book; staff sign in (session signed with `AUTH_SECRET`). Owns the booking rules, including preventing double-bookings.
- **Worker (`src/server/jobs/worker.ts`)** — separate long-running process from the same image. Finds upcoming appointments and sends WhatsApp reminders. TODO: document how it schedules (polling interval, reminder timing) and how it avoids sending the same reminder twice.
- **Database (RDS Postgres, Drizzle ORM)** — clinics, slots/appointments, patients' contact details. Migrations via `pnpm db:migrate`.
- **MSG91** — WhatsApp confirmations and reminders. `MESSAGING_MODE=console` replaces it with terminal output locally.

## Key flow — booking
1. Patient chooses clinic → date → free slot.
2. Server checks and reserves the slot in one transaction; a second request for the same slot fails (goal: zero double-bookings).
3. Appointment saved → WhatsApp confirmation sent.
4. Before the appointment, the worker sends a reminder.

## Boundaries
- Only `src/server` talks to the database and MSG91. UI code calls server functions/API routes.
- Booking/availability rules exist in one place in `src/server`; don't duplicate them in the UI.

## Environments
| Env | Where | Notes |
|---|---|---|
| Local | Laptop | `MESSAGING_MODE=console` |
| Staging/UAT | TODO: does a staging environment stay after handover? | |
| Production | Sunrise Dental AWS, `ap-south-1` | ECS (web + worker), RDS, SSM |
