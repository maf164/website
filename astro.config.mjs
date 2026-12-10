import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://matthew-lansdell.com',
  integrations: [sitemap()],
});
