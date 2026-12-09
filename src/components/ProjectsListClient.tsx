import { motion, AnimatePresence } from 'framer-motion';
import { useMemo, useState } from 'react';

export interface ListProject {
  slug: string | null;
  title: string;
  company: string;
  period: string;
  description: string;
  technologies: string[];
  category: string;
  icon: string;
  project_type: string;
  tags: string[];
  preview_image?: string | null;
}

interface Props {
  projects: ListProject[];
  lang: 'es' | 'en';
}

const TYPE_COLOR: Record<string, string> = {
  'corporate':    '#a9c8ea',
  'side-project': '#c9b6e4',
  'teaching':     '#e8cfa4',
  'research':     '#b3d6c0',
  'freelance':    '#e8b9a4',
  'oss':          '#a4cfd9',
};

const TYPE_ORDER = ['all', 'corporate', 'side-project', 'freelance', 'teaching', 'research', 'oss'] as const;

const TYPE_LABEL: Record<string, { es: string; en: string }> = {
  'all':          { es: 'Todos',       en: 'All' },
  'corporate':    { es: 'Corporativo', en: 'Corporate' },
  'side-project': { es: 'Side',        en: 'Side' },
  'freelance':    { es: 'Freelance',   en: 'Freelance' },
  'teaching':     { es: 'Docencia',    en: 'Teaching' },
  'research':     { es: 'Research',    en: 'Research' },
  'oss':          { es: 'Open Source', en: 'OSS' },
};

function hexToRgb(hex: string): string {
  const r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return r ? `${parseInt(r[1], 16)},${parseInt(r[2], 16)},${parseInt(r[3], 16)}` : '34,211,238';
}

export default function ProjectsListClient({ projects, lang }: Props) {
  const [filter, setFilter] = useState<string>('all');

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: projects.length };
    projects.forEach((p) => {
      c[p.project_type] = (c[p.project_type] ?? 0) + 1;
    });
    return c;
  }, [projects]);

  const visibleTypes = TYPE_ORDER.filter((t) => t === 'all' || (counts[t] ?? 0) > 0);

  const filtered = useMemo(() => {
    if (filter === 'all') return projects;
    return projects.filter((p) => p.project_type === filter);
  }, [filter, projects]);

  const detailBase = lang === 'es' ? '/es/proyectos' : '/en/projects';

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-wrap justify-center gap-2 mb-10 md:mb-14">
        {visibleTypes.map((t) => {
          const color = TYPE_COLOR[t] ?? '#a9c8ea';
          const rgb = hexToRgb(color);
          const active = filter === t;
          return (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-mono rounded-full transition-all duration-200"
              style={{
                background: active ? `rgba(${rgb},0.18)` : 'rgba(15,15,20,0.6)',
                color: active ? color : '#94a3b8',
                border: `1px solid ${active ? `rgba(${rgb},0.6)` : 'rgba(255,255,255,0.08)'}`,
              }}
            >
              <span className="uppercase tracking-wide">{TYPE_LABEL[t]?.[lang] ?? t}</span>
              <span
                className="px-1.5 py-0.5 text-[0.6rem] rounded"
                style={{
                  background: active ? `rgba(${rgb},0.2)` : 'rgba(255,255,255,0.04)',
                  color: active ? color : '#475569',
                }}
              >
                {counts[t] ?? 0}
              </span>
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((p) => {
            const color = TYPE_COLOR[p.project_type] ?? '#a9c8ea';
            const rgb = hexToRgb(color);
            const href = p.slug ? `${detailBase}/${p.slug}` : null;
            const Wrapper: any = href ? motion.a : motion.div;
            const wrapperProps = href ? { href } : {};
            return (
              <Wrapper
                key={p.slug ?? p.title}
                {...wrapperProps}
                layout
                initial={false}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                className="group relative flex flex-col overflow-hidden rounded-lg min-h-[260px] p-5 cursor-pointer"
                style={{
                  background: `linear-gradient(135deg, rgba(${rgb},0.04) 0%, #1c1e25 60%, #15161b 100%)`,
                  border: `1px solid rgba(${rgb},0.18)`,
                  boxShadow: '0 2px 16px rgba(0,0,0,0.4)',
                }}
              >
                <div
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 right-0 h-[2px] opacity-30 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: `linear-gradient(90deg, ${color}, transparent)` }}
                />

                <div className="flex items-start justify-between mb-3">
                  <span
                    className="inline-flex items-center px-2.5 py-1 text-[0.65rem] font-mono rounded-full tracking-wide uppercase"
                    style={{
                      background: `rgba(${rgb},0.12)`,
                      color,
                      border: `1px solid rgba(${rgb},0.25)`,
                    }}
                  >
                    {TYPE_LABEL[p.project_type]?.[lang] ?? p.category}
                  </span>
                  <span className="text-2xl shrink-0 opacity-70">{p.icon}</span>
                </div>

                <h3
                  className="text-base md:text-lg font-bold leading-tight mb-1 text-slate-100 group-hover:text-white transition-colors"
                >
                  {p.title}
                </h3>

                <div className="flex items-center flex-wrap gap-x-2 gap-y-1 mb-3 text-xs">
                  <span className="font-semibold" style={{ color }}>{p.company}</span>
                  <span style={{ color: '#334155' }}>·</span>
                  <span className="font-mono" style={{ color: '#475569' }}>{p.period}</span>
                </div>

                <p className="text-slate-400 text-xs leading-relaxed mb-4 line-clamp-4 flex-grow">
                  {p.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-3" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                  {p.technologies.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 text-[0.65rem] rounded font-mono"
                      style={{
                        background: 'rgba(15,15,20,0.8)',
                        color: '#64748b',
                        border: '1px solid rgba(255,255,255,0.06)',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                  {p.technologies.length > 5 && (
                    <span className="px-2 py-0.5 text-[0.65rem] rounded font-mono text-slate-600">
                      +{p.technologies.length - 5}
                    </span>
                  )}
                </div>

                {href && (
                  <div
                    className="absolute bottom-3 right-4 text-xs font-mono opacity-0 group-hover:opacity-100 transition-all duration-300"
                    style={{ color }}
                  >
                    {lang === 'es' ? 'Ver detalle' : 'Read more'} →
                  </div>
                )}
              </Wrapper>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <p className="text-center text-slate-500 text-sm font-mono py-12">
          {lang === 'es' ? 'Sin proyectos en esta categoría todavía.' : 'No projects in this category yet.'}
        </p>
      )}
    </div>
  );
}
