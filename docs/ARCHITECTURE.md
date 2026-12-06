# Architecture

The kit is four kinds of content that say the same things at different lengths. The main risk is drift: the guide says one thing, the skill or a template says another.

```mermaid
flowchart LR
  G[guide/ — full guide] -->|condensed into| R[skills/…/references/]
  G -->|examples in guide become| T[skills/…/templates/]
  S[skills/…/SKILL.md] -->|loads| R
  S -->|starts from| T
  S -.->|output looks like| E[examples/]
```

## Components
- **Guide** (`guide/AI_ERA_CODEBASE_DOCS_GUIDE.md`): the long, human-facing version. Source of truth for *which files exist, when to add them, and why*.
- **Skill instructions** (`skills/codebase-docs/SKILL.md`): the workflow Claude follows (gather context → pick files → write → deliver). Source of truth for *how the skill behaves*.
- **References** (`skills/codebase-docs/references/`): condensed guide content the skill loads on demand.
  - `selection.md`: project type × phase → which files.
  - `file-guide.md`: per file, Must / Should / Can.
  - `audit.md`: the audit checklist.
- **Templates** (`skills/codebase-docs/templates/`): starting files with `<placeholders>`. Used by the skill and copied by hand by non-Claude users.
- **Examples** (`examples/`): fictional, filled-in output, one per skill job:
  - `fitzone-booking/`: set up (client project, phase 0).
  - `sunrise-dental/`: phase upgrade (client project, handover).
  - `taskboard-audit/`: audit (deliberately broken docs + `audit_report.md`).

## What must change together
| If you change… | Also check… |
|---|---|
| A file's purpose or Must/Should/Can in the guide | `references/file-guide.md`, its template, and examples that contain that file |
| When a file is needed (type/phase) in the guide | `references/selection.md` |
| A template | The guide's example for that file; examples built from it |
| The audit checklist | `references/audit.md`; `examples/taskboard-audit/audit_report.md` |
| A planted problem in `taskboard-audit/` | The finding in `audit_report.md` that cites it (file and line) |
| `SKILL.md` workflow | Whether the examples still look like its output |

## Distribution
- **Copy-folder install:** users copy `skills/codebase-docs/` as-is, so everything the skill needs must live inside that folder.
- **Plugin install:** the repo root is the plugin. `.claude-plugin/marketplace.json` lists one plugin with `"source": "./"`; `.claude-plugin/plugin.json` describes it; Claude Code finds the skill at `skills/codebase-docs/`. Keep that folder name, and bump `version` in `plugin.json` on each release. Check with `claude plugin validate .`.
