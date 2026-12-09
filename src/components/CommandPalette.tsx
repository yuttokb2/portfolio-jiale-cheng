import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

type Cmd = {
  id: string;
  label: string;
  hint?: string;
  group: string;
  href?: string;
  action?: () => void;
  keywords?: string;
};

interface Props {
  lang: 'en' | 'es';
  ctaHref: string;
  email: string;
  /** Featured projects, so the palette can jump straight to a case study */
  projects?: { title: string; slug: string | null }[];
}

const COPY = {
  es: {
    placeholder: 'Escribe un comando o busca…',
    empty: 'sin resultados',
    groups: { nav: 'Navegar', page: 'Páginas', act: 'Acciones', proj: 'Proyectos' },
    // ids must match the section ids actually rendered on the page
    nav: [
      ['services', 'Servicios', 'qué hago y cuánto cuesta'],
      ['scope', 'Alcance', 'qué hago y qué no'],
      ['process', 'Proceso', 'cómo trabajamos'],
      ['work', 'Proyectos', 'casos reales'],
      ['skills', 'Stack', 'herramientas'],
      ['about', 'Experiencia', 'trayectoria'],
      ['faq', 'FAQ', 'dudas frecuentes'],
    ],
    pages: [
      ['/es/servicios', 'Paquetes y precios'],
      ['/es/proyectos', 'Todos los proyectos'],
      ['/blog', 'Blog'],
    ],
    book: 'Reservar llamada',
    mail: 'Escribir un email',
    copy: 'Copiar email',
    copied: 'copiado',
    lang: 'Ver en inglés',
    li: 'LinkedIn',
    top: 'Volver arriba',
  },
  en: {
    placeholder: 'Type a command or search…',
    empty: 'no matches',
    groups: { nav: 'Jump to', page: 'Pages', act: 'Actions', proj: 'Projects' },
    // ids must match the section ids actually rendered on the page
    nav: [
      ['services', 'Services', 'what I do and what it costs'],
      ['scope', 'Scope', 'what I do and don’t'],
      ['process', 'Process', 'how we work'],
      ['work', 'Projects', 'real cases'],
      ['skills', 'Stack', 'tooling'],
      ['about', 'Experience', 'track record'],
      ['faq', 'FAQ', 'common questions'],
    ],
    pages: [
      ['/en/services', 'Packages and pricing'],
      ['/en/projects', 'All projects'],
      ['/blog', 'Blog'],
    ],
    book: 'Book a call',
    mail: 'Send an email',
    copy: 'Copy email',
    copied: 'copied',
    lang: 'View in Spanish',
    li: 'LinkedIn',
    top: 'Back to top',
  },
} as const;

