# PROJECT.md — codebase-docs-kit

**One line:** A guide, a Claude skill, copy-paste templates and worked examples that show developers which Markdown files give AI coding agents the context to work on their project.

## Context
- **Type:** Open source (MIT)
- **Built by:** one maintainer, working with AI coding agents
- **Stakeholders:** the maintainer decides scope and merges every change. Outside input comes through GitHub issues only (see `CONTRIBUTING.md`).

## The problem
AI coding agents start every session knowing nothing about a project. Whatever isn't written down, they guess, and they guess confidently: wrong commands, wrong folders, features nobody asked for. People know docs would help, but not which Markdown files to write, what goes in each one, or when a project needs more of them.

## Who it's for
1. **Developers building with AI agents** — want a repo their agents can work in without re-explaining the project every session.
2. **Freelancers doing client work** — need docs that capture the client's goals and brand, and that survive a handover.
3. **Solo SaaS builders** — need just enough docs to stop agents drifting, without process overhead.

## Goals
1. Someone can install the skill and set up a repo's docs in **under 5 minutes**.
2. The templates work with **any AI tool**: `AGENTS.md` is the source of truth, and tool-specific files (`CLAUDE.md`, `.cursorrules`, …) only point to it.
3. Every template and example is **accurate** (commands, paths and facts agree with each other and with the guide) and contains **no real client data**.

## Non-goals — do NOT build
- Framework-specific starters (no "Next.js kit", "Django kit"). The kit stays stack-neutral.
- A hosted service, API or CLI tool.
- A paid tier or premium content.
- A website. It gets its own repo; don't add site code, build tooling or a docs generator here.

## Constraints
- Solo maintainer: keep the kit small enough for one person to keep correct.
- Examples are fictional. Names, businesses, people, IDs and contacts must be made up; never copy from real client work.
- Content is plain Markdown that reads well on GitHub with no build step.

## Priorities (when in doubt)
Accuracy > Brevity > Ease of setup > Coverage of more file types

## Success metrics
- A new user goes from install to a filled-in `PROJECT.md` + `AGENTS.md` in under 5 minutes. Checked before each release: install the plugin fresh, run the skill on a scratch repo, and time it.
- No open issues reporting a wrong command, broken link or contradiction between the guide, skill and templates.

## Status
v0.2.0 released (explicit selection tables with a Why per file; `codebase-docs.skill` attached to every release). v0.1.0 was the first public release. Repo: https://github.com/Fawwaz-GitHub/codebase-docs-kit
