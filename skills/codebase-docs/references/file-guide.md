# File guide

What each file must / should / can contain, and why it exists. Templates for the most common files are in `templates/`. Read only the entries you need.

## Contents
- Root: PROJECT · README · AGENTS · CLAUDE / tool files · DESIGN · SECURITY · CHANGELOG · CONTRIBUTING · LICENSE · CODE_OF_CONDUCT
- docs/: ARCHITECTURE · GLOSSARY · specs · decisions · DEVELOPMENT · TESTING · DATA · API · ENVIRONMENT · AUTH · BILLING · HANDOVER · USAGE · runbooks · ONBOARDING · OBSERVABILITY · postmortems · COMPLIANCE
- Other: PR template · agent commands · nested AGENTS.md · GOVERNANCE / SUPPORT

---

## PROJECT.md — what this is and why it exists
**Why:** README says how to run it, AGENTS.md says how to work on it; nothing else says what it's *for*. Without it, agents optimise for the wrong thing, scope creeps because nobody wrote down what's out, and trade-offs get decided differently every week.
- **Must:** one-line summary · project type and who it's for (client name / market / community / internal team) · the problem in users' terms · who uses it and what they need to get done · 3–5 goals · **non-goals** (specific: "No mobile app in v1", not "keep it simple") · constraints (deadline, budget, hosting, compliance, team).
- **Should:** success metrics · priority order for trade-offs ("Correctness > Simplicity > Speed") · stakeholders and who approves what · one-line current status.
- **Can:** alternatives considered · business model or contract summary (never pricing or the contract itself) · long-term vision marked *not now* · links.
- **Tips:** problem before solution; one page; never invent goals — use `TODO:` for unknowns.
- **Template:** `templates/PROJECT.md`

## README.md
**Why:** the front door — from `git clone` to running in minutes. For open source/libraries it's also the marketing page.
- **Must:** one-sentence description + link to PROJECT.md · prerequisites · quickstart (≤ 5 exact commands) · links into `docs/`.
- **Should:** stack (one line per layer) · scripts table · top-level folder overview.
- **Can:** screenshot/GIF · badges · live environment links · for libraries: install + 30-second example at the top.
- **Avoid:** architecture essays, env var details, the "why" — link to their own files.
- **Template:** `templates/README.md`

## AGENTS.md
**Why:** the open, cross-tool standard most coding agents read automatically. One file instead of repeating rules in every prompt and every tool.
- **Must:** "read PROJECT.md first, respect non-goals" · exact commands (install, dev, test all + single file, lint, typecheck, build, migrate) · project map (3–8 lines) · guardrails (never-do list) · definition of done.
- **Should:** feature workflow (specs first) · conventions · testing expectations · commit/PR format · when to stop and ask a human · links to DESIGN, ARCHITECTURE, GLOSSARY, DATA.
- **Can:** gotchas · preferred/banned libraries · performance budgets · client confidentiality rules.
- **Keep:** under ~150 lines. When an agent makes a mistake a rule would prevent, add the rule.
- **Template:** `templates/AGENTS.md`

## CLAUDE.md and other tool-specific files
(`CLAUDE.md`, `.cursorrules` / `.cursor/rules/`, `.github/copilot-instructions.md`, `GEMINI.md`)
**Why:** some tools read their own filename. Full copies drift and contradict each other.
- **Must:** a pointer to AGENTS.md (or a symlink).
- **Should:** nothing else unless truly tool-specific (custom commands, hooks, MCP servers).
- **Template:** `templates/CLAUDE.md`

