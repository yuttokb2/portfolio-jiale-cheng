# Admin: edit site texts without commits

Status: approved · Date: 2026-12-09

## Why
Every copy change today = code edit + commit + deploy. Owner wants to tweak texts (es/en) from /admin and see them live on next page load.

## What (behavior)
- `/admin/texts`: every public text grouped by section (hero, services, process, faq, footer…), one row per key with ES and EN fields side by side. Default value shown as placeholder.
- Save a section → public page shows new text on next request. No commit, no deploy.
- Empty a field → falls back to the code default ("reset").
- Overridden keys are marked, so it's obvious what differs from code.

## Design (as built)
- **No schema change.** Overrides in `portfolio.profile (key, lang, value)` with dotted keys (`ui.process.title`, `services.packages.1.name`).
- Defaults: page copy in `src/i18n/{es,en}.ts`; component copy in `src/i18n/ui/<section>.ts` (`{ en, es }`), registered in `ui/index.ts` → keys `ui.<section>.*`.
- `src/lib/texts.ts`: `getTexts(Astro.locals, lang)` = defaults + overrides, 1 query per request (WeakMap on locals), anon client with 1.5s timeout → defaults if DB down. Islands receive `copy` props.
- `/admin/texts` walks `flatten(defaults)`; save per group = one upsert + one batched delete per lang (empty/equal-to-default → delete).
- Legacy undotted rows (`bio_p1`…) read as `hero.*`, deleted on first save of the hero group (no SQL migration needed).
- Dead keys `hero.tagline` / `hero.role` removed (never rendered). `/admin/profile` removed (superseded). BentoGrid/Welcome removed (unused).
- Security: admin = `isOwner()` (ADMIN_EMAILS env, default owner email) in middleware, login and blog drafts. RLS write policies dropped via `supabase/2026-12-09-lock-writes-to-service-role.sql` (needs approval to apply).

## Acceptance criteria
- [ ] (MANUAL, needs owner login) `/admin/texts` lists all string keys from `es.ts` grouped by top-level section, ES + EN editable.
- [ ] (MANUAL) Edit `hero.bio_p1` (es) in admin → `/es` shows it; `/en` unchanged.
- [ ] (MANUAL) Clear the field → `/es` shows the `es.ts` default again.
- [x] No public user-facing string left hardcoded in components (grep: no `lang === 'es' ?` text ternaries, no inline `{ es: {…}, en: {…} }` copy dicts).
- [x] Pages still render with DB unreachable (defaults only).
- [x] `npm run check` 0 errors · smoke green · reviewer 0 blockers.

## Out of scope (v1)
- Adding/removing/reordering list items (packages, FAQ entries) — text of existing items only.
- Rich text editor; HTML stays allowed only in keys that already render HTML (bio).
- Versioning/history of edits, preview before publish.
- Blog posts, projects, skills, experience (already have their own admin CRUD).

## Risks / notes
- Big mechanical refactor (~19 components). Do it before the P1 visual redesign so the redesign edits i18n, not components.
- Security (pre-existing, flag to reviewer): middleware lets ANY authenticated Supabase user into /admin and RLS `profile_auth_all` lets any authenticated user write. Safe only if Supabase sign-ups are disabled — verify, or restrict to owner's user id.
- Schema data change = SQL file `supabase/2026-12-09-texts-keys.sql`; ask before applying.
