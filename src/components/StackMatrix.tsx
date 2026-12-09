import { useMemo, useState } from 'react';

interface Group {
  category: string;
  skills: string[];
}

interface Props {
  groups: Group[];
  lang: 'en' | 'es';
}

const COPY = {
  es: { filter: 'filtrar stack…', all: 'todo', tools: 'herramientas', shown: 'visibles', empty: 'nada coincide con' },
  en: { filter: 'filter stack…', all: 'all', tools: 'tools', shown: 'shown', empty: 'nothing matches' },
} as const;

export default function StackMatrix({ groups, lang }: Props) {
  const [query, setQuery] = useState('');
  const [only, setOnly] = useState<string | null>(null);
  const t = COPY[lang];

  const total = useMemo(() => groups.reduce((n, g) => n + g.skills.length, 0), [groups]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return groups
      .filter((g) => !only || g.category === only)
      .map((g) => ({ ...g, skills: q ? g.skills.filter((s) => s.toLowerCase().includes(q)) : g.skills }))
      .filter((g) => g.skills.length > 0);
  }, [groups, query, only]);

  const shown = filtered.reduce((n, g) => n + g.skills.length, 0);

  return (
    <div>
      {/* control bar */}
      <div className="frame mb-6">
        <div className="flex flex-col md:flex-row md:items-center gap-3 px-4 py-3">
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <span className="text-[var(--color-accent)] select-none">$</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.filter}
              spellCheck={false}
              autoComplete="off"
              aria-label={t.filter}
              className="flex-1 min-w-0 bg-transparent outline-none text-sm text-[var(--color-fg)] placeholder:text-[var(--color-fg-dim)]"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="text-[var(--color-fg-dim)] hover:text-[var(--color-accent)] text-xs"
                aria-label="clear"
              >
                ✕
              </button>
            )}
          </div>
          <span className="text-[10px] uppercase tracking-[0.18em] text-[var(--color-fg-dim)] tabular-nums shrink-0">
            {shown}/{total} {t.shown}
          </span>
        </div>

        {/* category toggles */}
        <div className="flex flex-wrap gap-px border-t border-[var(--rule)] bg-[var(--rule)]">
          <button
            onClick={() => setOnly(null)}
            className={`px-3 py-2 text-[11px] uppercase tracking-[0.14em] transition-colors ${
              only === null
                ? 'bg-[var(--color-accent)] text-black'
                : 'bg-[var(--color-bg-elev)] text-[var(--color-fg-muted)] hover:text-[var(--color-fg)]'
            }`}
          >
            {t.all}
          </button>
          {groups.map((g) => (
            <button
              key={g.category}
              onClick={() => setOnly(only === g.category ? null : g.category)}
              className={`px-3 py-2 text-[11px] uppercase tracking-[0.14em] transition-colors ${
                only === g.category
                  ? 'bg-[var(--color-accent)] text-black'
                  : 'bg-[var(--color-bg-elev)] text-[var(--color-fg-muted)] hover:text-[var(--color-fg)]'
              }`}
            >
              {g.category}
              <span className="ml-1.5 opacity-50 tabular-nums">{g.skills.length}</span>
            </button>
          ))}
        </div>
      </div>

      {/* matrix */}
      {filtered.length === 0 ? (
        <p className="frame px-4 py-8 text-sm text-[var(--color-fg-dim)]">
          <span className="text-[var(--color-accent)]">▸</span> {t.empty} “{query}”
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((g, gi) => (
            <div key={g.category} className="frame lift p-5 pt-6">
              <span className="frame-label">
                {String(gi + 1).padStart(2, '0')} · {g.category}
              </span>

              <ul className="space-y-1">
                {g.skills.map((s) => (
                  <li key={s} className="flex items-baseline text-[13px] group/item">
                    <span className="text-[var(--color-accent)] opacity-40 group-hover/item:opacity-100 transition-opacity mr-2">
                      ▸
                    </span>
                    <span className="text-[var(--color-fg-muted)] group-hover/item:text-[var(--color-fg)] transition-colors">
                      {highlight(s, query)}
                    </span>
                    <span className="leader" />
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex items-center gap-2">
                <div className="bar-track flex-1">
                  <div
                    className="bar-fill transition-[width] duration-500"
                    style={{ width: `${Math.min(100, (g.skills.length / 12) * 100)}%` }}
                  />
                </div>
                <span className="text-[10px] tabular-nums text-[var(--color-fg-dim)]">
                  {g.skills.length} {COPY[lang].tools}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/** Mark the matched substring so filtering feels responsive. */
function highlight(text: string, query: string) {
  const q = query.trim();
  if (!q) return text;
  const i = text.toLowerCase().indexOf(q.toLowerCase());
  if (i === -1) return text;
  return (
    <>
      {text.slice(0, i)}
      <mark className="bg-transparent text-[var(--color-accent)]">{text.slice(i, i + q.length)}</mark>
      {text.slice(i + q.length)}
    </>
  );
}
