import { createClient } from '@supabase/supabase-js';
import { es } from '../i18n/es';
import { en } from '../i18n/en';
import { ui } from '../i18n/ui';

/**
 * Site copy = code defaults (src/i18n) + overrides edited in /admin/texts.
 * Overrides live in portfolio.profile as (key, lang, value) with dotted keys,
 * e.g. `ui.process.title`, `services.packages.1.name`.
 */
export type Lang = 'es' | 'en';

const DEFAULTS = { es: { ...es, ui: ui.es }, en: { ...en, ui: ui.en } };
export type Texts = typeof DEFAULTS.es;

/** Managed by their own admin CRUD (DB tables), so not editable as texts. */
export const EXCLUDED_PREFIXES = ['experience.jobs', 'skills.groups', 'projects.list'];

export function defaultsFor(lang: Lang): Texts {
  return DEFAULTS[lang] as Texts;
}

/** Every string leaf as { 'a.b.0.c': value }. */
export function flatten(obj: unknown, prefix = '', out: Record<string, string> = {}) {
  if (typeof obj === 'string') out[prefix] = obj;
  else if (obj && typeof obj === 'object') {
    for (const [k, v] of Object.entries(obj)) flatten(v, prefix ? `${prefix}.${k}` : k, out);
  }
  return out;
}

/** Set a string leaf; ignores keys that no longer exist in code (stale overrides). */
function setPath(obj: any, path: string, value: string) {
  const parts = path.split('.');
  const last = parts.pop()!;
  for (const p of parts) {
    if (!obj || typeof obj !== 'object') return;
    obj = obj[p];
  }
  if (obj && typeof obj[last] === 'string') obj[last] = value;
}

// Pre-dotted keys from the old profile page (tagline, bio_p1…) belong to `hero`.
const normalizeKey = (k: string) => (k.includes('.') ? k : `hero.${k}`);

type Row = { key: string; lang: string; value: string };

const makeClient = () =>
  createClient(import.meta.env.SUPABASE_URL, import.meta.env.SUPABASE_ANON_KEY, {
    db: { schema: 'portfolio' },
    auth: { persistSession: false, autoRefreshToken: false },
    // Layout calls this on every page: a hanging DB must not stall the site.
    global: { fetch: (url, init) => fetch(url, { ...init, signal: AbortSignal.timeout(1500) }) },
  });
let client: ReturnType<typeof makeClient> | null = null;
/** Cookie-less, portfolio-scoped anon client with a 1.5s timeout, for public cacheable reads. */
export const publicClient = () => (client ??= makeClient());

async function fetchRows(): Promise<Row[]> {
  try {
    const { data } = await publicClient().from('profile').select('key,lang,value');
    return (data as Row[]) ?? [];
  } catch {
    return []; // DB unreachable / not configured → code defaults
  }
}

// One query per request, shared by every component (Astro.locals is per-request).
const perRequest = new WeakMap<object, Promise<Row[]>>();

export async function getTexts(locals: object, lang: Lang): Promise<Texts> {
  if (!perRequest.has(locals)) perRequest.set(locals, fetchRows());
  const rows = (await perRequest.get(locals)!).filter((r) => r.lang === lang && r.value !== '');
  const texts = structuredClone(DEFAULTS[lang]) as Texts;
  // Legacy undotted keys first so an explicit dotted override wins.
  rows.sort((a, b) => Number(a.key.includes('.')) - Number(b.key.includes('.')));
  for (const r of rows) setPath(texts, normalizeKey(r.key), r.value);
  return texts;
}
