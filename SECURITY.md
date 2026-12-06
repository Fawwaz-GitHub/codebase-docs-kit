# Security

This repo contains Markdown and a Claude skill made of instructions; it runs no code of its own. Still, a skill tells an AI agent what to do in someone's repo, so some problems are security problems.

## In scope
- Skill instructions or templates that could lead an agent to expose secrets, commit `.env` files, put personal data in docs, or run something harmful.
- Real personal or client data that ended up in an example.

## Reporting
Report privately through GitHub's **Report a vulnerability** (Security tab → Advisories) on this repo. Don't open a public issue.

Direct link: https://github.com/Fawwaz-GitHub/codebase-docs-kit/security/advisories/new

Include the file and line, what could go wrong, and how to reproduce it (for skill behaviour: the prompt and the kind of repo).

You'll get a reply within 7 days. TODO: confirm this response time.

## Supported versions
Only the latest release.
