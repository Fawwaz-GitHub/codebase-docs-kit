# Auditing existing docs

Check docs against the **code and config**, not against templates. A beautifully formatted AGENTS.md with a wrong test command is worse than none.

## 1. Inventory
List every doc-like file: root `.md` files, `docs/**`, `.cursorrules`, `.cursor/rules/*`, `.github/copilot-instructions.md`, `GEMINI.md`, `.github/*TEMPLATE*`, `.env.example`. Note size (line count) of agent-facing files.

## 2. Check each area

**The why**
- Is there a PROJECT.md (or equivalent brief) with goals and **non-goals**? If not, this is usually the top finding — agents have no way to know what's out of scope.
- Is the status line current?

**Commands (highest risk — agents run them literally)**
- Every command in README/AGENTS.md exists in `package.json` scripts / Makefile / pyproject / CI.
- The package manager matches the lockfile (`pnpm-lock.yaml` vs `package-lock.json` vs `yarn.lock` vs `uv.lock`).
- Runtime version matches `.nvmrc`, `engines`, `.python-version`, CI.

**Structure**
- Folders named in AGENTS.md / ARCHITECTURE.md exist and still hold what's described.
- Components in ARCHITECTURE.md match dependencies and config (e.g. it says Redis but nothing uses Redis).

**Duplication and conflicts**
- Agent rules spread across AGENTS.md, CLAUDE.md, .cursorrules, Copilot instructions. Compare them line by line for contradictions (different test commands, different conventions). Recommend: merge into AGENTS.md, turn the rest into pointers.
- Same facts repeated in several docs (env vars in README and ENVIRONMENT.md) — pick one home.

**Design**
- DESIGN.md token values vs the actual token files (Tailwind config, CSS variables, theme). Flag any mismatch; code wins.
- Components named in DESIGN.md exist in the component folder.

**Config and data**
- Every variable in `.env.example` is documented, and every documented variable is in `.env.example`.
- DATA.md entities match the schema/migrations.

**Size**
- AGENTS.md over ~150 lines, DESIGN.md over ~2 pages, PROJECT.md over ~1 page → suggest trimming or splitting (nested AGENTS.md, links into docs/).

**Safety**
- Real secrets, real customer/patient data, or internal URLs/credentials in docs or examples → top priority to remove (and rotate if a secret was committed).

**Missing for this phase**
- Compare against `selection.md` for the project's type and phase.

## 3. Report

Rank by impact. A good order:
1. Secrets or real personal data in docs
2. Wrong commands / paths agents will execute
3. Missing or empty "why" (goals, non-goals)
4. Conflicting agent rules across tool files
5. Stale architecture/design/data docs
6. Missing files for the current phase
7. Bloat and duplication
8. Cosmetic issues

Format each finding as: **file — problem — evidence — fix.** Keep the report short; then fix (if asked) or offer to.
