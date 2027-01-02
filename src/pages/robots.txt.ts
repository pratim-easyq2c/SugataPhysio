import type { APIRoute } from 'astro';

/** Crawl rules for the public site. Preview designs stay reachable but are kept out of search. */
export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL('https://pratim-easyq2c.github.io');
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  const root = new URL(base, origin);
  const sitemap = new URL('sitemap-index.xml', root);
  const prefix = base === '/' ? '/' : base;

  const body = [
    'User-agent: *',
    'Allow: /',
    `Disallow: ${prefix}b/`,
    `Disallow: ${prefix}c/`,
    `Disallow: ${prefix}compare/`,
    '',
    `Sitemap: ${sitemap.href}`,
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
