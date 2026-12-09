# Master (owner) account bootstrap

Status: built

## Problem
Admin access was an email allowlist defaulting to yuttokb2@gmail.com, but the only Supabase user is yuttokb@gmail.com → owner locked out. Email-based ownership is also weak (anon key is public; sign-ups may be open).

## Design
- Owner = `app_metadata.role === 'owner'` (writable only with the service key). `isOwner(user)` in `src/lib/auth.ts`. ADMIN_EMAILS removed.
- First run: `/admin/login` shows "Create master account" when no owner exists, **dev server only** (`import.meta.env.DEV`).
- `POST /api/auth/setup`: dev-only (404 in prod), refuses if an owner exists, password ≥12 + confirmation. Existing user with that email → promoted + password replaced + email confirmed; else created confirmed with role owner. Then signs in → /admin.

## Acceptance
- Prod build: POST /api/auth/setup never creates anything.
- After an owner exists: setup form hidden, endpoint returns owner_exists.
- Non-owner accounts: login → not_allowed, signed out. /admin* redirects.
- MANUAL: owner creates account in dev, logs in, edits a text.
