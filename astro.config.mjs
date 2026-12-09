// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import node from '@astrojs/node';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://jialecheng.es',
  output: 'server',
  adapter: node({ mode: 'standalone' }),
  // Behind Traefik/Cloudflare: without this Astro ignores Host/X-Forwarded-Host,
  // builds request URLs as https://localhost and checkOrigin rejects every POST.
  security: {
    allowedDomains: ['jialecheng.es', 'www.jialecheng.es', 'blog.jialecheng.es'].map((hostname) => ({ hostname, protocol: 'https' })),
  },
  vite: {
    plugins: [tailwindcss()]
  },
  integrations: [
    react(),
    sitemap({
      i18n: {
        defaultLocale: 'es',
        locales: { es: 'es-ES', en: 'en-US' },
      },
      filter: (page) => !page.includes('/admin'),
    }),
  ],
});