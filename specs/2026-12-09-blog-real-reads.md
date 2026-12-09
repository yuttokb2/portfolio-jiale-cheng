# Blog: real reads

Status: built (SQL pending apply)

## Goal
Count real reads, not page loads. Owner sees views / reads / read-rate / avg depth per post.

## Design
- `post_views` gains `max_depth` (0-100), `active_seconds`, `read_at` (supabase/2026-12-09-post-reads.sql). Still one row per (post, visitor cookie).
- Tracker `<script>` in blog/[slug].astro: active seconds = tab visible + input in last 45s; depth = % of `.article-body` scrolled past. sendBeacon `{action:'progress'}` on load (view), when threshold crossed, on hide/pagehide.
- Server (`engagement.ts` progress): ignores bot UAs, keeps max of depth/seconds, sets `read_at` once when depth ≥ 60 and seconds ≥ clamp(30% of reading_time, 20s, 240s) (`src/lib/reads.ts`).
- Not tracked: drafts, owner (tracker not rendered when isOwner), `navigator.webdriver`.
- Public counter "N readers" = real reads. Admin /admin/posts column "Readers".

## Acceptance
- Load post → row with depth≈first screen, seconds 0, read_at null.
- Scroll ≥60% + active ≥ threshold → read_at set; counter +1. Repeat visits never double count.
- Bot UA POST → 204, no row.
- Without the SQL applied, nothing crashes (counter shows 0).
