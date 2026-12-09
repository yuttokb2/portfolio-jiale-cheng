import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { useMemo, useState } from 'react';

export interface BentoProject {
  slug: string | null;
  title: string;
  company: string;
  period: string;
  description: string;
  impact: string[];
  technologies: string[];
  project_type?: string;
  category?: string;
  icon?: string;
  preview_image?: string | null;
  tags?: string[];
}

type Copy = typeof import('../i18n/ui/projectsGrid').default['es'];

interface Props {
  projects: BentoProject[];
  lang: 'es' | 'en';
  copy: Copy;
}

const FILTERS = ['all', 'corporate', 'freelance', 'side-project', 'research', 'teaching', 'oss'] as const;
type FilterKey = (typeof FILTERS)[number];
const LABEL_KEY: Record<FilterKey, keyof Copy['filters']> = {
  all: 'all',
  corporate: 'corporate',
  freelance: 'freelance',
  'side-project': 'side',
  research: 'research',
  teaching: 'teaching',
  oss: 'oss',
};

// project_type is free text in the DB: unknown values count as corporate.
const typeOf = (p: BentoProject): FilterKey =>
  (FILTERS as readonly string[]).includes(p.project_type ?? '') && p.project_type !== 'all'
    ? (p.project_type as FilterKey)
    : 'corporate';
const EASE = [0.22, 1, 0.36, 1] as const;
const startYear = (period: string) => period.match(/\d{4}/)?.[0] ?? period;

