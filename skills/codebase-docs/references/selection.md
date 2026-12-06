# Which files, when

Pick files by **project type** and **phase**. Add a file only when its trigger fires — someone (human or agent) got something wrong or asked twice, a decision is expensive to reverse, or something can break, cost money, or leak data.

## Phases

| Phase | Client work | SaaS | Open source | Internal tool | Library |
|---|---|---|---|---|---|
| **0 — Start** | Kickoff | Idea → first commit | First commit | Request approved | First commit |
| **1 — First version** | Building milestones | Building MVP | v0.x | Building v1 | v0.x |
| **2 — Before real users** | UAT, go-live, handover | Launch, first paying customer | First public release | Rollout | First published release |
| **3 — Grow / maintain** | Retainer, next contract | Scaling, hiring, enterprise | Community growth | More teams | Wider adoption |

## Phase 0 — every project

| File | When | Notes |
|---|---|---|
| `PROJECT.md` | Always | The why. Write first. |
| `README.md` | Always | How to run it. Critical for open source / libraries. |
| `AGENTS.md` | Always | Agent rules; source of truth. |
| `CLAUDE.md` (+ other tool files) | If the user uses Claude Code or tools that read their own file | Pointer to AGENTS.md only. |
| `DESIGN.md` | Once there's a UI | Visual design only. Skip for libraries/CLIs without rich output. |
| `docs/ARCHITECTURE.md` | Always (can be short) | Components, boundaries, key flow. |
| `docs/GLOSSARY.md` | Client work and domain-heavy products: yes. Others: when naming drift appears. | One name per concept. |

## Phase 1 — building

| File | When |
|---|---|
| `docs/specs/NNN-name/` (spec, plan, tasks) | Any feature bigger than a bug fix built with agents. Open source may use `docs/rfcs/`. |
| `docs/decisions/NNNN-title.md` | First expensive-to-reverse choice (DB, framework, hosting, auth, tenancy model). |
| `docs/DEVELOPMENT.md` | When local setup has steps beyond the README quickstart (seeding, workers, webhooks). |
| `docs/TESTING.md` | When there's more than one kind of test, or agents write the wrong kind. |
| `docs/DATA.md` | Any persistent data store. |
| `docs/API.md` | Any API (Must if public). Libraries use `docs/USAGE.md` instead. |
| `docs/ENVIRONMENT.md` | Any configuration / env vars. Pair with `.env.example`. |
| `.github/PULL_REQUEST_TEMPLATE.md` | Work goes through PRs. |
| Agent commands (`.claude/commands/`, `.cursor/rules/`, `.github/prompts/`) | Optional: repeated agent workflows. |

## Phase 2 — before real users

| File | Client | SaaS | Open source | Internal | Library |
|---|---|---|---|---|---|
| `SECURITY.md` | ✅ | ✅ | ✅ | Should | ✅ |
| `CHANGELOG.md` | ✅ (release notes for client) | ✅ | ✅ | Should | ✅ (semver, critical) |
| `docs/AUTH.md` | If users/roles | ✅ | If users | If users | — |
| `docs/runbooks/deployment.md` | If you deploy it | ✅ | If hosted | ✅ | — |
| `docs/runbooks/incident-response.md` | If you operate it | ✅ | If hosted | ✅ | — |
| `docs/BILLING.md` | Rarely | ✅ if it charges | — | — | — |
| `docs/HANDOVER.md` | ✅ critical | — | — | When owners change | — |
| `LICENSE` | Per contract | Proprietary notice | ✅ critical | — | ✅ |
| `CONTRIBUTING.md` | — | — | ✅ (with AI contribution policy) | — | If public |
| `CODE_OF_CONDUCT.md` | — | — | ✅ | — | If public |
| `docs/USAGE.md` | — | — | If library | — | ✅ critical |
| `.github/ISSUE_TEMPLATE/` | — | — | ✅ | — | If public |

## Phase 3 — grow / maintain

| File | When |
|---|---|
| `CONTRIBUTING.md` (team version) | More than one contributor on a private repo. |
| `docs/ONBOARDING.md` | Someone new is joining. |
| `docs/OBSERVABILITY.md` | Running in production with logs/alerts. |
| `docs/postmortems/YYYY-MM-DD-title.md` | After every significant incident (any phase). |
| `docs/COMPLIANCE.md` | Personal data processed commercially, B2B security questionnaires, or client requires it (can be Phase 2). |
| Nested `AGENTS.md` in sub-folders | Root AGENTS.md passes ~150 lines or a sub-area has its own rules. |
| `GOVERNANCE.md`, `SUPPORT.md` | Open source with a growing community. |

## Situational

`docs/FEATURE_FLAGS.md` (flags in use) · `docs/I18N.md` (multiple languages/currencies) · `docs/PERFORMANCE.md` (budgets matter) · `docs/MOBILE.md` (store releases) · `CODEOWNERS` (team ≥ 3) · `llms.txt` on a public docs site.

## Usually skip

`ROADMAP.md` (use the issue tracker), `CODE_OF_CONDUCT.md` / `GOVERNANCE.md` for private repos, hand-written endpoint or column lists (generate them).
