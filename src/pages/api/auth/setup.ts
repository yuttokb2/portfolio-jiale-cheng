import type { APIRoute } from 'astro';
import { createSupabaseClient } from '../../../lib/supabase';
import { findOwnerSetup } from '../../../lib/auth';

/**
 * One-time creation of the master (owner) account.
 * Dev server only: production builds return 404, so nobody on the internet can
 * claim the site before you. Also closed for good once an owner exists.
 */
const LOCAL = new Set(['localhost', '127.0.0.1', '[::1]']);

export const POST: APIRoute = async ({ request, cookies, redirect, url }) => {
  // `astro dev --host` would expose this to the LAN: only this machine may claim the site.
  if (!import.meta.env.DEV || !LOCAL.has(url.hostname)) return new Response(null, { status: 404 });

  const form = await request.formData();
  const email = String(form.get('email') ?? '').trim().toLowerCase();
  const password = String(form.get('password') ?? '');
  const confirm = String(form.get('confirm') ?? '');
  if (!email || password.length < 12) return redirect('/admin/login?error=weak_password');
  if (password !== confirm) return redirect('/admin/login?error=mismatch');

  try {
    const { admin, users, hasOwner } = await findOwnerSetup();
    if (hasOwner) return redirect('/admin/login?error=owner_exists');

    const existing = users.find((u) => u.email?.toLowerCase() === email);
    const { error } = existing
      ? await admin.auth.admin.updateUserById(existing.id, {
          password,
          email_confirm: true,
          app_metadata: { ...existing.app_metadata, role: 'owner' },
        })
      : await admin.auth.admin.createUser({ email, password, email_confirm: true, app_metadata: { role: 'owner' } });
    if (error) return redirect('/admin/login?error=server_error');

    const supabase = createSupabaseClient(request, cookies);
    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
    return redirect(signInError ? '/admin/login' : '/admin');
  } catch {
    return redirect('/admin/login?error=server_error');
  }
};
