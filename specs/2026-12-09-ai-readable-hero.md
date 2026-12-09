# AI-readable profile + monumental hero

Status: built

## Goal
Grab attention of humans (bold hero) and AIs/scrapers (clean machine-readable profile). No pricing anywhere.

## Acceptance
- `/llms.txt` (en) and `/llms.txt?lang=es` return `text/markdown`, built from getTexts + DB (projects, experience, skills), fallback to static defaults. No rates/prices.
- `<link rel="alternate" type="text/markdown">` in Layout head; robots.txt points to /llms.txt; smoke hits `/llms.txt 200`.
- Person JSON-LD has `description`.
- Hero: monumental 3-line headline, one-line sub, one primary CTA, "see this site as an AI reads it" link → native `<dialog>` streaming /llms.txt (instant under reduced motion), copy + close; link works without JS (plain href).
- Bio + track record below the hero fold. Removed: status chip, typed roles, ⌘K hint, secondary CTAs (still in CTA section / nav).
- All copy editable in /admin/texts (`ui.hero.*`, `ui.llms.*`).
- Deliberately NOT done: hidden text / prompt-injection aimed at AIs (deceptive, risks search penalties).
