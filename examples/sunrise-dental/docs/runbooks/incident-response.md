# Runbook — incidents

For when bookings, reminders, or the site break in production. Owner from handover: Arjun (Sunrise Dental). During the 30-day warranty, also contact the original developer (see `docs/HANDOVER.md` → Support).

## Severity
| Level | Examples | Response |
|---|---|---|
| **SEV1** | Site down; bookings failing for all clinics; double-bookings happening; patient data exposed | Start now, any hour. Tell Priya immediately. |
| **SEV2** | One clinic can't book; confirmations/reminders not sending; very slow | Same working day. Tell Priya. |
| **SEV3** | Cosmetic bug, wrong text, one-off error | Normal bug fix. |

## First 15 minutes
1. **Confirm it:** try to book yourself (TODO: production URL). Note the time it started and what users see.
2. **Did something change?** Recent deploy (ECS → service → *Deployments*), SSM change, RDS maintenance, MSG91 issue. If a deploy in the last few hours is the likely cause → **roll back first, investigate later** (`docs/runbooks/deployment.md` → Rollback).
3. **Look:**
   - ECS → cluster → web and worker services: are tasks running, restarting, or failing health checks? *Stopped tasks* show the reason.
   - CloudWatch Logs for both services (TODO: log group names).
   - RDS → monitoring: CPU, connections, free storage.
   - MSG91 dashboard: delivery failures, account balance/credits, template status.
4. **Tell people:** message Priya (SEV1/2) with what's broken and what clinics should do meanwhile (e.g. take bookings by phone).

## Common problems
| Symptom | Likely cause | What to do |
|---|---|---|
| Tasks keep restarting right after a deploy | Missing env var/SSM parameter, bad image, `start` script missing | Roll back; check *Stopped tasks* reason and logs |
| Site up, bookings error | DB unreachable, connections exhausted, failed migration | Check RDS; check the migration task logs |
| No WhatsApp messages | `MESSAGING_MODE` still `console`, MSG91 key wrong/expired, MSG91 credits run out, template rejected | Check worker logs and MSG91 dashboard |
| Reminders not sent but confirmations fine | Worker service stopped/scaled to 0 | ECS → worker service → desired count ≥ 1 |
| Two patients in the same slot | Double-booking bug (a SEV1 — goal #2) | Tell Priya so the clinic calls one patient; keep the IDs, don't fix data by hand without a record |

## Patient data exposed or suspected breach
1. Contain: rotate the affected secrets (`docs/ENVIRONMENT.md`), revoke access, take the affected part offline if needed.
2. Don't delete logs or evidence.
3. Tell Dr. Rao the same day. Under India's DPDP Act, Sunrise Dental (the data fiduciary) must notify the Data Protection Board and affected patients — Sunrise decides and sends those notices, with their legal adviser. See `docs/COMPLIANCE.md`.

## Contacts
| Who | For | How |
|---|---|---|
| Arjun (Sunrise Dental) | Owner, first responder | TODO |
| Priya (ops manager) | Clinic impact, telling clinics | TODO |
| Dr. Rao | SEV1 and any data breach | TODO |
| Original developer | Warranty bugs until TODO: warranty end date | TODO |
| AWS Support | Infra outages | Plan: TODO (Basic plan has no technical support) |
| MSG91 support | Message delivery | TODO |

## Afterwards
For any SEV1/SEV2, write a short blameless postmortem in `docs/postmortems/YYYY-MM-DD-title.md`: what happened, impact, timeline, root cause, action items with owners. If a rule would have prevented it, add the rule to `AGENTS.md`.
