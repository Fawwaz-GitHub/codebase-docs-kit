---
name: codebase-docs
description: Set up, audit, and upgrade the Markdown docs that give AI coding agents (and humans) the context to work on a codebase — PROJECT.md, README.md, AGENTS.md, CLAUDE.md, DESIGN.md, ARCHITECTURE.md, GLOSSARY.md, specs, ADRs, runbooks, HANDOVER.md, SECURITY.md, CHANGELOG.md and more. Use this whenever the user is starting a new project or repo, asks which .md/doc files a codebase should have, wants to make a repo "AI-ready" or "agent-ready", asks to write or fix AGENTS.md / CLAUDE.md / DESIGN.md / PROJECT.md, wants to know what docs are missing or stale, or is moving to a new phase (launch, first release, client handover, hiring) — for any project type (client work, SaaS, open source, internal tool, or library). Trigger even if they don't say "docs" — for example "my agent keeps building the wrong thing", "prep this repo before I hand it to the client", or "set up a new project the right way".
---

# Codebase docs

Help the user give their codebase the written context that AI agents and people need: **why** the project exists, **what** is being built, **how** it's built, how to **operate** it, and how to **collaborate** on it.

An AI agent starts every session knowing nothing. Whatever isn't written down, it guesses — and it guesses confidently. The goal of this skill is the smallest set of accurate, project-specific files that removes those guesses. Fewer, correct files beat many generic ones: every agent-facing file is loaded into context on every session, and stale docs mislead worse than missing ones.

## Three jobs

Work out which one the user wants (they may want more than one):

1. **Set up** — a new or bare project needs its starting docs.
2. **Audit** — existing docs need checking: what's missing, stale, wrong, or duplicated.
3. **Phase upgrade** — the project is moving on (first release, client handover, hiring, enterprise customers) and needs the docs that go with that phase.

## Step 1 — Gather context (read before you ask)

If you can see the repo, look first, so your questions are few and sharp:
- Existing `.md` files at the root and in `docs/`, plus `.cursorrules`, `.cursor/rules/`, `.github/copilot-instructions.md`, `GEMINI.md`.
- Real commands: `package.json` scripts, `Makefile`, `pyproject.toml`, `Cargo.toml`, `justfile`, CI workflows.
- Stack and structure: frameworks, folders, database/ORM, UI framework and token files (Tailwind config, CSS variables), test runner, deploy config.

Then ask **only what the code can't tell you**. Keep it to one short round — usually these:
- **Project type**: client work, SaaS, open source, internal tool, library/SDK (or a mix).
- **Phase**: just starting · building the first version · about to launch/release/hand over · growing (team, scale, enterprise).
- **The why**: the problem, who it's for, the 3–5 goals, and what is deliberately **out of scope**. This is the part agents get wrong most and the part you cannot infer from code — never invent it. If the user doesn't know yet, write what they gave you and leave clearly marked `TODO:` lines rather than plausible-sounding filler.
- **UI?** If yes, any brand/design direction.
- **Constraints**: deadline, hosting, compliance (e.g. India's DPDP Act, GDPR), team size.

If you can't see the repo, ask for the stack and commands too, or offer to work from whatever they paste.

Skip questions already answered in the conversation. If the user says "just make reasonable assumptions", do so and list the assumptions at the top of your reply.

## Step 2 — Decide which files

Read `references/selection.md`. It maps project type × phase to the files that apply and gives the trigger for adding each. Pick only what fits now; mention (in one line each) the files they'll want at the next phase, so nothing comes as a surprise later.

## Step 3 — Write the files

For each file, read its entry in `references/file-guide.md` (what it must/should/can contain and why) and start from the matching template in `templates/`. Then make it real:

- **Fill with this project's facts** — real commands, real folders, real names, real goals. A template with placeholders left in is not done. Where a fact is genuinely unknown, write `TODO: <what's needed>` so it's visible, not hidden.
- **Write `PROJECT.md` first.** Every other file refers back to it, and agents need the goals and non-goals before anything else.
- **One source of truth per topic.** `AGENTS.md` holds agent rules; `CLAUDE.md` and other tool files just point to it. `DESIGN.md` explains tokens that live in code rather than copying their values. Docs link to each other instead of repeating each other.
- **Keep agent-facing files short.** `AGENTS.md` under ~150 lines, `DESIGN.md` 1–2 pages, `PROJECT.md` one page. Push detail into `docs/`.
- **Commands must be exact.** Agents run them literally. Copy them from the repo's config; if you can't verify one, mark it `TODO: verify`. In a brand-new repo with no code yet, write the commands the chosen stack will use and mark each `TODO: verify` until the project is scaffolded.
- **Don't resolve contradictions by guessing.** If dates, names or facts in the repo disagree with each other or with today's date, leave a `TODO:` that names the conflict.
- **Respect what exists.** In an existing repo, edit and extend the user's files instead of overwriting them, and keep their voice. Merge duplicated agent rules into `AGENTS.md` and turn the others into pointers — but say so, since that changes files they may rely on.
- **No secrets or real personal data** in any doc or example. Use placeholders and fake data, especially in client projects.

Put files where tools look for them: root for `PROJECT.md`, `README.md`, `AGENTS.md`, `CLAUDE.md`, `DESIGN.md`, `SECURITY.md`, `CHANGELOG.md`, `CONTRIBUTING.md`, `LICENSE`, `CODE_OF_CONDUCT.md`; everything else under `docs/` (`docs/specs/NNN-name/`, `docs/decisions/NNNN-title.md`, `docs/runbooks/`, `docs/postmortems/`).

## Auditing existing docs

Read `references/audit.md` for the full checklist. In short, check each file against the code, not against the template:
- **Missing** — files the project's type and phase call for (see `references/selection.md`).
- **Stale or wrong** — commands that don't exist in the scripts, folders that moved, env vars not in `.env.example`, design tokens that differ from the token files, status lines that are out of date.
- **Duplicated or conflicting** — agent rules spread across `AGENTS.md`, `CLAUDE.md`, `.cursorrules`, Copilot instructions; facts repeated in several docs.
- **Bloated** — agent files that are long enough to dilute their own rules.
- **Missing the why** — no goals or non-goals anywhere.

Report findings ranked by impact (an agent running a wrong command or building a non-goal beats a missing changelog), then offer to fix them — or fix them directly if the user asked you to.

## Phase upgrades

When the user says what's happening ("launching next week", "handing over to the client", "first hire starts Monday", "open-sourcing this"), use `references/selection.md` to find the files that phase adds, check what already exists, and write the new ones from the real project. Also update `PROJECT.md`'s status line and anything the change makes stale (e.g. on handover, runbooks must work for the client's team, not just for the original developer).

Writing runbooks means walking through how the project actually builds and deploys, so you'll sometimes find a real bug (a missing `start` script, a lockfile the Dockerfile expects but isn't committed, no `.dockerignore`). This skill is about docs, so don't quietly change code — but don't bury it either. Put these blockers at the top of your summary, explain why they'd break the deploy or handover, and offer to fix them.

When a starting set tells agents to write specs first, include a copy of `templates/spec.md` at `docs/specs/_template.md` so they have something to copy.

## Delivering

- If you can write to the repo, create/update the files there.
- Otherwise, produce the files for the user to drop in (keeping the folder paths).
- End with a short summary: which files you created or changed and why, any `TODO:`s the user must fill (especially in `PROJECT.md`), and the one or two files to add at the next phase. Don't paste the file contents back into the chat.
