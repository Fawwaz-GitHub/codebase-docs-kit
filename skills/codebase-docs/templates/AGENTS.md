# AGENTS.md

## Start here
1. Read `PROJECT.md` — goals, **non-goals**, priorities. Don't build anything listed as a non-goal.
2. Use the terms in `docs/GLOSSARY.md` for names in code and UI.
3. For anything bigger than a bug fix, work from `docs/specs/<feature>/`. If there's no spec, write `spec.md` first and ask for approval before coding.

## Project map
- `<path>` — <what lives here>
- `<path>` — <...>

## Commands
- Install: `<cmd>` · Dev: `<cmd>`
- Test all: `<cmd>` · One file: `<cmd> <path>`
- Lint/format: `<cmd>` · Typecheck: `<cmd>`
- Build: `<cmd>` · New migration: `<cmd>`

## Conventions
- <Where new features go>
- <Validation / error handling pattern>
- <Naming, exports, dates/time zones>

## Guardrails — never
- Edit a migration that has already been merged — create a new one.
- Commit `.env*` files or hardcode secrets.
- Use real customer/personal data in fixtures, tests, logs, or prompts.
- Add a dependency without justifying it in the PR.
- <Project-specific danger zone>

## Stop and ask a human when
- The spec is ambiguous or conflicts with PROJECT.md.
- A change touches auth, payments, data deletion, or a non-goal.

## Definition of done
1. `<typecheck> && <lint> && <test>` pass.
2. New behaviour has tests; acceptance criteria are ticked in the spec's `tasks.md`.
3. User-facing change → `CHANGELOG.md` under "Unreleased".
4. Schema/config change → `docs/DATA.md` / `docs/ENVIRONMENT.md` updated.

## More context
Architecture: `docs/ARCHITECTURE.md` · UI: `DESIGN.md` · Data: `docs/DATA.md` · Decisions: `docs/decisions/`
