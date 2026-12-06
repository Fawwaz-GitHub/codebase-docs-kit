# AGENTS.md

This repo is documentation, not an app: a guide, a Claude skill, templates and examples. There is no build, no test suite and no package manager.

## Start here
1. Read `PROJECT.md`: goals, **non-goals**, priorities. Don't build anything listed as a non-goal (no framework starters, hosted service, paid tier or website code).
2. Read `docs/ARCHITECTURE.md` to see which file is the source of truth for what, and what has to change together.
3. For anything bigger than a typo, say which files you'll change and why before editing.

## Project map
- `guide/AI_ERA_CODEBASE_DOCS_GUIDE.md`: the full human-facing guide.
- `skills/codebase-docs/SKILL.md`: the skill's instructions (what Claude does when the skill triggers).
- `skills/codebase-docs/references/`: condensed versions of the guide that the skill loads (`selection.md`, `file-guide.md`, `audit.md`).
- `skills/codebase-docs/templates/`: copy-paste templates. Placeholders use `<angle brackets>`.
- `.claude-plugin/`: plugin + marketplace manifests (the repo root is the plugin).
- `examples/`: fictional worked examples, one per skill job (set up, phase upgrade, audit).

## Commands
None to install or build. Useful checks:
- Unfilled placeholders in examples (should print nothing): `grep -rnE "<[A-Z][a-z]+[^>]*>" examples --include=*.md --exclude=_template.md`
- Real-looking contact data in examples (review each hit): `grep -rnE "[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[a-z]{2,}|\+[0-9]{1,3}[ -]?[0-9]" examples`
- Validate the plugin manifests: `claude plugin validate .`
- Test the skill: copy `skills/codebase-docs/` into `~/.claude/skills/`, then run it on a scratch repo.

## Conventions
- Plain GitHub-flavoured Markdown. No HTML, no build step, no site generator.
- Short sentences, plain words, second person ("you"). Must / Should / Can for requirement levels.
- File and folder names: examples use kebab-case folders (`examples/sunrise-dental/`); doc files keep their conventional names (`AGENTS.md`, `docs/specs/NNN-name/`).
- Examples must look like real output of the skill: follow the skill's own rules (one page `PROJECT.md`, `AGENTS.md` under ~150 lines, `TODO:` for unknowns, `CLAUDE.md` only points to `AGENTS.md`).

## Guardrails — never
- Put real client, company, person, phone, email, address or account data in any template or example. Invent it, and check it doesn't name a real business you know of.
- "Fix" the deliberate problems in `examples/taskboard-audit/`. Its `README.md`, `CLAUDE.md`, `.cursorrules` and `DESIGN.md` are wrong on purpose, and its `src/` files are empty on purpose; `audit_report.md` describes those problems by file and line. Change one, change the other.
- Fill `TODO:` lines in examples with invented facts. They're there to show the "never invent the why" rule.
- Change a rule in the guide without updating the matching reference/template (or the reverse). See `docs/ARCHITECTURE.md`.
- Add framework-specific content, a website, tooling that needs installing, or anything paid.

## Stop and ask a human when
- The guide and the skill references disagree and it isn't clear which is right.
- A change would add, remove or rename a file type the kit recommends.
- A change touches `SKILL.md`'s `description` (it controls when the skill triggers).

## Definition of done
1. Every path and link you touched resolves (relative links, folder names).
2. The guide, `references/` and `templates/` still agree on anything you changed.
3. The placeholder and contact-data checks above show nothing new.
4. Manifests touched → `claude plugin validate .` passes.
5. User-facing change → `CHANGELOG.md` under "Unreleased".

## More context
Why: `PROJECT.md` · How the pieces fit: `docs/ARCHITECTURE.md` · Contributions: `CONTRIBUTING.md`
