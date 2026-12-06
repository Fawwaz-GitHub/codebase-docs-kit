# Docs audit: Taskboard

I didn't change anything. This report is the only new file.

**What I assumed (you weren't available to ask):**
- Where the docs and the code disagree, the code is right: `package.json`, `pnpm-lock.yaml`, `tailwind.config.ts`, `.env.example` and the actual folders.
- Taskboard is an early-stage SaaS ("Kanban boards for small teams") that you're still building. `STRIPE_SECRET_KEY` suggests paid plans are planned.
- You use both Claude Code and Cursor, because both `CLAUDE.md` and `.cursorrules` exist.
- The component files (`Button.tsx`, `Dialog.tsx`, `page.tsx`) are empty, so I couldn't check whether the code really uses named or default exports. Finding 3 needs your decision.

## The short version

Your agents aren't misbehaving. They're following the docs, and the docs disagree with each other and with the code. The three problems you noticed each come from a specific file:

| What you see | Cause |
|---|---|
| Wrong test commands | `CLAUDE.md` and `README.md` say `npm test`. That script doesn't exist. The real ones are `pnpm test:unit` and `pnpm test:e2e`. |
| Components in random folders | `CLAUDE.md` says `src/ui/`, which doesn't exist. `.cursorrules` says `src/components/ui/`, which is correct. So Claude and Cursor are told different things. |
| Colours all over the place | `DESIGN.md` says blue `#2563EB`, 12px radius and Poppins. The Tailwind config says violet `#7C3AED`, 6px and Inter. It also names `Card` and `Modal` components that don't exist. |

## Findings, most damaging first

### 1. Commands that don't exist (agents run these exactly as written)

- **`CLAUDE.md` line 2 says to run tests with `npm test`.** `package.json` has no `test` script, so this fails, or the agent improvises a fix.
  - **Fix:** Use `pnpm test:unit` (Vitest) and `pnpm test:e2e` (Playwright). Say which to run before finishing.
- **`README.md` lines 6–8 use `npm install`, `npm run dev` and `npm test`.** The repo uses pnpm: `"packageManager": "pnpm@9.12.0"`, and there's a `pnpm-lock.yaml` but no `package-lock.json`. `npm install` would create a second lockfile and could resolve different versions. `npm test` doesn't exist.
  - **Fix:** Use `pnpm install`, `pnpm dev`, `pnpm test:unit`.
- **Some real scripts aren't documented anywhere:** `lint`, `typecheck`, `db:migrate` and `test:e2e`. Agents can't run checks they don't know about.
  - **Fix:** List them all in one place, `AGENTS.md`.

### 2. No "why" document: no PROJECT.md, goals or non-goals

- **The only statement of purpose is one line in the README:** "Kanban boards for small teams". Nothing says what's in scope, what's deliberately out of scope, or what stage the project is at. Without that, agents fill the gaps with features you didn't ask for.
- **Fix:** Add `PROJECT.md`: a one-page brief with the problem, who it's for, 3–5 goals, explicit non-goals and a status line. I can't work these out from the code, so you'd need to supply them. I'd put `TODO:`s where you haven't decided yet rather than invent them.

### 3. Claude and Cursor are given contradictory rules, and there's no AGENTS.md

`CLAUDE.md` and `.cursorrules` contradict each other on almost every line. The code supports `.cursorrules` on every point it covers:

| Topic | `CLAUDE.md` | `.cursorrules` | What the code shows |
|---|---|---|---|
| Package manager / test | `npm test` | `pnpm test:unit` | pnpm; `test:unit` exists |
| Component folder | `src/ui/` | `src/components/ui` | Only `src/components/ui/` exists |
| Exports | default exports | named exports only | Can't tell (files are empty). **You need to choose.** |
| Test framework | Jest | Vitest | `vitest` is installed; Jest isn't |
| Data layer | Mongoose models in `src/models` | — | No Mongoose, no `src/models`. The repo uses **Drizzle + Postgres** (`drizzle-orm`, `postgres`, `drizzle-kit migrate`) |

The Mongoose rule is especially harmful. It tells Claude to build a MongoDB data layer in a Postgres/Drizzle app.

**Fix:**
1. Create `AGENTS.md` as the single source of truth for agent rules. It should hold the real commands, folder layout, the export convention you choose, Vitest for unit tests and Playwright for e2e, and Drizzle/Postgres with `pnpm db:migrate`.
2. Cut `CLAUDE.md` down to a one-line pointer to `AGENTS.md`.
3. Do the same for `.cursorrules`, or move it to `.cursor/rules/`, which is Cursor's current format and is also a pointer.

### 4. Stale design doc (the colours)

- **`DESIGN.md` doesn't match `tailwind.config.ts`:**
  - Primary colour: `#2563EB` (blue) in the doc, `primary: #7C3AED` (violet) in the config
  - Radius: "12px everywhere" in the doc, `borderRadius.DEFAULT: 6px` in the config
  - Font: Poppins in the doc, Inter in the config
  - `primary-fg` isn't mentioned in the doc at all

  Agents that read the doc hard-code blue hex values and `rounded-xl`. Agents that read the config use `bg-primary`. That's why the UI ends up with mixed colours.
- **`DESIGN.md` says "Use the Card and Modal components".** Only `Button` and `Dialog` exist in `src/components/ui/`. Agents will either create new `Card`/`Modal` components or import ones that don't exist, which duplicates `Dialog`.
- **Fix:** Rewrite `DESIGN.md` to describe the tokens by *name* and point to `tailwind.config.ts` for the values. For example: "use `bg-primary`/`text-primary-fg`, never raw hex; default radius; Inter via `font-sans`". List the components that actually exist, and add a rule to reuse `Dialog` for modals.
  - **Your decision:** if the blue/Poppins look is the *intended* brand, the Tailwind config needs changing instead. Either way, the config should be the only place the values live.

### 5. Stale stack and environment facts in the README

- **The README says "Uses MongoDB for storage".** The dependencies and `.env.example` (`postgres://…/taskboard`) say Postgres with Drizzle.
- **The env var lists don't match.** The README lists `NEXTAUTH_SECRET`, but `.env.example` has `AUTH_SECRET`. `STRIPE_SECRET_KEY` is in `.env.example` but isn't documented anywhere. Agents will read the wrong variable name or not know Stripe is part of the setup.
- **Fix:** Correct the storage line. Pick one home for env var docs: a short table in the README for now, or `docs/ENVIRONMENT.md` later. Every variable should match `.env.example` exactly, with a note on what each is for and whether it's required locally.

### 6. Missing files for this stage

For a SaaS that's still being built:
- **Missing now:** `PROJECT.md` (finding 2), `AGENTS.md` (finding 3), and a short `docs/ARCHITECTURE.md`. The architecture doc would cover the Next.js 15 app router, Drizzle/Postgres, auth, email via Resend and Stripe.
- **Soon:** `docs/decisions/0001-postgres-drizzle.md`. The MongoDB-to-Postgres switch is exactly the kind of decision that confuses agents if it isn't written down. Also `docs/DATA.md` once there's a schema, and `docs/TESTING.md`, since unit and e2e tests are separate and agents mix them up.
- **Before launch or the first paying customer:** `SECURITY.md`, `CHANGELOG.md`, `docs/AUTH.md`, `docs/BILLING.md` (because of Stripe) and a deployment runbook.

### 7. Safety check: clean

No real secrets or personal data in any doc. `.env.example` has empty values and a localhost database URL. Nothing to do here.

## Recommended fix order

1. Write `AGENTS.md` with the real commands, folders, Vitest/Playwright and Drizzle/Postgres. Turn `CLAUDE.md` and `.cursorrules` into pointers. This fixes most of the strange agent behaviour.
2. Fix the README commands (pnpm), the storage line and the env vars.
3. Rewrite `DESIGN.md` to point at the Tailwind tokens and the real components.
4. Add `PROJECT.md` with your goals and non-goals.

**Two decisions only you can make:**
- Named or default exports?
- Is the brand the violet/Inter in the config (my assumption) or the blue/Poppins in `DESIGN.md`?

Tell me those, and whether you want me to go ahead, and I'll make the changes.
