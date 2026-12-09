# codebase-docs-kit

Which Markdown files give AI coding agents the context to work on your project, and what goes in each one. A guide, a Claude skill, copy-paste templates and worked examples. **What & why:** see [PROJECT.md](PROJECT.md).

Works for client work, SaaS, open source, internal tools and libraries. The templates work with any AI tool: [`AGENTS.md`](skills/codebase-docs/templates/AGENTS.md) is the source of truth, and files like `CLAUDE.md` just point to it.

## Quickstart (Claude Code)

**Option A: download the skill**

1. Download [`codebase-docs.skill`](https://github.com/Fawwaz-GitHub/codebase-docs-kit/releases/latest/download/codebase-docs.skill) from the latest release.
2. Unzip it into your skills folder:

   ```bash
   unzip codebase-docs.skill -d ~/.claude/skills/
   ```

   For one project only, unzip it into that project's `.claude/skills/` instead.
3. In your project, ask Claude:

   ```text
   Use the codebase-docs skill to set up the docs for this repo.
   ```

   It reads the repo, asks a few questions it can't answer from the code (goals, non-goals, phase), and writes the files.

**Option B: install as a plugin** (updates with `/plugin`)

```text
/plugin marketplace add Fawwaz-GitHub/codebase-docs-kit
/plugin install codebase-docs@codebase-docs-kit
```

**Option C: copy the skill folder**

```bash
git clone https://github.com/Fawwaz-GitHub/codebase-docs-kit.git
cp -r codebase-docs-kit/skills/codebase-docs ~/.claude/skills/
```

For one project only, copy it into that project's `.claude/skills/` instead.

## Claude app

Download [`codebase-docs.skill`](https://github.com/Fawwaz-GitHub/codebase-docs-kit/releases/latest/download/codebase-docs.skill) and add it as a skill in the Claude app, if your plan or organisation allows custom skills.

## Not using Claude?

Copy the templates you need from [`skills/codebase-docs/templates/`](skills/codebase-docs/templates/) into your repo and fill them in by hand or with your agent. Start with `PROJECT.md`, then `AGENTS.md`. Then point your tool's own rules file, such as `.cursorrules` or `.github/copilot-instructions.md`, to `AGENTS.md`, the way the [`CLAUDE.md`](skills/codebase-docs/templates/CLAUDE.md) template does. The [guide](guide/AI_ERA_CODEBASE_DOCS_GUIDE.md) says which files you need for your project type and phase.

## Your first 5 minutes

1. `PROJECT.md`: why the project exists, its goals and its non-goals. Write it first: every other file refers back to it.
2. `AGENTS.md`: the rules and exact commands agents follow.
3. `CLAUDE.md`: one pointer to `AGENTS.md`, so Claude reads the same rules.
4. `DESIGN.md`, if the project has a UI.

## What's in here

| Path | What it is |
|---|---|
| [`guide/AI_ERA_CODEBASE_DOCS_GUIDE.md`](guide/AI_ERA_CODEBASE_DOCS_GUIDE.md) | The full guide: every file, when to add it, what it must/should/can contain, and why. |
| [`skills/codebase-docs/`](skills/codebase-docs/) | The Claude skill: `SKILL.md`, condensed references, and the templates. |
| [`skills/codebase-docs/templates/`](skills/codebase-docs/templates/) | Copy-paste templates (`PROJECT.md`, `AGENTS.md`, `CLAUDE.md`, `DESIGN.md`, `README.md`, `ARCHITECTURE.md`, `GLOSSARY.md`, `HANDOVER.md`, spec, ADR). |
| [`.claude-plugin/`](.claude-plugin/) | Plugin and marketplace manifests, so Claude Code can install the skill from this repo. |
| [`examples/`](examples/) | Worked examples, all fictional (below). |

## Examples

| Example | Shows | Prompt | Files written |
|---|---|---|---|
| [`examples/fitzone-booking/`](examples/fitzone-booking/) | **Set up**: a client project at kickoff (gym class booking), no code yet. | Set up the docs for a new client project: class booking for FitZone, a gym chain with 3 branches in Pune. No code yet. | `PROJECT.md`, `README.md`, `AGENTS.md`, `CLAUDE.md`, `DESIGN.md`, `docs/ARCHITECTURE.md`, `docs/DATA.md`, `docs/GLOSSARY.md`, `docs/decisions/0001-stack-and-hosting.md`, `docs/specs/_template.md` |
| [`examples/sunrise-dental/`](examples/sunrise-dental/) | **Phase upgrade**: a client project at handover (clinic booking), with runbooks, security and compliance docs. | We're handing the clinic booking app over to Sunrise Dental's own team. Get the docs ready for handover. | `docs/HANDOVER.md`, `docs/runbooks/deployment.md`, `docs/runbooks/incident-response.md`, `SECURITY.md`, `CHANGELOG.md`, `docs/COMPLIANCE.md` |
| [`examples/taskboard-audit/`](examples/taskboard-audit/) | **Audit**: a SaaS repo whose docs contradict the code, and the resulting [`audit_report.md`](examples/taskboard-audit/audit_report.md). | My agents keep running the wrong test commands, putting components in random folders and using the wrong colours. Audit the docs. | `audit_report.md` |

**Prompt** is the kind of one-line request that starts each job. **Files written** are the files the skill created in that run, relative to the example's folder; a phase upgrade also updates files that already exist, such as the status line in `PROJECT.md`.

### Filled examples by template

A filled copy of each template, from the examples above. `taskboard-audit` is left out: its docs are wrong on purpose.

| Template | Example file |
|---|---|
| `PROJECT.md` | [`examples/fitzone-booking/PROJECT.md`](examples/fitzone-booking/PROJECT.md) |
| `AGENTS.md` | [`examples/fitzone-booking/AGENTS.md`](examples/fitzone-booking/AGENTS.md) |
| `README.md` | [`examples/fitzone-booking/README.md`](examples/fitzone-booking/README.md) |
| `DESIGN.md` | [`examples/fitzone-booking/DESIGN.md`](examples/fitzone-booking/DESIGN.md) |
| `ARCHITECTURE.md` | [`examples/fitzone-booking/docs/ARCHITECTURE.md`](examples/fitzone-booking/docs/ARCHITECTURE.md) |
| `GLOSSARY.md` | [`examples/fitzone-booking/docs/GLOSSARY.md`](examples/fitzone-booking/docs/GLOSSARY.md) |
| `adr.md` | [`examples/fitzone-booking/docs/decisions/0001-stack-and-hosting.md`](examples/fitzone-booking/docs/decisions/0001-stack-and-hosting.md) |
| `HANDOVER.md` | [`examples/sunrise-dental/docs/HANDOVER.md`](examples/sunrise-dental/docs/HANDOVER.md) |

## Contributing

Bug reports and suggestions are welcome as issues; PRs aren't accepted for now. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE)
