import type { AstroCookies } from 'astro';

const COOKIE = 'pv_id';
const ONE_YEAR = 60 * 60 * 24 * 365;

/**
 * A stable, meaningless per-browser id used only to deduplicate views and likes.
 * Deliberately not derived from IP or any fingerprint: it is a random UUID the
 * visitor carries, and it identifies nobody. Cleared by clearing cookies.
 */
export function getVisitorId(cookies: AstroCookies): string {
  const existing = cookies.get(COOKIE)?.value;
  if (existing && /^[0-9a-f-]{36}$/i.test(existing)) return existing;

  const id = crypto.randomUUID();
  cookies.set(COOKIE, id, {
    path: '/',
    maxAge: ONE_YEAR,
    httpOnly: true,
    sameSite: 'lax',
    secure: import.meta.env.PROD,
  });
  return id;
}
