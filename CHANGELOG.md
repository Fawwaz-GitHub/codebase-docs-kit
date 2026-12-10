# Changelog

All notable changes to this project are listed here. Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Versions: [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [0.2.0] - 2026-12-10

### Added
- `codebase-docs.skill` on every release (the skill folder, zipped), with README steps to download and unzip it, a Claude app line and "Your first 5 minutes".
- README: Prompt and Files written columns in the Examples table, for each worked example.
- README: "Filled examples by template", a table pointing each template to a filled copy in `examples/`.

### Changed
- `selection.md`: every phase table now has a column per project type and a one-line "Why", so per-type rules are cells, not sentences (`DESIGN.md` for libraries, `docs/GLOSSARY.md` for client work, `docs/API.md` for libraries, `GOVERNANCE.md`/`SUPPORT.md` for open source). The rules themselves are unchanged.
- Labels: "Library / SDK" and "3 — Grow & maintain" (`selection.md`, guide's phase roadmap).

## [0.1.0] - 2026-12-07

### Added
- Guide: which Markdown files an AI-assisted codebase needs, by project type and phase.
- `codebase-docs` Claude skill to set up, audit and upgrade a repo's docs, installable as a Claude Code plugin from this repo.
- Templates: `PROJECT.md`, `README.md`, `AGENTS.md`, `CLAUDE.md`, `DESIGN.md`, `ARCHITECTURE.md`, `GLOSSARY.md`, `HANDOVER.md`, spec and ADR.
- Fictional worked examples: `fitzone-booking` (set up), `sunrise-dental` (phase upgrade), `taskboard-audit` (audit).
- Issue forms for bug reports and suggestions.

[Unreleased]: https://github.com/Fawwaz-GitHub/codebase-docs-kit/compare/v0.2.0...HEAD
[0.2.0]: https://github.com/Fawwaz-GitHub/codebase-docs-kit/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/Fawwaz-GitHub/codebase-docs-kit/releases/tag/v0.1.0
