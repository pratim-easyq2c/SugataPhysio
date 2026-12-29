// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Phase 1: GitHub Pages project site. Phase 1.1: set `site` to the custom domain and `base` to '/'.
export default defineConfig({
  site: 'https://pratim-easyq2c.github.io',
  base: '/SugataPhysio',
  trailingSlash: 'always',
  // Design variants (/b/, /c/) and the compare page are noindex and left out of the sitemap (D-007).
  integrations: [sitemap({ filter: (page) => !/\/SugataPhysio\/(b|c|compare)\//.test(page) })],
});
