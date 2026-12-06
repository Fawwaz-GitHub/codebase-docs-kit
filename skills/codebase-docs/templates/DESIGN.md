---
name: <Product name>
tokens_source: <path to tailwind config / CSS variables / theme file>
---

# DESIGN.md
Real token values live in `<tokens_source>`. This file explains how to use them.
If this file and the code disagree, the code wins — then fix this file.

## Principles
1. **<Principle>** — <what it means in practice>
2. **<Principle>** — <...>
3. **One primary action per screen.**

## Colour (semantic tokens only — never raw hex)
| Token | Use |
|---|---|
| `primary` / `primary-fg` | Main actions, active states |
| `bg` / `bg-subtle` / `bg-muted` | Page, panels, hover |
| `fg` / `fg-muted` | Text, secondary text |
| `border` | Dividers, inputs |
| `success` / `warning` / `danger` / `info` | Status and feedback |
Dark mode: <how it works, or "not supported">.

## Typography
<Fonts · scale · default body size · weights to use>

## Spacing & shape
<Base unit and common gaps · radius per element · when shadows are allowed>

## Layout
<App shell · max width · breakpoints · how tables/lists collapse on mobile>

## Components
Use `<path to shared components>`: <Button, Input, Dialog, Table, EmptyState, Skeleton, Toast, ...>.
Missing one? Add it there first; don't hand-roll it in a feature.

## States
- **Loading:** <skeletons vs spinners>
- **Empty:** <pattern>
- **Error:** <inline + toast; never a blank screen>

## Accessibility
Contrast ≥ 4.5:1 · visible focus ring · touch targets ≥ <40–44>px · `aria-label` on icon-only buttons.

## Do / Don't
- ✅ <...>
- ❌ <...>
