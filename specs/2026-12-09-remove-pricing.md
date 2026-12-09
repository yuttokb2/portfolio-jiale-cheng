# Remove pricing & fake metrics

Status: done · Date: 2026-12-09

## Why
Owner doesn't want rates or billing terms public. Hero "live readouts" sparklines use invented series: misleading + flagged by gemini-frontend-design as fake telemetry.

## What (behavior)
- No amount, rate, discount, deposit or billing model visible anywhere (es/en), nor in JSON-LD.
- Hero has no metrics/sparkline panel and no pulsing "live" dot.

## Acceptance criteria
- [x] `/es`, `/en`, `/es/servicios`, `/en/services` HTML contains no billing wording: `€`, `EUR`, `priceRange`, JSON-LD `offers`/`"price":`, "Anticipo", "upfront", "hourly", "propuesta cerrada".
- [x] Hero HTML has no `spark` / `readouts` / `lecturas en vivo`.
- [x] Service cards still render name, tagline, description, features, CTA.
- [x] `npm run check` 0 errors · smoke green.

## Out of scope
- Visual redesign (P1), copy rewrite beyond removing billing info.

## Notes / decisions
- Removed FAQ items that are only about pricing; reworded process steps instead of deleting them.
- Allowed: project copy about competitor "price tracking"; value prop "dejar de pagar por horas humanas" (not a rate); "Gratis/Free" discovery call (owner to confirm).
- Guarantee reworded without money ("sin compromiso").
- Kept "factura intracomunitaria" (billing jurisdiction, no amount) — revisit if owner wants.
