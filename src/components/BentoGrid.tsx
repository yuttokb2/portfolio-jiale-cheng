import { motion } from 'framer-motion';
import { useState } from 'react';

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
}

interface Props {
  projects: BentoProject[];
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

const TYPE_LABEL: Record<string, { es: string; en: string }> = {
  'corporate':    { es: 'Corporativo', en: 'Corporate' },
  'side-project': { es: 'Side Project', en: 'Side Project' },
  'teaching':     { es: 'Docencia', en: 'Teaching' },
  'research':     { es: 'Research', en: 'Research' },
  'freelance':    { es: 'Freelance', en: 'Freelance' },
  'oss':          { es: 'Open Source', en: 'Open Source' },
};

function hexToRgb(hex: string): string {
  const r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return r ? `${parseInt(r[1], 16)},${parseInt(r[2], 16)},${parseInt(r[3], 16)}` : '34,211,238';
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

interface CardProps {
  project: BentoProject;
  size: 'lg' | 'md' | 'sm';
  href: string | null;
  lang: 'es' | 'en';
}

function Card({ project, size, href, lang }: CardProps) {
  const [hovered, setHovered] = useState(false);
  const color = TYPE_COLOR[project.project_type ?? 'corporate'] ?? '#a9c8ea';
  const rgb = hexToRgb(color);
  const typeLabel = TYPE_LABEL[project.project_type ?? 'corporate']?.[lang] ?? project.category;

  const sizeClasses =
    size === 'lg' ? 'md:col-span-2 md:row-span-2 min-h-[420px]' :
    size === 'md' ? 'md:col-span-1 md:row-span-1 min-h-[200px]' :
    'md:col-span-1 md:row-span-1 min-h-[200px]';

  const padding =
    size === 'lg' ? 'p-6 md:p-8' :
    'p-5 md:p-6';

  const titleSize =
    size === 'lg' ? 'text-xl md:text-3xl' :
    'text-base md:text-lg';

  const Wrapper: any = href ? motion.a : motion.div;
  const wrapperProps = href ? { href } : {};

  return (
    <Wrapper
      {...wrapperProps}
      variants={cardVariants}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className={`group relative overflow-hidden rounded-lg cursor-pointer ${sizeClasses}`}
      style={{
        background: `linear-gradient(135deg, rgba(${rgb},0.05) 0%, #1c1e25 60%, #15161b 100%)`,
        border: `1px solid rgba(${rgb},0.18)`,
        boxShadow: hovered ? `0 20px 60px rgba(${rgb},0.20), 0 4px 20px rgba(${rgb},0.12)` : '0 2px 16px rgba(0,0,0,0.4)',
        transition: 'box-shadow 0.3s ease',
      }}
    >
      {/* Background watermark icon - large */}
      {size === 'lg' && (
        <span
          aria-hidden="true"
          className="absolute right-4 top-2 select-none pointer-events-none"
          style={{ fontSize: '8rem', opacity: 0.06, lineHeight: 1 }}
        >
          {project.icon}
        </span>
      )}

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

      {/* Preview image (if provided) */}
      {project.preview_image && (
        <div
          className="absolute inset-0 opacity-25 group-hover:opacity-40 transition-opacity duration-500"
          style={{
            backgroundImage: `url(${project.preview_image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.7), rgba(0,0,0,0.1))',
            WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.7), rgba(0,0,0,0.1))',
          }}
        />
      )}

      <div className={`relative flex flex-col h-full ${padding}`}>
        {/* Top row: type badge + icon */}
        <div className="flex items-start justify-between mb-3">
          <span
            className="inline-flex items-center px-2.5 py-1 text-[0.65rem] font-mono rounded-full tracking-wide uppercase"
            style={{
              background: `rgba(${rgb},0.12)`,
              color,
              border: `1px solid rgba(${rgb},0.25)`,
            }}
          >
            {typeLabel}
          </span>
          {size !== 'lg' && (
            <span className="text-xl shrink-0 opacity-70">{project.icon}</span>
          )}
        </div>

        {/* Title */}
        <h3
          className={`font-bold leading-tight mb-1 transition-colors duration-300 ${titleSize}`}
          style={{ color: hovered ? color : '#f1f5f9' }}
        >
          {project.title}
        </h3>

        {/* Company + period */}
        <div className="flex items-center flex-wrap gap-x-2 gap-y-1 mb-3 text-xs">
          <span className="font-semibold" style={{ color }}>{project.company}</span>
          <span style={{ color: '#334155' }}>·</span>
          <span className="font-mono" style={{ color: '#475569' }}>{project.period}</span>
        </div>

        {/* Description (truncate by size) */}
        {size === 'lg' ? (
          <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-4 max-w-2xl">
            {project.description}
          </p>
        ) : (
          <p className="text-slate-400 text-xs leading-relaxed mb-3 line-clamp-3">
            {project.description}
          </p>
        )}

        {/* Impact bullets (only lg) */}
        {size === 'lg' && project.impact.length > 0 && (
          <ul className="mb-5 space-y-1.5">
            {project.impact.slice(0, 3).map((item, i) => (
              <li key={i} className="text-xs md:text-sm text-slate-300 flex items-start gap-2">
                <span className="mt-0.5 shrink-0 font-bold" style={{ color }}>▸</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Spacer */}
        <div className="flex-grow" />

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 pt-3" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          {project.technologies.slice(0, size === 'lg' ? 8 : 4).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 text-[0.65rem] rounded font-mono transition-colors duration-200"
              style={{
                background: hovered ? `rgba(${rgb},0.1)` : 'rgba(15,15,20,0.8)',
                color: hovered ? color : '#475569',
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
            className="absolute bottom-3 right-4 text-xs font-mono transition-all duration-300"
            style={{
              color,
              opacity: hovered ? 1 : 0.5,
              transform: hovered ? 'translateX(0)' : 'translateX(-4px)',
            }}
          >
            {lang === 'es' ? 'Ver detalle' : 'Read more'} →
          </div>
        )}
      </div>
    </Wrapper>
  );
}

export default function BentoGrid({ projects, lang }: Props) {
  // Layout: [0]=lg, [1,2]=md (right column), [3,4,5]=sm (bottom row)
  const [first, ...rest] = projects;
  const medium = rest.slice(0, 2);
  const small = rest.slice(2, 5);

  if (!first) return null;

  const detailBase = lang === 'es' ? '/es/proyectos' : '/en/projects';
  const href = (slug: string | null) => (slug ? `${detailBase}/${slug}` : null);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-[auto_auto] gap-4 md:gap-5"
    >
      <Card project={first} size="lg" href={href(first.slug)} lang={lang} />
      {medium.map((p) => (
        <Card key={p.slug ?? p.title} project={p} size="md" href={href(p.slug)} lang={lang} />
      ))}
      {small.map((p) => (
        <Card key={p.slug ?? p.title} project={p} size="sm" href={href(p.slug)} lang={lang} />
      ))}
    </motion.div>
  );
}
