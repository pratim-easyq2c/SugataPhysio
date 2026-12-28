// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Phase 1: GitHub Pages project site. Phase 1.1: set `site` to the custom domain and `base` to '/'.
export default defineConfig({
  site: 'https://pratim-easyq2c.github.io',
  base: '/SugataPhysio',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
