# Handover — Sunrise Clinic Booking (v1.0.0, TODO: handover date)

From: TODO: developer name. To: Sunrise Dental Pvt Ltd — Arjun (developer/owner), Priya (ops), Dr. Rao (sign-off).

**Arjun, start here:** read `PROJECT.md` → `README.md` → `docs/ARCHITECTURE.md` → `docs/GLOSSARY.md` → `AGENTS.md` → this file. Then do one deploy yourself using `docs/runbooks/deployment.md` while the developer is still available.

## Delivered
| Scope item | Spec | Signed off |
|---|---|---|
| Online booking for 4 clinics | `docs/specs/001-booking/` | Dr. Rao, 2027-02-01 |
| WhatsApp confirmations and reminders | `docs/specs/002-reminders/` | Priya, 2027-02-20 |
| UAT | — | TODO: date and who signed off |

**Not delivered / deferred (by agreement):** payments (planned phase 2, separate contract), native mobile apps, medical records. See `PROJECT.md` → Non-goals.
TODO: list anything from the original scope that was dropped or changed during the project, and any UAT issues accepted as "known".

## Accounts & ownership
Everything should be in Sunrise Dental's name before sign-off.

| Service | Purpose | Owner account | Where credentials live |
|---|---|---|---|
| AWS (`ap-south-1`) | ECS (web + worker), RDS Postgres, ECR, SSM, CloudWatch | Sunrise Dental AWS account (TODO: account ID / alias) | IAM users/SSO managed by Sunrise. TODO: who is root account holder |
| SSM Parameter Store | App secrets (`DATABASE_URL`, `AUTH_SECRET`, `MSG91_API_KEY`) | Sunrise AWS | See `docs/ENVIRONMENT.md` |
| Code repository | Source | TODO: transfer to Sunrise's GitHub/GitLab org | Sunrise org admins |
| MSG91 | WhatsApp messages | TODO: confirm account is in Sunrise's name, plus WhatsApp Business number and approved templates | TODO: Sunrise password manager |
| Domain & DNS | TODO: booking domain | TODO: registrar, in Sunrise's name | TODO |
| TLS certificate | HTTPS | AWS ACM (auto-renews if DNS validation stays in place) | — |
| CI/CD | TODO: if any (GitHub Actions secrets / AWS OIDC role) | TODO | TODO |

**Developer's access removed on:** TODO: date (suggest the end of the warranty). Covers AWS IAM, repo, MSG91, DNS. Sunrise should rotate any secret the developer has seen (`AUTH_SECRET`, `MSG91_API_KEY`, DB password) on that day — see `docs/ENVIRONMENT.md` → Rotating.

## Operate it
- Run locally: `README.md`
- Env vars and secrets: `docs/ENVIRONMENT.md`
- Deploy & roll back: `docs/runbooks/deployment.md`
- Incidents: `docs/runbooks/incident-response.md`
- Working with AI agents on this repo: `AGENTS.md`
- Backups: RDS automated backups — TODO: confirm retention period (7+ days recommended) and that a restore has been tested once.

## Known issues & limitations
- **Container start command:** `Dockerfile` runs `pnpm start` but `package.json` has no `start` script. TODO: confirm fixed before handover (`"start": "next start"`).
- **Lockfile:** `Dockerfile` uses `pnpm install --frozen-lockfile`; `pnpm-lock.yaml` must be committed or the build fails. TODO: confirm.
- **No `.dockerignore`:** `COPY . .` can copy `.env*` files and `node_modules` into the image. TODO: add one.
- **No lint/typecheck scripts** in `package.json`; CI (if any) only runs tests. TODO: add.
- **Worker uses `tsx` at runtime** (`pnpm worker`). Works, but `tsx` must stay installed in the image. TODO: confirm, or compile the worker in the build.
- TODO: open UAT items accepted as known issues, if any.

## Recurring costs
| Item | Approx. cost | Paid by |
|---|---|---|
| AWS (ECS Fargate ×2 services, RDS, ALB, CloudWatch, ECR) | TODO: ₹/month from Cost Explorer | Sunrise Dental |
| MSG91 WhatsApp messages (per message + Meta conversation fees) | TODO | Sunrise Dental |
| Domain renewal | TODO /year | Sunrise Dental |

## Support
- **Warranty:** 30 days of bug fixes from go-live (go-live TODO: date → warranty ends TODO: date).
  - **Covers:** defects where the delivered features don't behave as described in the signed-off specs (001, 002).
  - **Doesn't cover:** new features or changes in scope (e.g. payments), problems caused by changes made by others after handover, AWS/MSG91 outages or account issues, data fixes caused by misuse. TODO: align wording with the contract.
  - **How to report:** TODO: channel (email/WhatsApp group) with steps to reproduce, clinic, time, screenshot — **no patient data in screenshots or messages**.
  - **Response time:** TODO: e.g. SEV1 same day, others within 2 working days.
- **After the warranty:** Sunrise Dental (Arjun) owns fixes. Further help by separate agreement (TODO: retainer/hourly terms if offered).
- **Contacts:** TODO: developer email/phone · Arjun · Priya · Dr. Rao (also listed in `docs/runbooks/incident-response.md`).

## Recommended next steps (for Sunrise)
1. Arjun does a full deploy + rollback on his own during the warranty.
2. Fix the known issues above (start script, `.dockerignore`, lint/typecheck scripts).
3. Set CloudWatch alarms: web/worker task count < 1, ALB 5xx, RDS CPU/storage; and an MSG91 low-balance alert.
4. Agree data retention for patient records with Dr. Rao and complete `docs/COMPLIANCE.md`.
5. Phase 2 (payments) starts with a new spec in `docs/specs/003-payments/` and an ADR for the payment provider.

## Sign-off
- [ ] Handover session held (TODO: date, recording: TODO link)
- [ ] Arjun ran the app locally from `README.md`
- [ ] Arjun deployed and rolled back once on his own
- [ ] Arjun can read logs and find a failed task in ECS
- [ ] All accounts confirmed in Sunrise Dental's name (AWS, repo, MSG91, domain)
- [ ] Repository transferred to Sunrise's org
- [ ] Developer access removal date agreed; secrets rotated on that date
- [ ] Go-live date and warranty end date recorded above
- [ ] Signed: Dr. Rao (TODO: date)
