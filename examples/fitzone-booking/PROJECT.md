# PROJECT.md — FitZone Class Booking

**One line:** A responsive web app for FitZone members to book group classes, for trainers to see their rosters, and for the owner to get a monthly attendance report.

## Context
- **Type:** Client project for FitZone, a gym chain in Pune with 3 branches
- **Built by:** a solo developer, building mostly with Claude Code
- **Stakeholders:**
  - FitZone owner — client; approves scope, specs, and go-live. TODO: name and contact
  - TODO: is there a day-to-day contact (e.g. a branch manager) who can answer questions and run UAT?

## The problem
FitZone runs group classes (yoga, HIIT, Zumba and others) across 3 branches. TODO: how bookings work today (WhatsApp, front desk, walk-in?) and what goes wrong (overfull classes, no-shows, trainers not knowing who's coming, no attendance numbers). Ask the client for one real number, e.g. "classes over capacity per week" or "hours per month spent compiling attendance".

## Who it's for
1. **Member** — find a class at their branch, book a spot, cancel if plans change, see their upcoming bookings.
2. **Trainer** — see who is booked into each of their classes, and mark who attended.
3. **Owner** — see attendance across all branches each month, so they can decide which classes, times and trainers to keep.

## Goals (v1)
1. Members can book and cancel group-class spots themselves, from a phone browser, without calling the front desk.
2. A class never takes more bookings than its capacity.
3. Trainers know before each class who is coming, and record who actually came.
4. The owner gets a monthly attendance report per branch, class type and trainer without anyone compiling it by hand.
5. Live for all 3 branches on **1 March 2027**.

## Non-goals — do NOT build
- **Payments of any kind** — FitZone already collects fees with Razorpay payment links. No checkout, no Razorpay integration, no invoices in v1.
- **Native mobile app** (iOS/Android, app-store builds) — responsive web only. Must work well on phone browsers.
- **Push notifications / PWA install** — not requested. TODO: confirm whether email or WhatsApp/SMS reminders are wanted; if yes they need their own spec.
- **Anything beyond group classes** — no personal-training bookings, diet plans, or workout tracking, unless the client adds them to the contract.

## Constraints
- **Deadline:** 8 weeks; go-live **1 March 2027** (build starts ~early January 2027).
- **Stack (fixed):** Next.js + TypeScript, Postgres via Drizzle ORM, Tailwind CSS. Hosted on Vercel, database on Neon. See [ADR-0001](docs/decisions/0001-stack-and-hosting.md).
- **Compliance:** stores members' personal data (name, phone/email, attendance history) → India's DPDP Act 2023 applies. Collect only what's needed; no real member data in dev, tests, or prompts.
- **Locale:** Indian users; all times shown in IST (`Asia/Kolkata`); English UI. TODO: confirm whether Hindi/Marathi is needed (assumed not).
- **Team:** one developer. Prefer managed services and boring, well-documented choices.

## Priorities (when in doubt)
Correct bookings (no overbooking, no lost bookings) > Simple on a phone > Shipping by 1 March > Feature breadth

## Open questions for the client (resolve before the matching spec)
- TODO: How do members sign in? (phone OTP, email magic link, or accounts created by the front desk?) Who creates member accounts?
- TODO: Must the app check that a membership is active before allowing a booking? If yes, where does that information come from (since payments are outside the app)?
- TODO: Booking rules — how far ahead can members book? Cancellation cut-off? Limit on bookings per member per day/week? Waitlist when a class is full?
- TODO: Can members book at any branch, or only their home branch?
- TODO: Who creates and edits the class timetable — the owner, branch staff, or trainers?
- TODO: How is attendance captured — trainer ticks the roster, front-desk check-in, or both? What counts as a no-show?
- TODO: Monthly report format — in-app page, CSV/Excel download, or emailed? Which numbers exactly?
- TODO: Rough numbers — members per branch, classes per week — so we size things sensibly.

## Success metrics
- TODO: agree with client, e.g. "≥ X% of class bookings made in the app within 4 weeks of go-live", "zero overbooked classes", "monthly report ready on the 1st with no manual work".

## Status
Phase 0 — kickoff. Contract signed; docs set up; no code yet.
