// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// TODO(team): set the real production domain before launch.
// `site` drives canonical URLs, Open Graph URLs, and the generated sitemap.
export default defineConfig({
  site: 'https://loom.org',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
