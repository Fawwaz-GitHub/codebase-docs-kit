# Which files, when

Pick files by **project type** and **phase**. Add a file only when its trigger fires — someone (human or agent) got something wrong or asked twice, a decision is expensive to reverse, or something can break, cost money, or leak data.

**Reading the file tables:** ✅ add it in that phase · Should: add it, recommended · `when`: add it once the **When** column is true · other words (If users): add it once that is true · —: skip it for this project type (any words after it say why).

## Phases

| Phase | Client work | SaaS | Open source | Internal tool | Library / SDK |
|---|---|---|---|---|---|
| **0 — Start** | Kickoff | Idea → first commit | First commit | Request approved | First commit |
| **1 — First version** | Building milestones | Building MVP | v0.x | Building v1 | v0.x |
| **2 — Before real users** | UAT, go-live, handover | Launch, first paying customer | First public release | Rollout | First published release |
| **3 — Grow & maintain** | Retainer, next contract | Scaling, hiring, enterprise | Community growth | More teams | Wider adoption |

## Phase 0 — every project

| File | Why | When | Client work | SaaS | Open source | Internal tool | Library / SDK |
|---|---|---|---|---|---|---|---|
| `PROJECT.md` | The why. Write first. | Always | ✅ | ✅ | ✅ | ✅ | ✅ |
| `README.md` | How to run it. | Always | ✅ | ✅ | ✅ critical | ✅ | ✅ critical |
| `AGENTS.md` | Agent rules; source of truth. | Always | ✅ | ✅ | ✅ | ✅ | ✅ |
| `CLAUDE.md` (+ other tool files) | Pointer to AGENTS.md only. | If the user uses Claude Code or tools that read their own file | when | when | when | when | when |
| `DESIGN.md` | Visual design only. | Once there's a UI | when | when | when | when | — unless it has rich output |
| `docs/ARCHITECTURE.md` | Components, boundaries, key flow. | Always (can be short) | ✅ | ✅ | ✅ | ✅ | ✅ |
| `docs/GLOSSARY.md` | One name per concept. | When naming drift appears; from the start for a domain-heavy product | ✅ | when | when | when | when |

## Phase 1 — building

| File | Why | When | Client work | SaaS | Open source | Internal tool | Library / SDK |
|---|---|---|---|---|---|---|---|
| `docs/specs/NNN-name/` (spec, plan, tasks) | Explicit requirements instead of guesses, and a record of why. | Any feature bigger than a bug fix built with agents. Open source may use `docs/rfcs/`. | when | when | when | when | when |
| `docs/decisions/NNNN-title.md` | Stops agents and newcomers "improving" settled choices. | First expensive-to-reverse choice (DB, framework, hosting, auth, tenancy model). | when | when | when | when | when |
| `docs/DEVELOPMENT.md` | README gets you running; this gets you productive. | When local setup has steps beyond the README quickstart (seeding, workers, webhooks). | when | when | when | when | when |
| `docs/TESTING.md` | Agents write lots of tests, often the wrong kind. | When there's more than one kind of test, or agents write the wrong kind. | when | when | when | when | when |
| `docs/DATA.md` | Data is the hardest thing to change. | Any persistent data store. | when | when | when | when | when |
| `docs/API.md` | One error shape, one pagination style. | Any API (Must if public). | when | when | when | when | — use `docs/USAGE.md` instead |
| `docs/ENVIRONMENT.md` | What each variable is for, where it comes from, whether it's secret. | Any configuration / env vars. Pair with `.env.example`. | when | when | when | when | when |
| `.github/PULL_REQUEST_TEMPLATE.md` | What, why and how it was tested, on every PR. | Work goes through PRs. | when | when | when | when | when |
| Agent commands (`.claude/commands/`, `.cursor/rules/`, `.github/prompts/`) | A repeated agent workflow as one command. | Optional: repeated agent workflows. | when | when | when | when | when |

## Phase 2 — before real users

| File | Why | Client work | SaaS | Open source | Internal tool | Library / SDK |
|---|---|---|---|---|---|---|
| `SECURITY.md` | Researchers report privately; clients and buyers ask for it. | ✅ | ✅ | ✅ | Should | ✅ |
| `CHANGELOG.md` | What changed when, for support, deliveries and upgrades. | ✅ (release notes for client) | ✅ | ✅ | Should | ✅ (semver, critical) |
| `docs/AUTH.md` | Agents forget authorization checks on new endpoints. | If users/roles | ✅ | If users | If users | — |
| `docs/runbooks/deployment.md` | Deploys and rollbacks someone else can do. | If you deploy it | ✅ | If hosted | ✅ | — |
| `docs/runbooks/incident-response.md` | A pre-agreed procedure replaces panic. | If you operate it | ✅ | If hosted | ✅ | — |
| `docs/BILLING.md` | Billing bugs cost money and trust. | Rarely | ✅ if it charges | — | — | — |
| `docs/HANDOVER.md` | So the client's team can run, deploy and change it. | ✅ critical | — | — | When owners change | — |
| `LICENSE` | Without one, nobody can legally use the code. | Per contract | Proprietary notice | ✅ critical | — | ✅ |
| `CONTRIBUTING.md` | Shared rules for getting changes merged. | — | — | ✅ (with AI contribution policy) | — | If public |
| `CODE_OF_CONDUCT.md` | Behaviour expectations and an enforcement contact. | — | — | ✅ | — | If public |
| `docs/USAGE.md` | For a library, the docs are the product. | — | — | If library | — | ✅ critical |
| `.github/ISSUE_TEMPLATE/` | Reports arrive with the details you need. | — | — | ✅ | — | If public |

## Phase 3 — grow / maintain

| File | Why | When | Client work | SaaS | Open source | Internal tool | Library / SDK |
|---|---|---|---|---|---|---|---|
| `CONTRIBUTING.md` (team version) | How the team gets changes merged. | More than one contributor on a private repo. | when | when | when | when | when |
| `docs/ONBOARDING.md` | Access, reading order and a first task for someone new. | Someone new is joining. | when | when | when | when | when |
| `docs/OBSERVABILITY.md` | Logging rules, a never-log list, alerts with actions. | Running in production with logs/alerts. | when | when | when | when | when |
| `docs/postmortems/YYYY-MM-DD-title.md` | What broke, and which check would have caught it. | After every significant incident (any phase). | when | when | when | when | when |
| `docs/COMPLIANCE.md` | Stops anyone adding an unapproved processor or logging personal data. | Personal data processed commercially, B2B security questionnaires, or client requires it (can be Phase 2). | when | when | when | when | when |
| Nested `AGENTS.md` in sub-folders | Folder-specific rules; agents read the nearest one. | Root AGENTS.md passes ~150 lines or a sub-area has its own rules. | when | when | when | when | when |
| `GOVERNANCE.md`, `SUPPORT.md` | How decisions are made, and where questions go. | A growing community. | — | — | when | — | — |

## Situational

`docs/FEATURE_FLAGS.md` (flags in use) · `docs/I18N.md` (multiple languages/currencies) · `docs/PERFORMANCE.md` (budgets matter) · `docs/MOBILE.md` (store releases) · `CODEOWNERS` (team ≥ 3) · `llms.txt` on a public docs site.

## Usually skip

`ROADMAP.md` (use the issue tracker), `CODE_OF_CONDUCT.md` / `GOVERNANCE.md` for private repos, hand-written endpoint or column lists (generate them).
