import assert from 'node:assert/strict';
import { readFile, access, stat, readdir, writeFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import { pageSeo, siteUrl, structuredData } from '../src/seo.js';
const paths = Object.keys(pageSeo);
const titles = new Set();
const descriptions = new Set();
const htmlByPath = new Map();
const decode = text => text.replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&#x27;', "'");
for (const [path, seo] of Object.entries(pageSeo)) {
  const html = await readFile(`dist${path === '/' ? '' : path}/index.html`, 'utf8');
  htmlByPath.set(path, html);
  assert.equal([...html.matchAll(/<h1\b/g)].length, 1, `${path}: one H1`);
  const title = decode(html.match(/<title>(.*?)<\/title>/s)?.[1] || '');
  assert.equal(title, seo.title, `${path}: title`);
  assert(!titles.has(title), `${path}: duplicate title`); titles.add(title);
  assert(!descriptions.has(seo.description), `${path}: duplicate description`); descriptions.add(seo.description);
  assert.equal([...html.matchAll(/rel="canonical"/g)].length, 1, `${path}: one canonical`);
  assert(html.includes(`rel="canonical" href="${siteUrl}${path}"`), `${path}: canonical URL`);
  assert(html.includes(`property="og:url" content="${siteUrl}${path}"`), `${path}: OG URL`);
  assert(html.includes('name="twitter:image"'), `${path}: social image`);
  assert(!html.includes('taseel-dev.vercel.app'), `${path}: old domain`);
  assert(!html.includes('Loading page'), `${path}: unresolved lazy rendering`);
  const schema = JSON.parse(html.match(/<script id="page-structured-data" type="application\/ld\+json">(.*?)<\/script>/s)?.[1] || 'null');
  assert.deepEqual(schema, structuredData(path), `${path}: structured data`);
  for (const match of html.matchAll(/<img\b[^>]*src="([^"]+)"[^>]*>/g)) {
    assert(/\balt="[^"]*"/.test(match[0]), `${path}: image alternative missing`);
    if (match[1].startsWith('/')) await access(`dist${match[1]}`);
  }
}
for (const [path, html] of htmlByPath) {
  for (const [, raw] of html.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
    const url = new URL(decode(raw), `${siteUrl}${path}`);
    if (url.origin !== siteUrl) continue;
    const target = url.pathname.replace(/\/$/, '') || '/';
    if (!htmlByPath.has(target)) { await access(`dist${target}`); continue; }
    if (url.hash) assert(htmlByPath.get(target).includes(`id="${decodeURIComponent(url.hash.slice(1))}"`), `${path}: broken anchor ${raw}`);
  }
}
const sitemap = await readFile('dist/sitemap.xml', 'utf8');
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
assert.deepEqual(urls, paths.map(path => `${siteUrl}${path}`));
assert((await readFile('dist/robots.txt', 'utf8')).includes(`${siteUrl}/sitemap.xml`));
assert.equal(await readFile('dist/google4ae50a9168af7bca.html','utf8'), await readFile('public/google4ae50a9168af7bca.html','utf8'));
const notFound = await readFile('dist/404.html','utf8');
assert(notFound.includes('noindex,follow') && notFound.includes('Page not found'));
const assets = {};
for (const file of await readdir('dist/assets')) {
  const bytes = await readFile(`dist/assets/${file}`);
  assets[file] = { bytes: bytes.length, gzipBytes: gzipSync(bytes).length };
}
await writeFile('reports/seo-build-results.json', JSON.stringify({ routeCount:paths.length, routes:paths, assets, checks:'Passed: titles, H1s, canonical, OG, social image, schema, HTML, internal links and anchors, local image paths, sitemap, robots, verification, 404' }, null, 2) + '\n');
console.log(`SEO checks passed for ${paths.length} indexable routes; internal links, metadata, sitemap, and verification validated.`);