## DESIGN.md
**Why:** without it agents produce the statistically average UI — generic colours, default radius — inconsistent screen to screen. Introduced by Google Stitch and open-sourced as a spec (optional YAML frontmatter + Markdown body). For client work, it's how the client's brand gets encoded.
- **Must:** colour tokens (brand, neutrals, semantic; light/dark if used) · typography · spacing and radius · "use shared components in `<path>`" · pointer to the real tokens in code (code wins).
- **Should:** principles (density, tone) · layout/breakpoints · empty/loading/error states · accessibility minimums · do/don't.
- **Can:** motion · icons · UI copy voice · data-viz palette · Figma links.
- **Watch:** drift (reference tokens, don't duplicate values) · bloat (1–2 pages) · the name is sometimes used for architecture — here it's visual only.
- **Template:** `templates/DESIGN.md`

## SECURITY.md
**Why:** researchers should report privately; GitHub surfaces it (root, `docs/`, or `.github/`); clients and buyers ask about it.
- **Must:** private reporting channel (never public issues) · what to include · response time.
- **Should:** scope · safe-harbor statement · supported versions (versioned software).
- **Can:** bug bounty · PGP key · summary of practices.

## CHANGELOG.md
**Why:** answers "what changed when?" for support, debugging, client deliveries, and upgrades. Essential for semver libraries.
- **Must:** `Unreleased` section · dated entries newest first · Added/Changed/Fixed/Removed/Security (Keep a Changelog).
- **Should:** user-facing language · version numbers.
- **Can:** links to PRs/specs · "Breaking" callouts with migration steps.

## CONTRIBUTING.md
**Why:** shared rules for getting changes merged; GitHub links it on new issues/PRs.
- **Open source — Must:** setup · how to propose changes (issue/RFC first?) · PR requirements. **Should:** commit convention · review process · AI-assisted contribution policy (disclose, understand, test; low-effort generated PRs closed) · good-first-issue label.
- **Team — Must:** branching · commits · review/merge rules. **Should:** when a spec or ADR is required · "agent-written code gets the same review; the PR author owns it".

## LICENSE / CODE_OF_CONDUCT.md
- **LICENSE:** without one, nobody can legally use the code; companies won't adopt it. Private/client repos: per contract or a proprietary notice.
- **CODE_OF_CONDUCT.md:** behaviour expectations and enforcement contact; most projects adopt the Contributor Covenant. Public projects only.

---

## docs/ARCHITECTURE.md
**Why:** agents use it to decide where a change belongs; humans use it to see what breaks.
- **Must:** diagram (Mermaid) of components and external services · a paragraph per component (what it does/owns) · the most important flow · boundaries (what may call what).
- **Should:** environments/deploy topology · async flows (queues, webhooks, cron) · external dependencies · data isolation model.
- **Can:** known limits · future direction marked *not built*.
- **Template:** `templates/ARCHITECTURE.md`

## docs/GLOSSARY.md
**Why:** naming drift — client says "appointment", designer "booking", agent invents "reservation" — spreads three names through code, DB, and UI.
- **Must:** core terms with one-line definitions · canonical code name.
- **Should:** terms to avoid · status/state names · relationships.
- **Template:** `templates/GLOSSARY.md`

## docs/specs/NNN-feature/
**Why:** a one-line prompt forces the agent to guess dozens of details. Spec → plan → tasks gives it explicit requirements, lets you review a page instead of a giant diff, and leaves a record of why. For client work each spec maps to a scope item.
- `spec.md` — **Must:** why (linked to a PROJECT.md goal) · user stories · testable acceptance criteria · out of scope. **Should:** edge cases · open questions · status.
- `plan.md` — approach · files affected · data/API changes · tests · risks/rollback.
- `tasks.md` — small ordered checkboxes, each ending in a verifiable state.
- Small features: one `spec.md` with all three sections.
- **Template:** `templates/spec.md`

## docs/decisions/NNNN-title.md (ADRs)
**Why:** stops agents and newcomers "improving" settled choices. Never edit an accepted ADR — supersede it.
- **Must:** title · status (Proposed/Accepted/Deprecated/Superseded by NNNN) · context · decision · consequences.
- **Should:** options with pros/cons · date and deciders (client approver for client work).
- **Template:** `templates/adr.md`

## docs/DEVELOPMENT.md
**Why:** README gets you running; this gets you productive.
- **Must:** seeding data · running background processes · testing integrations locally (webhooks, email, SMS).
- **Should:** debugging setup · troubleshooting table · resetting local state.

## docs/TESTING.md
**Why:** agents write lots of tests, often the wrong kind (over-mocking, implementation details, skipping risky paths).
- **Must:** test types, tools, locations, and when to use each · how to run each · what must always be tested.
- **Should:** what to mock vs not · fixtures/factories · naming · coverage expectations for risky areas.

## docs/DATA.md
**Why:** data is the hardest thing to change; agents will write destructive migrations happily.
- **Must:** core entities and relationships · migration rules (never edit applied; expand → migrate → contract) · naming conventions · isolation rules if multi-tenant.
- **Should:** ER diagram · IDs and timestamps · soft vs hard delete · indexing · money/time storage · personal-data columns flagged.

## docs/API.md
**Why:** one error shape, one pagination style. Rules here; endpoint reference generated (OpenAPI etc.).
- **Must:** base URL/versioning · auth · error format · pagination.
- **Should:** naming · rate limits · idempotency · link to generated reference.
- **Can:** outbound webhooks · deprecation policy.

## docs/ENVIRONMENT.md
**Why:** `.env.example` lists names; this explains purpose, source, and secrecy.
- **Must:** table of every variable — purpose, required, secret, where to get it.
- **Should:** where secrets live per environment · rotation · boot-time validation note · warning about browser-exposed prefixes.

## docs/AUTH.md
**Why:** authorization bugs are among the most common serious vulnerabilities; agents forget checks on new endpoints.
- **Must:** identity model · permissions matrix · the one helper used to enforce permissions · session handling.
- **Should:** sign-up/invite flows · API keys · password/MFA policy. **Can:** SSO/SCIM · audited impersonation.

## docs/BILLING.md (anything that charges money)
**Why:** billing bugs cost money and trust; logic is split between code and the provider's state machine.
- **Must:** plans and entitlements · subscription states · webhooks handled and their effect · source-of-truth rule.
- **Should:** upgrade/downgrade/proration · failed payments · entitlement checks in code · tax (GST/VAT). Handlers idempotent.

## docs/HANDOVER.md (client work / owner change)
**Why:** client projects succeed or fail at handover. If their team can't run, deploy, and change it, you get midnight calls or a rewrite. Good AGENTS.md + specs also let the client's own agents work on it.
- **Must:** delivered vs agreed scope (link specs) and what was not delivered · every account/service/domain, whose name it's in, where credentials live · how to run, deploy, roll back (link runbooks) · known issues · support terms (warranty, retainer, contacts, date your access ends).
- **Should:** recurring costs and who pays · recommended next steps · sign-off checklist.
- **Template:** `templates/HANDOVER.md`

## docs/USAGE.md (libraries / SDKs / CLIs)
**Why:** for a library the docs are the product — and users' AI assistants read them to generate integration code.
- **Must:** install · core concepts · common tasks with copy-paste examples · API reference (generated where possible).
- **Should:** config options · error reference · migration guides between majors.

## docs/runbooks/deployment.md
**Why:** deploys and rollbacks from memory fail under pressure; someone else must be able to do them.
- **Must:** normal deploy · rollback step by step · migrations and what to do if one fails.
- **Should:** pre-deploy checklist · post-deploy verification · feature flags.

## docs/runbooks/incident-response.md
**Why:** a pre-agreed procedure replaces panic.
- **Must:** severity levels · first-15-minutes checklist · where to look · who to notify and when (client contact and agreed response times for client work).
- **Should:** roles · message templates · escalation contacts (incl. vendors).

## docs/ONBOARDING.md
- **Must:** access checklist · reading order (PROJECT → README → ARCHITECTURE → GLOSSARY → AGENTS → ADRs/specs) · a first task.
- **Should:** who to ask for what · how the team uses AI agents.

## docs/OBSERVABILITY.md
- **Must:** structured logging rules with required fields and a **never-log** list · where logs/errors/metrics live · alerts with thresholds and actions.
- **Should:** key metrics · dashboards · tracing. **Can:** SLOs.

## docs/postmortems/YYYY-MM-DD-title.md
Blameless. **Must:** summary and impact · timeline · root cause · action items with owners and dates. **Should:** what went well/poorly · detection gap · whether agent-written code was involved and which check would have caught it — then add that rule to AGENTS.md.

## docs/COMPLIANCE.md
**Why:** regulations (India DPDP Act, GDPR, sector rules) and B2B questionnaires; stops developers and agents adding an unapproved processor or logging PII.
- **Must:** personal data collected and why · storage region and sub-processors · retention and deletion · data subject requests.
- **Should:** applicable regulations · production access control · breach notification. Note it isn't legal advice.

---

## .github/PULL_REQUEST_TEMPLATE.md
- **Must:** what & why · how tested · definition-of-done checklist (from AGENTS.md).
- **Should:** linked spec/issue · screenshots for UI · risk/rollback · AI-assistance disclosure ("I've read and verified every line") · "nothing from PROJECT.md non-goals was built".

## Agent commands / skills
(`.claude/commands/`, `.cursor/rules/`, `.github/prompts/`) Repeated workflows (new spec, implement next task, review against rules). Purpose line · steps · docs to read · expected output. Project rules stay in AGENTS.md.

## Nested AGENTS.md
Only folder-specific rules and commands, plus "root AGENTS.md still applies". Agents read the nearest one to the file being edited.

## GOVERNANCE.md / SUPPORT.md (open source)
Governance: how decisions are made and how maintainers are chosen. Support: questions → Discussions/chat, bugs → issues, security → SECURITY.md.
