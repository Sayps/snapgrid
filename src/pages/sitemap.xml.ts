import type { APIRoute } from 'astro';
import { seoPages } from '../data/seo-pages';

const siteBase = import.meta.env.SITE || 'https://snapgrid.example';

const staticRoutes = [
  '',
  '/photobooth',
  '/layouts',
  '/account',
  '/about',
  '/privacy',
  '/spotlight',
  '/ad-free',
  '/contact',
];

export const GET: APIRoute = () => {
  const now = new Date().toISOString();
  const landingUrls = seoPages.map((p) => `<url><loc>${new URL('/' + p.slug, siteBase).href}</loc><lastmod>${now}</lastmod><changefreq>weekly</changefreq><priority>0.8</priority></url>`);
  const staticUrls = staticRoutes.map(
    (r) => `<url><loc>${new URL(r, siteBase).href}</loc><lastmod>${now}</lastmod><changefreq>monthly</changefreq><priority>${r === '' ? 1.0 : 0.6}</priority></url>`,
  );

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticUrls.join('\n')}
${landingUrls.join('\n')}
</urlset>`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml' },
  });
};
