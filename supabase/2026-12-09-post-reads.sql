-- Real reads: a view becomes a read once the visitor scrolled through most of
-- the article AND spent real active time on it (decided server-side, see src/lib/reads.ts).
-- One row per (post, visitor) as before; existing rows stay as plain views.
BEGIN;
ALTER TABLE portfolio.post_views
  ADD COLUMN IF NOT EXISTS max_depth      SMALLINT NOT NULL DEFAULT 0 CHECK (max_depth BETWEEN 0 AND 100),
  ADD COLUMN IF NOT EXISTS active_seconds INTEGER  NOT NULL DEFAULT 0 CHECK (active_seconds >= 0),
  ADD COLUMN IF NOT EXISTS read_at        TIMESTAMPTZ;
CREATE INDEX IF NOT EXISTS post_views_reads_idx
  ON portfolio.post_views (post_id) WHERE read_at IS NOT NULL;
-- Per-post aggregates for /admin/posts (avoids PostgREST's 1000-row cap).
CREATE OR REPLACE VIEW portfolio.post_read_stats AS
  SELECT post_id,
         count(*)::int                          AS views,
         count(read_at)::int                    AS reads,
         round(avg(max_depth))::int             AS avg_depth
  FROM portfolio.post_views
  GROUP BY post_id;
REVOKE ALL ON portfolio.post_read_stats FROM anon, authenticated;
GRANT SELECT ON portfolio.post_read_stats TO service_role;
COMMIT;
