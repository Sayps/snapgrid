import type { APIRoute } from 'astro';
import { seoPages } from '../data/seo-pages';
import { blogPosts } from '../data/blog-posts';

const siteBase = import.meta.env.SITE || 'https://snapgrid.app';

// Every route is derived from data so a new page cannot silently fall out of
// the sitemap. Keep this list to pages that actually exist in src/pages.
const staticRoutes = [
  '',
  '/photobooth',
  '/layouts',
  '/studio',
  '/account',
  '/about',
  '/privacy',
  '/spotlight',
  '/ad-free',
  '/contact',
  '/blog',
];

export const GET: APIRoute = () => {
  const now = new Date().toISOString();
  const url = (path: string) => new URL(path, siteBase).href;
  const entry = (path: string, priority: number, freq: string) =>
    `<url><loc>${url(path)}</loc><lastmod>${now}</lastmod><changefreq>${freq}</changefreq><priority>${priority}</priority></url>`;

  const staticUrls = staticRoutes.map((r) =>
    entry(r, r === '' ? 1.0 : ['/photobooth', '/layouts', '/studio'].includes(r) ? 0.9 : 0.6, r === '/blog' ? 'weekly' : 'monthly'),
  );

  const landingUrls = seoPages.map((p) => entry('/' + p.slug, 0.8, 'weekly'));

  const blogUrls = blogPosts.map((p) => entry('/blog/' + p.slug, 0.7, 'monthly'));

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticUrls.join('\n')}
${landingUrls.join('\n')}
${blogUrls.join('\n')}
</urlset>`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml' },
  });
};
