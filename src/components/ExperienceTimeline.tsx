import { useState } from 'react';

interface Job {
  date: string;
  title: string;
  company: string;
  description: string;
  tags: string[];
  current?: boolean;
}

interface Props {
  jobs: Job[];
  lang?: 'en' | 'es';
}

const COPY = {
  es: { expandAll: 'expandir todo', collapseAll: 'plegar todo', active: 'ACTIVO', entries: 'entradas' },
  en: { expandAll: 'expand all', collapseAll: 'collapse all', active: 'ACTIVE', entries: 'entries' },
} as const;

export default function ExperienceTimeline({ jobs, lang = 'es' }: Props) {
  const ordered = [...jobs.filter((j) => j.current), ...jobs.filter((j) => !j.current)];
  // current role starts open — everything else is opt-in detail
  const [open, setOpen] = useState<Set<number>>(
    () => new Set(ordered.map((j, i) => (j.current ? i : -1)).filter((i) => i >= 0))
  );
  const t = COPY[lang];
  const allOpen = open.size === ordered.length;

  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });

  return (
    <div>
      {/* log header */}
      <div className="flex items-center justify-between mb-3 text-[10px] uppercase tracking-[0.18em] text-[var(--color-fg-dim)]">
        <span className="tabular-nums">
          {ordered.length} {t.entries}
        </span>
        <button
          onClick={() => setOpen(allOpen ? new Set() : new Set(ordered.map((_, i) => i)))}
          className="hover:text-[var(--color-accent)] transition-colors"
        >
          {allOpen ? t.collapseAll : t.expandAll}
        </button>
      </div>

      <div className="frame divide-y divide-[var(--rule)]">
        {ordered.map((job, i) => {
          const isOpen = open.has(i);
          return (
            <div key={`${job.company}-${i}`} className="group">
              <button
                onClick={() => toggle(i)}
                aria-expanded={isOpen}
                className="w-full text-left px-4 py-3.5 flex items-start gap-3 hover:bg-white/[0.02] transition-colors"
              >
                {/* expand marker */}
                <span
                  className={`mt-0.5 text-[var(--color-accent)] shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-90' : ''
                  } ${job.current ? '' : 'opacity-45 group-hover:opacity-100'}`}
                >
                  ▸
                </span>

                {/* date rail */}
                <span className="shrink-0 w-[5.5rem] hidden sm:block text-[11px] tabular-nums text-[var(--color-fg-dim)] pt-0.5">
                  {job.date}
                </span>

                <span className="flex-1 min-w-0">
                  <span className="flex flex-wrap items-baseline gap-x-2">
                    <span className="text-[14px] text-[var(--color-fg)] font-medium">{job.title}</span>
                    <span className="text-[12px] text-[var(--color-accent)]">{job.company}</span>
                  </span>
                  <span className="sm:hidden block text-[11px] tabular-nums text-[var(--color-fg-dim)] mt-0.5">
                    {job.date}
                  </span>
                </span>

                {job.current && (
                  <span className="shrink-0 flex items-center gap-1.5 px-2 py-0.5 border border-[var(--rule-hot)] text-[9px] tracking-[0.16em] text-[var(--color-accent)]">
                    <span className="w-1 h-1 bg-[var(--color-accent)] animate-pulse" />
                    {t.active}
                  </span>
                )}
              </button>

              {/* detail — grid-rows trick animates height with no JS measuring */}
              <div
                className="grid transition-[grid-template-rows] duration-300 ease-out"
                style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
              >
                <div className="overflow-hidden">
                  <div className="px-4 pb-4 sm:pl-[7.5rem]">
                    <p className="text-[13px] leading-relaxed text-[var(--color-fg-muted)] mb-3">
                      {job.description}
                    </p>
                    {job.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {job.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 text-[10.5px] border border-[var(--rule)] text-[var(--color-fg-dim)] hover:border-[var(--rule-hot)] hover:text-[var(--color-accent)] transition-colors"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
