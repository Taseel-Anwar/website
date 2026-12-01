import { writeFile } from 'node:fs/promises';
import { pageSeo, siteUrl } from '../src/seo.js';
const paths = Object.keys(pageSeo).filter(path => path !== '/');
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(pageSeo).map(path => `  <url><loc>${siteUrl}${path}</loc></url>`).join('\n')}\n</urlset>\n`;
export const robots = `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`;
await writeFile('public/sitemap.xml', sitemap);
await writeFile('public/robots.txt', robots);
await writeFile('public/_redirects', paths.map(path => `${path} ${path}/index.html 200`).join('\n') + '\n');
const config = {
  trailingSlash: false,
  redirects: [
    ...['taseel-dev.vercel.app', 'website-kappa-ochre-26.vercel.app'].map(host => ({ source: '/:path*', has: [{ type: 'host', value: host }], destination: `${siteUrl}/:path*`, permanent: true })),
    { source: '/index.html', destination: '/', permanent: true },
    ...paths.map(path => ({ source: `${path}/index.html`, destination: path, permanent: true })),
    ...['services','portfolio','about','contact'].map(page => ({ source: `/${page}.html`, destination: `/${page}`, permanent: true }))
  ],
  headers: [{ source: '/:path*', has: [{ type: 'host', value: '.*\\.vercel\\.app' }], headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }],
  rewrites: paths.map(path => ({ source: path, destination: `${path}/index.html` }))
};
await writeFile('vercel.json', JSON.stringify(config, null, 2) + '\n');
