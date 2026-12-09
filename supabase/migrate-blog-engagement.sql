-- ============================================================
-- Blog engagement: unique views, likes, comments
--
-- Every write goes through a server-side API route using the service key,
-- so RLS stays fully closed here: no anon policies at all. If a browser ever
-- reached these tables directly with the publishable key, it would get nothing.
-- ============================================================

-- 1) Unique views ────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS portfolio.post_views (
  id          BIGSERIAL PRIMARY KEY,
  post_id     UUID NOT NULL REFERENCES portfolio.posts(id) ON DELETE CASCADE,
  visitor_id  UUID NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);
-- One row per visitor per post: the counter is "unique readers", not hits.
CREATE UNIQUE INDEX IF NOT EXISTS post_views_unique
  ON portfolio.post_views (post_id, visitor_id);
CREATE INDEX IF NOT EXISTS post_views_post_idx ON portfolio.post_views (post_id);

-- 2) Likes ───────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS portfolio.post_likes (
  id          BIGSERIAL PRIMARY KEY,
  post_id     UUID NOT NULL REFERENCES portfolio.posts(id) ON DELETE CASCADE,
  visitor_id  UUID NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS post_likes_unique
  ON portfolio.post_likes (post_id, visitor_id);
CREATE INDEX IF NOT EXISTS post_likes_post_idx ON portfolio.post_likes (post_id);

-- 3) Comments ────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS portfolio.post_comments (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id      UUID NOT NULL REFERENCES portfolio.posts(id) ON DELETE CASCADE,
  visitor_id   UUID NOT NULL,
  author_name  TEXT NOT NULL CHECK (char_length(author_name) BETWEEN 1 AND 60),
  body         TEXT NOT NULL CHECK (char_length(body) BETWEEN 2 AND 2000),
  -- visible by default so the thread feels alive; the admin can hide any row
  visible      BOOLEAN NOT NULL DEFAULT true,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS post_comments_post_idx
  ON portfolio.post_comments (post_id, created_at DESC);
-- Supports the per-visitor rate limit without a table scan.
CREATE INDEX IF NOT EXISTS post_comments_visitor_idx
  ON portfolio.post_comments (visitor_id, created_at DESC);

-- 4) Lock everything down ────────────────────────────────────
ALTER TABLE portfolio.post_views    ENABLE ROW LEVEL SECURITY;
ALTER TABLE portfolio.post_likes    ENABLE ROW LEVEL SECURITY;
ALTER TABLE portfolio.post_comments ENABLE ROW LEVEL SECURITY;
-- No policies are created on purpose: with RLS on and no policy, every role
-- except the service key is denied. All access is mediated by /api routes.

-- 5) Grants ──────────────────────────────────────────────────
-- New tables inherit no privileges, so even the service key gets 42501 without
-- this. Only service_role is granted: anon and authenticated stay locked out,
-- which is the point — the browser never talks to these tables directly.
GRANT SELECT, INSERT, UPDATE, DELETE
  ON portfolio.post_views, portfolio.post_likes, portfolio.post_comments
  TO service_role;
GRANT USAGE, SELECT
  ON SEQUENCE portfolio.post_views_id_seq, portfolio.post_likes_id_seq
  TO service_role;
