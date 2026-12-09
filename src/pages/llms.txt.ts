import type { APIRoute } from 'astro';
import { getTexts, publicClient, type Lang } from '../lib/texts';

// Plain-markdown profile for LLMs / crawlers (llmstxt.org convention).
// Same sources as the HTML pages (code defaults + admin overrides + DB), never pricing.
const SITE = 'https://jialecheng.es';
const strip = (s = '') => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

export const GET: APIRoute = async ({ url, locals }) => {
  const lang: Lang = url.searchParams.get('lang') === 'es' ? 'es' : 'en';
  const t = await getTexts(locals, lang);
  const L = t.ui.llms;

  let jobs: { title: string; company: string; date?: string; description?: string }[] = t.experience.jobs;
  let skills: { category: string; skills: string[] }[] = t.skills.groups;
  let projects: { title: string; company: string; period: string; description: string; impact?: string[]; technologies?: string[]; slug?: string | null }[] = t.projects.list;

  try {
    const sb = publicClient();
    const [p, e, s] = await Promise.all([
      sb.from('projects').select('title,company,period,description,impact,technologies,slug').order('display_order'),
      sb.from('experience_jobs').select('title,company,date,description').eq('lang', lang).order('display_order'),
      sb.from('skill_groups').select('category,skills').eq('lang', lang).order('display_order'),
    ]);
    if (p.data?.length) projects = p.data;
    if (e.data?.length) jobs = e.data;
    if (s.data?.length) skills = s.data;
  } catch {
    // DB unavailable: static defaults
  }

  const home = `${SITE}/${lang}`;
  const projectsBase = lang === 'es' ? `${SITE}/es/proyectos` : `${SITE}/en/projects`;
  const md = [
    `# Jiale Cheng`,
    '',
    `> ${L.summary}`,
    '',
    strip(t.hero.bio_p1),
    '',
    strip(t.hero.bio_p2),
    '',
    `## ${L.contact}`,
    `- ${L.book}: https://cal.com/jiale-cheng-fgvthq`,
    `- Email: yuttokb2@gmail.com`,
    `- LinkedIn: https://www.linkedin.com/in/jiale-cheng-861375184`,
    `- GitHub: https://github.com/yuttokb2`,
    `- Web: ${home}`,
    '',
    `## ${L.services}`,
    ...t.services.packages.map((pk) => `- **${pk.name}** (${pk.duration}): ${strip(pk.description)}`),
    '',
    `## ${L.experience}`,
    ...jobs.map((j) => `- **${j.title}**, ${j.company}${j.date ? ` (${j.date})` : ''}${j.description ? `: ${strip(j.description)}` : ''}`),
    '',
    `## ${L.projects}`,
    ...projects.flatMap((pr) => [
      `### ${pr.title}`,
      `${pr.company} · ${pr.period}${pr.slug ? ` · ${projectsBase}/${pr.slug}` : ''}`,
      '',
      strip(pr.description),
      ...(pr.impact ?? []).map((i) => `- ${strip(i)}`),
      ...(pr.technologies?.length ? [`- ${L.stack}: ${pr.technologies.join(', ')}`] : []),
      '',
    ]),
    `## ${L.skills}`,
    ...skills.map((g) => `- **${g.category}**: ${g.skills.join(', ')}`),
    '',
    `## ${L.faq}`,
    ...t.faq_teaser.items.flatMap((f) => [`**${strip(f.q)}**`, strip(f.a), '']),
    `## ${L.other}`,
    `- [${L.otherLang}](${SITE}/llms.txt${lang === 'es' ? '' : '?lang=es'})`,
    `- [Blog](${SITE}/blog/)`,
    '',
  ].join('\n');

  return new Response(md, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=600',
    },
  });
};
