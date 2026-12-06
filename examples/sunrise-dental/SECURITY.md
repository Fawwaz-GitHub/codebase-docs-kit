# Security

This application handles patients' personal data for Sunrise Dental Pvt Ltd.

## Reporting a vulnerability
Report privately — **never in a public issue, chat group, or with patient data attached**.
- Email: TODO: security contact at Sunrise Dental (e.g. a shared mailbox, not a personal inbox)
- During the warranty period (until TODO: date), also copy the original developer: TODO.

Include: what you found, steps to reproduce, the affected URL/endpoint, and the impact you think it has. Don't access, change, or download other people's data beyond what's needed to show the problem.

We aim to acknowledge reports within 2 working days and to tell you what we'll do within 7. TODO: confirm with Sunrise Dental.

## Scope
The booking web app and its API in production (TODO: domain). Out of scope: MSG91 and AWS themselves (report to them), denial-of-service tests, social engineering of clinic staff.

## Practices
- Secrets live in AWS SSM Parameter Store, never in the repo (`docs/ENVIRONMENT.md`).
- No real patient data in tests, fixtures, logs, or AI prompts (`AGENTS.md`).
- Data is hosted in India (`ap-south-1`). Data protection obligations: `docs/COMPLIANCE.md`.
- Breach handling: `docs/runbooks/incident-response.md`.
