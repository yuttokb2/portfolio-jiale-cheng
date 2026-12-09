// Each section file: `export default { en: {...}, es: {...} }` (same shape in both).
// Register new sections here; keys become `ui.<section>.<path>` in /admin/texts.
import process from './process';
import hero from './hero';
import nav from './nav';
import footer from './footer';
import layout from './layout';
import commandPalette from './commandPalette';
import servicesTeaser from './servicesTeaser';
import faq from './faq';
import cta from './cta';
import scope from './scope';
import logos from './logos';
import projects from './projects';
import projectsGrid from './projectsGrid';
import projectsList from './projectsList';
import skills from './skills';
import stackMatrix from './stackMatrix';
import experience from './experience';
import experienceTimeline from './experienceTimeline';
import llms from './llms';

const sections = {
  process,
  hero,
  nav,
  footer,
  layout,
  commandPalette,
  servicesTeaser,
  faq,
  cta,
  scope,
  logos,
  projects,
  projectsGrid,
  projectsList,
  skills,
  stackMatrix,
  experience,
  experienceTimeline,
  llms,
};

type S = typeof sections;
const pick = <L extends 'es' | 'en'>(lang: L) =>
  Object.fromEntries(Object.entries(sections).map(([k, v]) => [k, v[lang]])) as { [K in keyof S]: S[K][L] };

export const ui = { es: pick('es'), en: pick('en') };
