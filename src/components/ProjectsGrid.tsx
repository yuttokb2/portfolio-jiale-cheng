import { motion } from 'framer-motion';
import { useMemo, useState } from 'react';

export interface BentoProject {
  slug: string | null;
  title: string;
  company: string;
  period: string;
  description: string;
  impact: string[];
  technologies: string[];
  category: string;
  icon: string;
  preview_image?: string | null;
  project_type?: string;
  tags?: string[];
  // optional headline metric to highlight
  metric?: { value: string; label: string };
}

interface Props {
  projects: BentoProject[];
  lang: 'es' | 'en';
  filterLabels: { all: string; corporate: string; freelance: string; teaching: string; research: string; oss: string; side: string };
}

const TYPE_COLOR: Record<string, string> = {
  'corporate':    '#a9c8ea',
  'side-project': '#c9b6e4',
  'teaching':     '#e8cfa4',
  'research':     '#b3d6c0',
  'freelance':    '#e8b9a4',
  'oss':          '#a4cfd9',
};

function hexToRgb(hex: string): string {
  const r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return r ? `${parseInt(r[1], 16)},${parseInt(r[2], 16)},${parseInt(r[3], 16)}` : '34,211,238';
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as const } },
};

interface CardProps {
  project: BentoProject;
  size: 'lg' | 'md' | 'sm';
  href: string | null;
  lang: 'es' | 'en';
  index: number;
}

