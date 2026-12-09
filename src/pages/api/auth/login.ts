import type { APIRoute } from 'astro';
import { createSupabaseClient } from '../../../lib/supabase';
import { isOwner } from '../../../lib/auth';

export const POST: APIRoute = async ({ request, cookies, redirect }) => {
  const formData = await request.formData();
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  if (!email || !password) {
    return redirect('/admin/login?error=invalid_credentials');
  }

  const supabase = createSupabaseClient(request, cookies);
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return redirect('/admin/login?error=invalid_credentials');
  }
  if (!isOwner(data.user)) {
    await supabase.auth.signOut();
    return redirect('/admin/login?error=not_allowed');
  }

  return redirect('/admin');
};