/** The full case: shared by the desktop panel and the mobile accordion. */
function CaseBody({ project, href, copy, ctaTabbable = true }: {
  project: BentoProject; href: string | null; copy: Copy; ctaTabbable?: boolean;
}) {
  return (
    <>
      <p className="text-sm text-[var(--color-fg-dim)] mb-3">
        {copy.filters[LABEL_KEY[typeOf(project)]]} · <span className="tabular-nums">{project.period}</span>
      </p>
      <h3 className="display text-[clamp(1.6rem,2.6vw,2.4rem)] font-bold leading-[1.05] text-[var(--color-fg)] mb-2">
        {project.title}
      </h3>
      <p className="text-base text-[var(--color-accent)] mb-6">{project.company}</p>
      <p className="text-base leading-relaxed text-[var(--color-fg-muted)] max-w-[60ch] mb-6">{project.description}</p>
      {project.impact.length > 0 && (
        <ul className="space-y-2.5 mb-6">
          {project.impact.slice(0, 3).map((item) => (
            <li key={item} className="flex gap-3 text-base leading-relaxed text-[var(--color-fg)]">
              <span aria-hidden="true" className="text-[var(--color-accent)] select-none">▸</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
      {project.technologies.length > 0 && (
        <p className="text-sm text-[var(--color-fg-dim)] pt-5 mb-6 border-t border-[var(--rule)]">
          {project.technologies.join(' · ')}
        </p>
      )}
      {href && (
        <a
          href={href}
          tabIndex={ctaTabbable ? undefined : -1}
          className="group/cta inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold border border-[var(--rule-hot)] text-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-[var(--color-bg)] transition-[background-color,color] duration-200 ease-out"
        >
          {copy.readMore}
          <span aria-hidden="true" className="transition-transform duration-200 ease-out group-hover/cta:translate-x-1">→</span>
        </a>
      )}
    </>
  );
}

/** Year · title · company. `arrow` is the trailing glyph's classes. */
function RowContent({ p, on, arrow }: { p: BentoProject; on: boolean; arrow: string }) {
  return (
    <>
      <span className="relative w-[4ch] shrink-0 text-sm tabular-nums text-[var(--color-fg-dim)]">{startYear(p.period)}</span>
      <span className="relative min-w-0 flex-1">
        <span
          className={`block text-base font-semibold leading-snug transition-colors duration-200 ease-out ${
            on ? 'text-[var(--color-accent)]' : 'text-[var(--color-fg)] group-hover:text-[var(--color-accent)]'
          }`}
        >
          {p.title}
        </span>
        <span className="block text-sm text-[var(--color-fg-muted)] mt-1">{p.company}</span>
      </span>
      <span aria-hidden="true" className={`relative text-[var(--color-accent)] transition-[opacity,transform] duration-200 ease-out ${arrow}`}>
        →
      </span>
    </>
  );
}

const ROW = 'group relative w-full text-left items-baseline gap-4 px-4 py-5 outline-none focus-visible:ring-1 focus-visible:ring-[var(--rule-hot)]';

export default function ProjectsGrid({ projects, lang, copy }: Props) {
  const [filter, setFilter] = useState<FilterKey>('all');
  // Desktop: which case the panel shows. Mobile: which row is expanded (-1 = none).
  const [active, setActive] = useState(0);

  const detailBase = lang === 'es' ? '/es/proyectos' : '/en/projects';
  const href = (p: BentoProject) => (p.slug ? `${detailBase}/${p.slug}` : null);

  // Only offer filters that have projects: an empty tab is a dead end.
  const counts = useMemo(() => {
    const c: Partial<Record<FilterKey, number>> = { all: projects.length };
    for (const p of projects) c[typeOf(p)] = (c[typeOf(p)] ?? 0) + 1;
    return c;
  }, [projects]);
  const filters = FILTERS.filter((f) => counts[f]);

  const list = filter === 'all' ? projects : projects.filter((p) => typeOf(p) === filter);
  const shown = list[active] ? active : 0; // desktop never shows "nothing"
  const current = list[shown];

  if (!current) {
    return <p className="frame px-4 py-8 text-sm text-[var(--color-fg-dim)]">{copy.empty}</p>;
  }

  return (
    <MotionConfig reducedMotion="user">
      {filters.length > 2 && (
        <div className="flex justify-center mb-10">
          <div
            role="group"
            aria-label={copy.filterLabel}
            className="inline-flex flex-wrap justify-center gap-1 p-1 rounded-[10px] border border-[var(--rule)] bg-[var(--color-bg-elev)]"
          >
            {filters.map((f) => {
              const on = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={on}
                  onClick={() => {
                    setFilter(f);
                    setActive(0);
                  }}
                  className={`relative px-3.5 py-2 text-sm rounded-[7px] transition-colors duration-200 ease-out ${
                    on ? 'text-[var(--color-fg)]' : 'text-[var(--color-fg-dim)] hover:text-[var(--color-fg-muted)]'
                  }`}
                >
                  {on && (
                    <motion.span
                      layoutId="filter-pill"
                      transition={{ duration: 0.22, ease: EASE }}
                      className="absolute inset-0 rounded-[7px] bg-[var(--color-bg-card)]"
                    />
                  )}
                  <span className="relative">
                    {copy.filters[LABEL_KEY[f]]} <span className="tabular-nums text-[var(--color-fg-dim)]">{counts[f]}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-start">
        {/* ── index ── */}
        <ul className="lg:col-span-5 border-y border-[var(--rule)] divide-y divide-[var(--rule)]">
          {list.map((p, i) => {
            const link = href(p);
            const onDesktop = i === shown;
            const open = i === active;
            const caseId = `case-${p.slug ?? i}`;
            const marker = (
              <motion.span
                layoutId="project-marker"
                transition={{ duration: 0.22, ease: EASE }}
                className="absolute inset-0 bg-[var(--color-bg-elev)] border-l-2 border-[var(--color-accent)]"
              />
            );
            const DesktopRow = link ? 'a' : 'button';
            return (
              <li key={p.slug ?? p.title}>
                {/* desktop: hover/focus previews in the panel, click opens the case */}
                <DesktopRow
                  {...(link
                    ? { href: link }
                    : { type: 'button' as const, 'aria-pressed': onDesktop, onClick: () => setActive(i) })}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className={`${ROW} hidden lg:flex cursor-pointer`}
                >
                  {onDesktop && marker}
                  <RowContent p={p} on={onDesktop} arrow={onDesktop ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-1'} />
                </DesktopRow>

                {/* mobile: disclosure */}
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={open ? caseId : undefined}
                  onClick={(e) => {
                    const row = e.currentTarget;
                    setActive(open ? -1 : i);
                    // Collapsing the row above would shift this one up: keep it in view.
                    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
                    requestAnimationFrame(() => row.scrollIntoView({ block: 'nearest', behavior: reduce ? 'instant' : 'smooth' }));
                  }}
                  className={`${ROW} flex lg:hidden scroll-mt-24 ${open ? 'bg-[var(--color-bg-elev)]' : ''}`}
                >
                  <RowContent p={p} on={open} arrow={open ? 'opacity-100 -rotate-90' : 'opacity-40 rotate-90'} />
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      id={caseId}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2, ease: EASE }}
                      className="lg:hidden px-4 pt-2 pb-8"
                    >
                      <CaseBody project={p} href={link} copy={copy} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>

        {/* ── case panel (desktop) ── */}
        <div className="hidden lg:block lg:col-span-7 lg:sticky lg:top-24">
          <div className="frame p-8 xl:p-10 min-h-[460px]">
            {/* popLayout: the outgoing case leaves the flow at once, so the panel never collapses mid-swap */}
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={current.slug ?? current.title}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18, ease: EASE }}
              >
                {/* row link already opens the case: keep the CTA out of the tab order */}
                <CaseBody project={current} href={href(current)} copy={copy} ctaTabbable={false} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}
