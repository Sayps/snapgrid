import type { APIRoute } from 'astro';

// Generated instead of served from public/ so the Sitemap line always names the
// host the build is deployed to. A static file pointed at snapgrid.app while the
// site was served elsewhere, which is exactly the kind of claim a crawler checks.
export const GET: APIRoute = ({ site }) => {
  const base = site?.href || 'https://snapgrid.app/';
  const origin = base.replace(/\/$/, '');
  const body = `User-agent: *
Allow: /

# AI agents: quick reference for this site
# ${origin}/llms.txt

Sitemap: ${origin}/sitemap.xml
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
