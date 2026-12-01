import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import { PassThrough } from 'node:stream';
import { createServer } from 'vite';
import React from 'react';
import { renderToPipeableStream } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server.js';
import { pageSeo, siteUrl, socialImage, structuredData } from '../src/seo.js';

const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' });
const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
function render(App, path) {
  return new Promise((resolve, reject) => {
    const output = new PassThrough();
    const chunks = [];
    output.on('data', chunk => chunks.push(chunk));
    output.on('end', () => resolve(Buffer.concat(chunks).toString()));
    output.on('error', reject);
    const stream = renderToPipeableStream(React.createElement(StaticRouter, { location: path }, React.createElement(App)), {
      onAllReady() { stream.pipe(output); },
      onError(error) { reject(error); }
    });
  });
}
try {
  const { default: App } = await server.ssrLoadModule('/src/App.jsx');
  const template = await readFile('dist/index.html', 'utf8');
  const contentAssets = (await readdir('dist/assets')).filter(name => name.startsWith('ContentPages-'));
  for (const [path, seo] of Object.entries({ ...pageSeo, '/404': { title: 'Page not found | Taseel Anwar', description: 'This page could not be found.', noindex: true } })) {
    const markup = await render(App, path);
    const url = `${siteUrl}${path}`;
    const image = seo.image ? `${siteUrl}${seo.image}` : socialImage;
    const preload = seo.kind ? contentAssets.map(name => name.endsWith('.css') ? `<link rel="stylesheet" href="/assets/${name}" />` : `<link rel="modulepreload" href="/assets/${name}" />`).join('\n') : '';
    const tags = seo.noindex ? '<meta name="robots" content="noindex,follow" />' : [
      `<link rel="canonical" href="${url}" />`,
      `<meta name="robots" content="index,follow" />`,
      `<meta property="og:type" content="${seo.kind === 'article' ? 'article' : 'website'}" />`,
      `<meta property="og:title" content="${escape(seo.title)}" />`,
      `<meta property="og:description" content="${escape(seo.description)}" />`,
      `<meta property="og:url" content="${url}" />`,
      `<meta property="og:image" content="${image}" />`,
      `<meta property="og:image:alt" content="${escape(seo.kind === 'project' ? seo.name : 'Taseel Anwar')}" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
      `<meta name="twitter:title" content="${escape(seo.title)}" />`,
      `<meta name="twitter:description" content="${escape(seo.description)}" />`,
      `<meta name="twitter:image" content="${image}" />`,
      `<script id="page-structured-data" type="application/ld+json">${JSON.stringify(structuredData(path)).replaceAll('<', '\\u003c')}</script>`
    ].join('\n');
    const html = template.replace(/<title>.*?<\/title>/, `<title>${escape(seo.title)}</title>`)
      .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${escape(seo.description)}" />`)
      .replace(/<meta property="og:type"[^>]*>/, '')
      .replace(/<meta name="twitter:card"[^>]*>/, '')
      .replace('</head>', `${preload}\n${tags}\n</head>`)
      .replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
    if (seo.noindex) await writeFile('dist/404.html', html);
    else {
      const dir = path === '/' ? 'dist' : `dist${path}`;
      await mkdir(dir, { recursive: true });
      await writeFile(`${dir}/index.html`, html);
    }
  }
} finally {
  await server.close();
}
