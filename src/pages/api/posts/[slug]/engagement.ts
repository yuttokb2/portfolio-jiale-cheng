import type { APIRoute } from 'astro';
import { createSupabaseAdmin, db } from '../../../../lib/supabase';
import { getVisitorId } from '../../../../lib/visitor';

export const prerender = false;

const MAX_COMMENTS_PER_HOUR = 5;
const MAX_LINKS = 2;

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });

/** Resolve a public slug to a post id. Unpublished posts stay invisible. */
async function findPost(admin: ReturnType<typeof createSupabaseAdmin>, slug: string) {
  const { data } = await db(admin)
    .from('posts')
    .select('id, published')
    .eq('slug', slug)
    .maybeSingle();
  return data?.published ? data : null;
}

async function stats(admin: ReturnType<typeof createSupabaseAdmin>, postId: string, visitorId: string) {
  const [views, likes, mine, comments] = await Promise.all([
    db(admin).from('post_views').select('id', { count: 'exact', head: true }).eq('post_id', postId),
    db(admin).from('post_likes').select('id', { count: 'exact', head: true }).eq('post_id', postId),
    db(admin).from('post_likes').select('id').eq('post_id', postId).eq('visitor_id', visitorId).maybeSingle(),
    db(admin)
      .from('post_comments')
      .select('id, author_name, body, created_at')
      .eq('post_id', postId)
      .eq('visible', true)
      .order('created_at', { ascending: false })
      .limit(200),
  ]);

  return {
    views: views.count ?? 0,
    likes: likes.count ?? 0,
    liked: Boolean(mine.data),
    comments: comments.data ?? [],
  };
}

export const GET: APIRoute = async ({ params, cookies }) => {
  const admin = createSupabaseAdmin();
  const post = await findPost(admin, params.slug!);
  if (!post) return json({ error: 'not found' }, 404);

  const visitorId = getVisitorId(cookies);
  return json(await stats(admin, post.id, visitorId));
};

export const POST: APIRoute = async ({ params, cookies, request }) => {
  const admin = createSupabaseAdmin();
  const post = await findPost(admin, params.slug!);
  if (!post) return json({ error: 'not found' }, 404);

  const visitorId = getVisitorId(cookies);
  let payload: any;
  try {
    payload = await request.json();
  } catch {
    return json({ error: 'bad request' }, 400);
  }

  switch (payload?.action) {
    case 'view': {
      // Ignore the conflict: a repeat visit must not inflate the count.
      await db(admin).from('post_views').insert({ post_id: post.id, visitor_id: visitorId });
      break;
    }

    case 'like': {
      const { data: existing } = await db(admin)
        .from('post_likes')
        .select('id')
        .eq('post_id', post.id)
        .eq('visitor_id', visitorId)
        .maybeSingle();

      if (existing) {
        await db(admin).from('post_likes').delete().eq('id', existing.id);
      } else {
        await db(admin).from('post_likes').insert({ post_id: post.id, visitor_id: visitorId });
      }
      break;
    }

    case 'comment': {
      // Honeypot: a hidden field only a bot fills in. Answer 200 so it learns nothing.
      if (typeof payload.website === 'string' && payload.website.trim() !== '') {
        return json(await stats(admin, post.id, visitorId));
      }

      const name = String(payload.author_name ?? '').trim().slice(0, 60);
      const body = String(payload.body ?? '').trim().slice(0, 2000);
      if (name.length < 1 || body.length < 2) {
        return json({ error: 'name and comment are required' }, 422);
      }
      if ((body.match(/https?:\/\//g) ?? []).length > MAX_LINKS) {
        return json({ error: 'too many links' }, 422);
      }

      const hourAgo = new Date(Date.now() - 3600_000).toISOString();
      const { count } = await db(admin)
        .from('post_comments')
        .select('id', { count: 'exact', head: true })
        .eq('visitor_id', visitorId)
        .gt('created_at', hourAgo);

      if ((count ?? 0) >= MAX_COMMENTS_PER_HOUR) {
        return json({ error: 'slow down a moment' }, 429);
      }

      const { error } = await db(admin)
        .from('post_comments')
        .insert({ post_id: post.id, visitor_id: visitorId, author_name: name, body });
      if (error) return json({ error: 'could not save comment' }, 500);
      break;
    }

    default:
      return json({ error: 'unknown action' }, 400);
  }

  return json(await stats(admin, post.id, visitorId));
};
