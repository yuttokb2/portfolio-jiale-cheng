import { useEffect, useRef, useState } from 'react';

interface Comment {
  id: string;
  author_name: string;
  body: string;
  created_at: string;
}

interface Stats {
  views: number;
  likes: number;
  liked: boolean;
  comments: Comment[];
}

export default function PostEngagement({ slug }: { slug: string }) {
  const [stats, setStats] = useState<Stats | null>(null);
  const [name, setName] = useState('');
  const [body, setBody] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const honeypot = useRef<HTMLInputElement>(null);
  const endpoint = `/api/posts/${slug}/engagement`;

  const send = async (payload: Record<string, unknown>) => {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data?.error ?? 'something went wrong');
    return data as Stats;
  };

  // Registering the read also returns the current stats — one round trip.
  useEffect(() => {
    let alive = true;
    send({ action: 'view' })
      .then((d) => alive && setStats(d))
      .catch(() => {
        fetch(endpoint)
          .then((r) => r.json())
          .then((d) => alive && setStats(d))
          .catch(() => {});
      });
    return () => { alive = false; };
  }, [slug]);

  const like = async () => {
    if (!stats) return;
    // optimistic: the button should never feel laggy
    setStats({ ...stats, liked: !stats.liked, likes: stats.likes + (stats.liked ? -1 : 1) });
    try {
      setStats(await send({ action: 'like' }));
    } catch {
      setStats(stats);
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSending(true);
    try {
      setStats(await send({
        action: 'comment',
        author_name: name,
        body,
        website: honeypot.current?.value ?? '',
      }));
      setBody('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'could not post');
    } finally {
      setSending(false);
    }
  };

  const fmt = (iso: string) =>
    new Date(iso).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

  return (
    <section className="pe">
      <div className="pe-bar">
        <button
          onClick={like}
          className={`pe-like${stats?.liked ? ' is-on' : ''}`}
          disabled={!stats}
          aria-pressed={Boolean(stats?.liked)}
        >
          <span aria-hidden="true">{stats?.liked ? '★' : '☆'}</span>
          <span>{stats?.likes ?? '—'}</span>
        </button>
        <span className="pe-views">
          {stats ? `${stats.views} ${stats.views === 1 ? 'reader' : 'readers'}` : '…'}
        </span>
      </div>

      <h2 className="pe-title">
        Comments {stats ? <span className="pe-count">{stats.comments.length}</span> : null}
      </h2>

      <form className="pe-form" onSubmit={submit}>
        <input
          className="pe-input"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={60}
          required
        />
        <textarea
          className="pe-input pe-textarea"
          placeholder="Leave a comment…"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          maxLength={2000}
          rows={3}
          required
        />
        {/* honeypot — hidden from people, irresistible to bots */}
        <input
          ref={honeypot}
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          style={{ position: 'absolute', left: '-9999px', width: 1, height: 1 }}
        />
        {error && <p className="pe-error">{error}</p>}
        <div className="pe-actions">
          <span className="pe-hint">No account needed. Be kind.</span>
          <button type="submit" className="pe-submit" disabled={sending || !name.trim() || body.trim().length < 2}>
            {sending ? 'Posting…' : 'Post comment'}
          </button>
        </div>
      </form>

      <ul className="pe-list">
        {stats?.comments.length === 0 && <li className="pe-empty">No comments yet. Be the first.</li>}
        {stats?.comments.map((c) => (
          <li key={c.id} className="pe-item">
            <div className="pe-meta">
              <span className="pe-author">{c.author_name}</span>
              <span className="pe-date">{fmt(c.created_at)}</span>
            </div>
            <p className="pe-body">{c.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
