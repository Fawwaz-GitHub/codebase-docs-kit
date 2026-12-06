# PROJECT.md — Sunrise Clinic Booking

**One line:** Online appointment booking for Sunrise Dental's 4 clinics in Bengaluru.

## Context
- **Type:** Client project (fixed scope) for Sunrise Dental Pvt Ltd.
- **Built by:** TODO: original developer's name, with AI coding agents. **Maintained by:** Arjun (Sunrise Dental) from handover onwards.
- **Stakeholders:** Dr. Rao (sign-off), Priya (ops manager, day-to-day), Arjun (developer and owner after handover)

## The problem
TODO: describe how booking works today without the system (phone calls? walk-ins?) and what goes wrong, in the clinic's words. Include a number if you have one (e.g. missed appointments per week).

## Who it's for
1. **Patients** — book, and get confirmations and reminders on WhatsApp, without phoning the clinic.
2. **Clinic staff** — TODO: confirm what staff do in the app (see bookings, block slots, cancel?).

## Goals
1. Patients self-book 24/7.
2. Zero double-bookings.
3. WhatsApp confirmation + reminder.

## Non-goals — do NOT build
- Payments (phase 2, separate contract)
- Native mobile apps
- Medical records (no clinical notes, treatment history or diagnoses stored here)

## Constraints
- Hosting on Sunrise Dental's AWS account (ap-south-1): ECS for the app and the worker, RDS Postgres, secrets in SSM Parameter Store.
- India's DPDP Act applies; this stores patients' personal data. See `docs/COMPLIANCE.md`.
- The client's junior developer maintains it: prefer simple, boring code and docs a newcomer can follow.

## Priorities (when in doubt)
Correctness of bookings (no double-bookings) > Patient data protection > Simplicity for the maintainer > New features

## Success metrics
TODO: agree with Priya (e.g. % of bookings made online, double-bookings per month = 0, no-show rate after reminders).

## Status
UAT complete; handover to Sunrise Dental (Arjun) on TODO: date (Friday). 30-day bug-fix warranty runs from go-live. See `docs/HANDOVER.md`.
