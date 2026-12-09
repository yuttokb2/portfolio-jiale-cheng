# Project cards → interactive index + case panel

Status: approved (owner request 2026-12-09; visual gate = screenshots) · Date: 2026-12-09

## Why
Home project cards don't match the site: own visual system (gradients, glow, rounded pastel chips, emoji watermarks, hard-coded colors), bento leaves a hole, small cards truncate. Owner wants them nicer and more interactive.

## What (behavior)
- Desktop (≥1024px): left = project index rows (period · title · company). Hover/focus a row → right sticky case panel swaps to it (title, company, type · period, description, impact, stack, one CTA "read more"). Active row highlighted by a sliding marker. Click row → case page.
- Mobile: same rows as accordion; tap expands the case inline under the row; CTA inside.
- Filter = connected segmented control, only types that exist, with counts.
- Tokens only (`--color-*`, `--rule`), one accent, frame style like the rest of the site. No chips/badges, no emojis, no per-type pastel colors.
- Motion 140–240ms ease-out, transform/opacity only, honors reduced motion.

## Acceptance criteria
- [ ] /es and /en render the index + panel with the 5 featured projects; first one active by default (SSR, no JS needed to read it).
- [ ] Hover/focus switches panel; click goes to `/es/proyectos/<slug>` / `/en/projects/<slug>`.
- [ ] 390px: no horizontal overflow; tap expands a row inline.
- [ ] Filters only show existing types; empty state unreachable via UI.
- [ ] No emoji/category chip rendered in the section; no hex colors in ProjectsGrid.tsx.
- [ ] check 0 errors · smoke green · reviewer 0 blockers · screenshots desktop + mobile reviewed.

## Out of scope
- Section header (eyebrow/title) and the /proyectos listing page — P1 redesign.
