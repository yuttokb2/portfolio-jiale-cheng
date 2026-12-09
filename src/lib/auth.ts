import type { User } from '@supabase/supabase-js';
import { createSupabaseAdmin } from './supabase';

/**
 * Only the master account is admin. Being "authenticated" in Supabase is not enough:
 * the anon key is public, so anyone could sign up. `app_metadata` is writable
 * only with the service key, so a user can never grant this role to themselves.
 * The master account is created once via /admin/login in `npm run dev` (see api/auth/setup.ts).
 */
export const isOwner = (user: User | null | undefined): user is User => user?.app_metadata?.role === 'owner';

/** Server-only (service key). ponytail: first page of users only, fine for a single-owner site. */
export async function findOwnerSetup() {
  const admin = createSupabaseAdmin();
  const { data, error } = await admin.auth.admin.listUsers({ perPage: 1000 });
  if (error) throw error;
  return { admin, users: data.users, hasOwner: data.users.some((u) => isOwner(u)) };
}