export default function CommandPalette({ lang, ctaHref, email, projects = [] }: Props) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const t = COPY[lang];

  const commands = useMemo<Cmd[]>(() => {
    const home = lang === 'es' ? '/es' : '/en';
    // Those sections live on the home page only — from anywhere else, navigate there.
    const go = (hash: string) => () => {
      const el = document.getElementById(hash);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      else window.location.href = `${home}#${hash}`;
    };
    const projectBase = lang === 'es' ? '/es/proyectos' : '/en/projects';
    return [
      ...t.nav.map(([id, label, hint]) => ({
        id: `nav:${id}`, label, hint, group: t.groups.nav, action: go(id), keywords: `${id} ${hint}`,
      })),
      ...projects.slice(0, 6).map((p) => ({
        id: `proj:${p.slug ?? p.title}`,
        label: p.title,
        hint: lang === 'es' ? 'ver caso' : 'view case',
        group: t.groups.proj,
        href: p.slug ? `${projectBase}/${p.slug}` : projectBase,
      })),
      ...t.pages.map(([href, label]) => ({
        id: `page:${href}`, label, group: t.groups.page, href,
      })),
      { id: 'act:book', label: t.book, group: t.groups.act, href: ctaHref, keywords: 'call cal meeting llamada' },
      { id: 'act:mail', label: t.mail, group: t.groups.act, href: `mailto:${email}`, keywords: 'email correo' },
      {
        id: 'act:copy',
        label: copied ? `${t.copy} — ${t.copied}` : t.copy,
        group: t.groups.act,
        keywords: 'clipboard copiar',
        action: () => {
          navigator.clipboard?.writeText(email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1600);
        },
      },
      { id: 'act:lang', label: t.lang, group: t.groups.act, href: lang === 'es' ? '/en' : '/es', keywords: 'idioma language' },
      { id: 'act:li', label: t.li, group: t.groups.act, href: 'https://www.linkedin.com/in/jiale-cheng-861375184', keywords: 'linkedin social' },
      {
        id: 'act:top', label: t.top, group: t.groups.act, keywords: 'arriba top',
        action: () => window.scrollTo({ top: 0, behavior: 'smooth' }),
      },
    ];
  }, [lang, ctaHref, email, projects, copied, t]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    // subsequence match — typing "sv" still finds "Servicios"
    const matches = (s: string) => {
      let i = 0;
      for (const ch of s.toLowerCase()) if (ch === q[i]) i++;
      return i === q.length;
    };
    return commands.filter(
      (c) => c.label.toLowerCase().includes(q) || (c.keywords ?? '').toLowerCase().includes(q) || matches(c.label)
    );
  }, [query, commands]);

  useEffect(() => setActive(0), [query]);

  const run = useCallback((cmd: Cmd) => {
    if (cmd.action) {
      cmd.action();
      if (cmd.id !== 'act:copy') setOpen(false);
      return;
    }
    if (cmd.href) {
      const external = cmd.href.startsWith('http') || cmd.href.startsWith('mailto:');
      if (external) window.open(cmd.href, cmd.href.startsWith('mailto:') ? '_self' : '_blank', 'noopener');
      else window.location.href = cmd.href;
      setOpen(false);
    }
  }, []);

  // global shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((o) => !o);
        return;
      }
      if (!open) return;
      if (e.key === 'Escape') { e.preventDefault(); setOpen(false); }
      if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)); }
      if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
      if (e.key === 'Enter' && results[active]) { e.preventDefault(); run(results[active]); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, results, active, run]);

  // let anything on the page open it: <button data-cmdk>
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if ((e.target as HTMLElement)?.closest('[data-cmdk]')) { e.preventDefault(); setOpen(true); }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  useEffect(() => {
    if (open) { setQuery(''); setTimeout(() => inputRef.current?.focus(), 10); }
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  useEffect(() => {
    listRef.current?.querySelector('[data-active="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  if (!open) return null;

  let lastGroup = '';
  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center pt-[12vh] px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onMouseDown={(e) => { if (e.target === e.currentTarget) setOpen(false); }}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-[2px]" />

      <div className="relative w-full max-w-xl frame" style={{ background: '#0d0d0e' }}>
        {/* title bar */}
        <div className="flex items-center gap-2 px-3 py-2 border-b border-[var(--rule)]">
          <span className="w-2 h-2 rounded-full bg-[#ff5c47]" />
          <span className="w-2 h-2 rounded-full bg-[#ffa724]" />
          <span className="w-2 h-2 rounded-full bg-[#a9c8ea]" />
          <span className="ml-2 text-[10px] uppercase tracking-[0.2em] text-[var(--color-fg-dim)]">
            jiale@cheng — command
          </span>
        </div>

        {/* input */}
        <div className="flex items-center gap-2 px-4 py-3.5 border-b border-[var(--rule)]">
          <span className="text-[var(--color-accent)] text-sm select-none">$</span>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.placeholder}
            className="flex-1 bg-transparent outline-none text-[15px] text-[var(--color-fg)] placeholder:text-[var(--color-fg-dim)]"
            autoComplete="off"
            spellCheck={false}
          />
          <kbd className="text-[10px] px-1.5 py-0.5 border border-[var(--rule)] text-[var(--color-fg-dim)]">ESC</kbd>
        </div>

        {/* results */}
        <div ref={listRef} className="max-h-[46vh] overflow-y-auto py-2">
          {results.length === 0 && (
            <p className="px-4 py-6 text-sm text-[var(--color-fg-dim)]">
              <span className="text-[var(--color-accent)]">▸</span> {t.empty}
            </p>
          )}
          {results.map((cmd, i) => {
            const header = cmd.group !== lastGroup ? ((lastGroup = cmd.group), cmd.group) : null;
            return (
              <div key={cmd.id}>
                {header && (
                  <p className="px-4 pt-3 pb-1.5 text-[10px] uppercase tracking-[0.2em] text-[var(--color-fg-dim)]">
                    {header}
                  </p>
                )}
                <button
                  data-active={i === active}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => run(cmd)}
                  className={`w-full flex items-baseline gap-3 px-4 py-2 text-left transition-colors ${
                    i === active ? 'bg-[rgba(169,200,234,0.09)]' : 'hover:bg-white/[0.03]'
                  }`}
                >
                  <span className={i === active ? 'text-[var(--color-accent)]' : 'text-[var(--color-fg-dim)]'}>▸</span>
                  <span className="text-[14px] text-[var(--color-fg)]">{cmd.label}</span>
                  {cmd.hint && (
                    <span className="ml-auto text-[11px] text-[var(--color-fg-dim)] truncate max-w-[45%]">{cmd.hint}</span>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {/* footer */}
        <div className="flex items-center gap-4 px-4 py-2 border-t border-[var(--rule)] text-[10px] text-[var(--color-fg-dim)]">
          <span>↑↓ {lang === 'es' ? 'mover' : 'move'}</span>
          <span>⏎ {lang === 'es' ? 'abrir' : 'open'}</span>
          <span className="ml-auto">{results.length} {lang === 'es' ? 'resultados' : 'results'}</span>
        </div>
      </div>
    </div>
  );
}