function Card({ project, size, href, lang, index }: CardProps) {
  const [hovered, setHovered] = useState(false);
  const color = TYPE_COLOR[project.project_type ?? 'corporate'] ?? '#a9c8ea';
  const rgb = hexToRgb(color);

  const sizeClasses =
    size === 'lg' ? 'md:col-span-2 md:row-span-2 min-h-[460px]' :
    size === 'md' ? 'md:col-span-1 md:row-span-1 min-h-[220px]' :
    'md:col-span-1 md:row-span-1 min-h-[220px]';

  const padding =
    size === 'lg' ? 'p-6 md:p-8' : 'p-5 md:p-6';

  const titleSize =
    size === 'lg' ? 'text-xl md:text-3xl' : 'text-base md:text-lg';

  const Wrapper: any = href ? motion.a : motion.div;
  const wrapperProps = href ? { href } : {};

  return (
    <Wrapper
      {...wrapperProps}
      whileHover={{ y: -4, transition: { duration: 0.25, ease: [0.16, 1, 0.3, 1] } }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className={`group relative overflow-hidden rounded-lg ${sizeClasses}`}
      style={{
        background: `linear-gradient(135deg, rgba(${rgb},0.06) 0%, #0a0c12 55%, #07080b 100%)`,
        border: `1px solid rgba(${rgb},${hovered ? 0.35 : 0.14})`,
        boxShadow: hovered ? `0 20px 60px rgba(${rgb},0.18), 0 4px 20px rgba(${rgb},0.10)` : '0 2px 16px rgba(0,0,0,0.4)',
        transition: 'box-shadow 0.3s ease, border-color 0.3s ease',
      }}
    >
      {/* Watermark icon (lg only) */}
      {size === 'lg' && (
        <span
          aria-hidden="true"
          className="absolute right-2 -top-2 select-none pointer-events-none"
          style={{ fontSize: '12rem', opacity: 0.06, lineHeight: 1, filter: 'blur(0.5px)' }}
        >
          {project.icon}
        </span>
      )}

      {/* Subtle grid inside card */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none" style={{
        backgroundImage: 'linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)',
        backgroundSize: '24px 24px',
        maskImage: 'linear-gradient(135deg, black, transparent 70%)',
        WebkitMaskImage: 'linear-gradient(135deg, black, transparent 70%)',
      }}></div>

      {/* Bottom accent line */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-[2px]"
        style={{
          background: `linear-gradient(90deg, ${color}, transparent)`,
          opacity: hovered ? 1 : 0.3,
          transition: 'opacity 0.3s ease',
        }}
      />

      <div className={`relative flex flex-col h-full ${padding}`}>
        {/* Top row */}
        <div className="flex items-start justify-between mb-3">
          <span
            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[0.65rem] font-mono rounded-full tracking-wide uppercase"
            style={{
              background: `rgba(${rgb},0.10)`,
              color,
              border: `1px solid rgba(${rgb},0.25)`,
            }}
          >
            <span className="w-1 h-1 rounded-full" style={{ background: color }}></span>
            {project.category}
          </span>
          {size !== 'lg' && (
            <span className="text-xl shrink-0 opacity-70 group-hover:opacity-100 transition-opacity">
              {project.icon}
            </span>
          )}
        </div>

        {/* Title */}
        <h3
          className={`font-bold leading-tight mb-1.5 transition-colors duration-300 ${titleSize}`}
          style={{ color: hovered ? color : '#f1f5f9' }}
        >
          {project.title}
        </h3>

        {/* Company + period */}
        <div className="flex items-center flex-wrap gap-x-2 gap-y-1 mb-3 text-xs">
          <span className="font-semibold" style={{ color }}>{project.company}</span>
          <span className="text-white/15">·</span>
          <span className="font-mono text-white/40">{project.period}</span>
        </div>

        {/* Description */}
        {size === 'lg' ? (
          <p className="text-white/70 text-sm md:text-base leading-relaxed mb-5 max-w-xl">
            {project.description}
          </p>
        ) : (
          <p className="text-white/45 text-xs leading-relaxed mb-3 line-clamp-3">
            {project.description}
          </p>
        )}

        {/* Impact bullets (lg only) */}
        {size === 'lg' && project.impact.length > 0 && (
          <ul className="mb-5 space-y-2">
            {project.impact.slice(0, 3).map((item, i) => (
              <li key={i} className="text-[13px] text-white/75 flex items-start gap-2.5">
                <span className="mt-1 shrink-0 w-1 h-1 rounded-full" style={{ background: color }}></span>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Spacer */}
        <div className="flex-grow" />

        {/* Metric highlight (lg only, if present) */}
        {size === 'lg' && project.metric && (
          <div className="mb-4 inline-flex items-baseline gap-2 px-3 py-2 rounded-lg bg-white/[0.03] border border-white/[0.06] self-start">
            <span className="text-2xl md:text-3xl font-extrabold tabular-nums" style={{ color }}>{project.metric.value}</span>
            <span className="text-[11px] font-mono uppercase tracking-wider text-white/50">{project.metric.label}</span>
          </div>
        )}

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 pt-3" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          {project.technologies.slice(0, size === 'lg' ? 8 : 3).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 text-[0.65rem] rounded font-mono transition-colors duration-200"
              style={{
                background: hovered ? `rgba(${rgb},0.1)` : 'rgba(15,15,20,0.6)',
                color: hovered ? color : 'rgba(255,255,255,0.45)',
                border: `1px solid ${hovered ? `rgba(${rgb},0.25)` : 'rgba(255,255,255,0.06)'}`,
              }}
            >
              {tech}
            </span>
          ))}
        </div>

        {/* CTA hint */}
        {href && (
          <div
            className="absolute bottom-3 right-4 text-xs font-mono transition-all duration-300 inline-flex items-center gap-1"
            style={{
              color,
              opacity: hovered ? 1 : 0.4,
              transform: hovered ? 'translateX(0)' : 'translateX(-4px)',
            }}
          >
            {lang === 'es' ? 'Ver detalle' : 'Read more'}
            <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 6h6M6 3l3 3-3 3"/>
            </svg>
          </div>
        )}
      </div>
    </Wrapper>
  );
}

const FILTERS = ['all', 'corporate', 'freelance', 'side-project', 'research', 'teaching', 'oss'] as const;
type FilterKey = typeof FILTERS[number];

export default function ProjectsGrid({ projects, lang, filterLabels }: Props) {
  const [filter, setFilter] = useState<FilterKey>('all');

  const filtered = useMemo(() => {
    if (filter === 'all') return projects;
    return projects.filter((p) => (p.project_type ?? 'corporate') === filter);
  }, [filter, projects]);

  const [first, ...rest] = filtered;
  const medium = rest.slice(0, 2);
  const small = rest.slice(2, 5);

  const detailBase = lang === 'es' ? '/es/proyectos' : '/en/projects';
  const href = (slug: string | null) => (slug ? `${detailBase}/${slug}` : null);

  const filterKeyMap: Record<FilterKey, keyof typeof filterLabels> = {
    all: 'all',
    corporate: 'corporate',
    freelance: 'freelance',
    'side-project': 'side',
    research: 'research',
    teaching: 'teaching',
    oss: 'oss',
  };

  return (
    <div>
      {/* Filter pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
        {FILTERS.map((f) => {
          const isActive = filter === f;
          const color = f === 'all' ? '#a9c8ea' : TYPE_COLOR[f] ?? '#a9c8ea';
          return (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className="px-3.5 py-1.5 rounded-full text-[12px] font-medium border transition-all"
              style={{
                background: isActive ? `rgba(${hexToRgb(color)},0.12)` : 'rgba(255,255,255,0.03)',
                color: isActive ? color : 'rgba(255,255,255,0.55)',
                borderColor: isActive ? `rgba(${hexToRgb(color)},0.35)` : 'rgba(255,255,255,0.08)',
              }}
            >
              {filterLabels[filterKeyMap[f]]}
            </button>
          );
        })}
      </div>

      {/* No entry animation here on purpose: it server-rendered the cards at
          opacity 0, so any hydration hiccup left the whole grid invisible. */}
      {first ? (
        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-[auto_auto] gap-4 md:gap-5">
          <Card project={first} size="lg" href={href(first.slug)} lang={lang} index={0} />
          {medium.map((p, i) => (
            <Card key={p.slug ?? p.title} project={p} size="md" href={href(p.slug)} lang={lang} index={i + 1} />
          ))}
          {small.map((p, i) => (
            <Card key={p.slug ?? p.title} project={p} size="sm" href={href(p.slug)} lang={lang} index={i + 3} />
          ))}
        </div>
      ) : (
        // Previously this returned null for the whole component — filter pills
        // included — so an empty filter looked like the page had broken.
        <p className="frame px-4 py-8 text-sm text-[var(--color-fg-dim)]">
          <span className="text-[var(--color-accent)]">▸</span>{' '}
          {lang === 'es' ? 'Nada en esta categoría todavía.' : 'Nothing in this category yet.'}
        </p>
      )}
    </div>
  );
}
