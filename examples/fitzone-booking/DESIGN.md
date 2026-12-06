---
name: FitZone Class Booking
tokens_source: src/app/globals.css   # Tailwind v4 @theme tokens (TODO: confirm path when scaffolded)
---

# DESIGN.md
Real token values live in `src/app/globals.css` (Tailwind `@theme`). This file explains how to use them.
If this file and the code disagree, the code wins — then fix this file.

> TODO: FitZone brand — get logo (SVG), brand colours and any font from the client. Until then use a neutral palette with one accent colour as `primary`, and swap values in the token file only.

## Principles
1. **Phone first** — most members will book from a phone browser, often just before a class. Design at 360px, then scale up.
2. **Booking in two taps** — from the timetable: tap a class → confirm. Spots left and start time always visible.
3. **Glanceable for trainers** — the roster must be readable at arm's length in a studio: large names, big attendance toggles.
4. **Plain numbers for the owner** — report screens favour simple tables and totals over decorative charts.
5. **One primary action per screen.**

## Colour (semantic tokens only — never raw hex)
| Token | Use |
|---|---|
| `primary` / `primary-fg` | Main actions (Book, Mark attended), active states |
| `bg` / `bg-subtle` / `bg-muted` | Page, cards, hover |
| `fg` / `fg-muted` | Text, secondary text (times, trainer names) |
| `border` | Dividers, inputs, cards |
| `success` / `warning` / `danger` / `info` | Booked/attended · few spots left · full/cancelled/errors · notices |
Class types (yoga, HIIT, Zumba…) may get a small colour tag each — define them as tokens (`class-yoga` etc.), never inline.
Dark mode: not supported in v1.

## Typography
System font stack until the client supplies a brand font (TODO). Body 16px (prevents iOS zoom on inputs). Use 400 and 600 weights only. Times and counts use tabular numbers (`tabular-nums`).

## Spacing & shape
Tailwind's 4px scale; card padding `p-4`, gaps `gap-3`/`gap-4`. Radius: `rounded-lg` for cards and buttons, `rounded-full` for tags. Shadows only on dialogs/sheets.

## Layout
- **Member:** single column, bottom-anchored primary action on mobile; branch + day picker at top of the timetable.
- **Trainer:** list of today's classes → roster screen.
- **Owner:** sidebar from `md` up; tables scroll horizontally on mobile rather than squashing.
- Breakpoints: Tailwind defaults (`sm` 640, `md` 768, `lg` 1024). Max content width `max-w-5xl`.

## Components
Use `src/components/ui/`: Button, Input, Select, Dialog/Sheet, Card, Badge, Table, EmptyState, Skeleton, Toast.
Missing one? Add it there first; don't hand-roll it in a feature. TODO: decide whether to base these on shadcn/ui (record in an ADR if so).

## States
- **Loading:** skeletons shaped like the content; spinner only inside a button while submitting.
- **Empty:** short sentence + next action ("No classes on this day — try another day").
- **Error:** inline message near the cause + toast for failed actions; never a blank screen. A failed booking must say why (full, too late, already booked).

## Accessibility
Contrast ≥ 4.5:1 · visible focus ring · touch targets ≥ 44px · `aria-label` on icon-only buttons · don't rely on colour alone for full/booked (add text or icon).

## Do / Don't
- ✅ Show spots left ("3 spots left") and booking state on every class card.
- ✅ Confirm cancellations in a dialog.
- ❌ Raw hex colours or arbitrary Tailwind values (`bg-[#ff0000]`, `p-[13px]`).
- ❌ Hover-only interactions — they don't exist on phones.
