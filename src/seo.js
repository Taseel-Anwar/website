import { contentSeo } from './content-seo.js';
export const siteUrl = 'https://taseelwork.co.uk';
export const pageSeo = {
  ...contentSeo,
  '/': {
    title: 'Taseel Anwar | Bubble Developer and AI Automation',
    description: 'Taseel Anwar builds Bubble apps, web applications, and n8n automations for founders and businesses worldwide.'
  },
  '/services': {
    title: 'Web Development and AI Automation Services | Taseel Anwar',
    description: 'Explore Bubble development, n8n automation, React and Python web applications, AI agents, and business dashboards.'
  },
  '/portfolio': {
    title: 'Bubble Apps and Automation Portfolio | Taseel Anwar',
    description: 'Explore Bubble applications, SaaS products, business dashboards, and n8n automation projects by Taseel Anwar.'
  },
  '/about': {
    title: 'About Taseel Anwar | Developer and Automation Specialist',
    description: 'Meet Taseel Anwar, a Lahore based developer helping businesses build web applications and automate their workflows.'
  },
  '/contact': {
    title: 'Contact Taseel Anwar | Discuss Your Project',
    description: 'Contact Taseel Anwar about Bubble development, web applications, AI automation, and data projects.'
  }
};

export const canonicalUrl = path => `${siteUrl}${path === '/' ? '/' : path.replace(/\/$/, '')}`;
export const socialImage = `${siteUrl}/taseel.jpg`;
export function breadcrumbs(path) {
  if (path === '/') return [];
  const trail = [{ name: 'Home', path: '/' }];
  if (path.startsWith('/blog/')) trail.push({ name: 'Blog', path: '/blog' });
  else if (path.startsWith('/portfolio/')) trail.push({ name: 'Portfolio', path: '/portfolio' });
  else if (contentSeo[path]?.kind === 'service') trail.push({ name: 'Services', path: '/services' });
  trail.push({ name: contentSeo[path]?.name || ({ '/services': 'Services', '/portfolio': 'Portfolio', '/about': 'About', '/contact': 'Contact' })[path] || 'Page', path });
  return trail;
}
export function structuredData(path) {
  const seo = pageSeo[path];
  if (!seo) return [];
  const person = { '@type': 'Person', '@id': `${siteUrl}/#person`, name: 'Taseel Anwar', url: siteUrl, jobTitle: 'Web developer and automation specialist', sameAs: ['https://github.com/Taseel-Anwar', 'https://www.linkedin.com/in/taseel', 'https://www.upwork.com/freelancers/~01af62dd25502a2237'] };
  const page = { '@context': 'https://schema.org', '@type': path === '/contact' ? 'ContactPage' : path === '/about' ? 'AboutPage' : 'WebPage', '@id': `${canonicalUrl(path)}#webpage`, url: canonicalUrl(path), name: seo.title, description: seo.description, isPartOf: { '@id': `${siteUrl}/#website` } };
  const data = [page];
  if (path === '/') data.push({ '@context': 'https://schema.org', ...person }, { '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${siteUrl}/#website`, name: 'Taseel Anwar', url: siteUrl });
  if (seo.kind === 'service') data.push({ '@context': 'https://schema.org', '@type': 'Service', name: seo.name, description: seo.description, url: canonicalUrl(path), provider: person, areaServed: ['United States', 'United Kingdom', 'United Arab Emirates', 'Worldwide'] });
  if (seo.kind === 'article') data.push({ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: seo.name, description: seo.description, datePublished: seo.datePublished, dateModified: seo.datePublished, author: person, mainEntityOfPage: canonicalUrl(path), image: socialImage });
  if (seo.kind === 'project') data.push({ '@context': 'https://schema.org', '@type': 'CreativeWork', name: seo.name, description: seo.description, url: canonicalUrl(path), image: `${siteUrl}${seo.image}`, creator: person });
  const trail = breadcrumbs(path);
  if (trail.length) data.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: trail.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.name, item: canonicalUrl(item.path) })) });
  return data;
}
