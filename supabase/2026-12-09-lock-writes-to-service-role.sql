-- ============================================================
-- Lock writes to service_role only.
-- Before: any `authenticated` Supabase user could INSERT/UPDATE/DELETE
-- portfolio content straight through the REST API with the anon key.
-- All admin writes in the app use the service-role client (bypasses RLS),
-- so the "auth can do everything" policies are unused and only add risk.
-- Public read policies stay untouched.
-- Rollback: re-create the dropped policies from migrate-to-public.sql /
-- migrate-profile-skills-experience.sql.
-- ============================================================

BEGIN;

DROP POLICY IF EXISTS "auth_manage_projects"   ON portfolio.projects;
DROP POLICY IF EXISTS "auth_manage_posts"      ON portfolio.posts;
DROP POLICY IF EXISTS "projects_auth_all"      ON portfolio.projects;
DROP POLICY IF EXISTS "posts_auth_all"         ON portfolio.posts;
DROP POLICY IF EXISTS "profile_auth_all"       ON portfolio.profile;
DROP POLICY IF EXISTS "skill_groups_auth_all"  ON portfolio.skill_groups;
DROP POLICY IF EXISTS "experience_auth_all"    ON portfolio.experience_jobs;

-- Dead legacy profile keys (no longer rendered anywhere).
DELETE FROM portfolio.profile WHERE key IN ('tagline', 'role');

COMMIT;
