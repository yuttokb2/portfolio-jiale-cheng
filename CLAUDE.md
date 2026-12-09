# portfolio-jiale

Astro 5 SSR (node standalone) · React 19 islands · Tailwind 4 · Supabase · framer-motion.
Live: jialecheng.es (+ blog.jialecheng.es → /blog via middleware).

## Commands
- `npm run dev` — dev server :4321 (needs secrets: `infisical run -- npm run dev`)
- `npm run check` — types (astro check). Must be 0 errors.
- `npm run build` — prod build.
- `infisical run -- npm run smoke` — build + boot + hit key routes.

Secrets live in Infisical. Never read or create `.env`; never print secret values.

## Map
- `src/pages/{en,es}/index.astro` — home per lang; strings in `src/i18n/{en,es}.ts`.
- `src/pages/admin/**` — CRUD, guarded by `src/middleware.ts`.
- `src/pages/blog/**` — posts from DB, rendered with `marked` + highlight.js.
- `src/lib/supabase.ts` — clients + `db()` helper + shared types.
- `supabase/*.sql` — schema history (applied by hand / MCP).

## Rules
- Data access always `db(client).from(...)` (schema `portfolio`), never bare `.from`.
  Exception: public cacheable reads (`lib/texts.ts`, `/llms.txt`) use `publicClient()` (no cookies, 1.5s timeout).
- `createSupabaseAdmin()` (service key) only in server code; never in islands.
- User-facing text never inline: page copy in `src/i18n/{es,en}.ts`, component copy in `src/i18n/ui/<section>.ts`
  (`{ en, es }`, same shape, register in `ui/index.ts`). Read with `await getTexts(Astro.locals, lang)`;
  islands get it as a `copy` prop. Owner edits it live in `/admin/texts` (overrides in `portfolio.profile`).
- Admin checks use `isOwner(user)` (`src/lib/auth.ts`), never just "is logged in".
- Schema change = new `supabase/<date>-<name>.sql` + ask before applying.
- Islands (`.tsx`) only where interaction needs JS; static stuff stays `.astro`.

## Workflow
- Non-trivial change → `/feature <idea>` (spec → plan → build → verify → review → distill).
- Done = Stop gate green (check+build, automatic) + smoke green + `reviewer` agent no blockers.
- Same correction twice → add a rule here or a skill. Keep this file < 60 lines.

## Gotchas
- `@astrojs/language-server` pinned 2.16.16 via `overrides`: 2.17+ needs Astro 6. Drop on upgrade.
- Without `SUPABASE_URL/ANON_KEY/SERVICE_KEY` `/blog/` and `/admin/login` 500; smoke skips them.
  Default Infisical env lacks these 3 (has infra tokens only) — TODO: add them or document `--path`.
