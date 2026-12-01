# SEO implementation audit

Website: https://taseelwork.co.uk
Audit date: 1 December 2026

## What changed

The site previously exposed five indexable routes. It now builds 29: the original five, seven dedicated service pages, a blog listing, six articles, and ten case studies from the existing portfolio material. New pages use the current typography, dark surfaces, accent, spacing conventions, and contact flow. No paid CMS, paid API, subscription, or runtime dependency was added.

### Technical findings and fixes

| Finding | Implementation |
| --- | --- |
| Commercial topics shared one Services URL | Seven distinct service routes with original copy, process, tools, related work, FAQ, and contact links |
| No article or case study architecture | Data driven content modules and shared React page templates |
| Social metadata incomplete | Canonical, Open Graph, Twitter image/title/description, and page type generated for every route and updated on navigation |
| Structured data covered the homepage only | WebPage, BreadcrumbList, Service, BlogPosting, and project CreativeWork as appropriate; Person and WebSite on home |
| Unknown routes had no explicit application fallback | Noindex 404 document plus a client route fallback; unknown URLs are excluded from sitemap |
| Old aliases could compete with the canonical domain | Permanent host redirects for the old production aliases; noindex headers on other Vercel hosts |
| Legacy HTML URLs could duplicate public pages | Permanent redirects to the canonical extensionless paths |
| Static sitemap maintenance could miss new pages | One generated metadata registry drives static routes, sitemap, robots, and route configuration |
| New route content could briefly disappear at client startup | Hydration for content routes, with route CSS and module preloads |
| Large portfolio screenshots | Five compressed, resized JPEG derivatives; original files retained |
| Screenshot dimensions were not reserved | Real intrinsic dimensions in portfolio and case study images |
| Hover events rerendered cards repeatedly | Pointer styling updates without React state changes |
| Decorative footer video loaded before it was visible | Visibility based playback with preload none and reduced motion handling |
| Footer resize handler triggered unnecessary state updates | Removed the state update while retaining SVG sizing |

Existing Google Search Console verification content is unchanged. Existing Google Fonts preconnects and display=swap were retained. No region specific doorway pages or fabricated local offices were added. The site remains one English language publication; hreflang is not needed for language versions that do not exist.

## Search intent and content strategy

Research used live search results to inspect commercial wording and official platform documentation for technical accuracy. Search volume and keyword difficulty were not available and have not been invented. Competitor copy was not reused.

| Primary intent | Main page |
| --- | --- |
| Hire Bubble.io developer, no code development services | /bubble-developer |
| Bubble.io MVP development | /mvp-development |
| AI automation developer, business process automation | /ai-automation |
| n8n automation services | /n8n-automation |
| Retool developer | /retool-developer |
| SaaS development | /saas-development |
| API integration services | /api-integration |

The Services overview links to these pages; articles and project case studies link to relevant services. The navigation and footer expose the blog. Target markets are described as remote engagements with USA, UK, UAE, and international clients, with the developer based in Lahore. No claim of offices or verified client presence in each market is made.

## Editorial and evidence limits

Case study names, technologies, screenshots, and implemented capabilities come from the pre-existing portfolio. Challenges are described as the workflow addressed by those capabilities, not as invented client quotations. Business KPIs, revenue, conversion improvements, delivery durations, and time savings are not fabricated. Existing client quotations were retained. There was not enough Retool project material to invent a dedicated Retool case study; its service page explains the evidence available and links to existing Upwork feedback.

Articles include practical evaluation and planning steps and link to relevant official documentation. Pricing guidance does not publish an invented development quote or obsolete platform price. The n8n time calculation is explicitly hypothetical. FAQs are visible native details elements; FAQ rich result eligibility is not claimed and no rating schema was added.

Sources consulted:

- https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- https://developers.google.com/search/docs/essentials
- https://web.dev/articles/vitals
- https://bubble.io/pricing/workload
- https://manual.bubble.io/account-and-marketplace/account-and-billing/pricing-plans
- https://docs.n8n.io/flow-logic/error-handling/
- https://docs.n8n.io/hosting/
- https://docs.retool.com/permissions/quickstart

## Performance measurements

See performance-comparison.json for exact asset sizes. The five selected portfolio images decreased from approximately 6.84 MB to 1.42 MB combined, about 79% less data when those images are loaded. Other original screenshots remain available and were not overwritten.

The main JavaScript bundle is slightly larger because it now contains the expanded route metadata. Long content and its styles load in a separate content route chunk, rather than loading the full article implementation on the homepage. This is not presented as a reduction in total site JavaScript.

Core Web Vitals field results were not available. No LCP, INP, or CLS pass score is claimed. The resize, lazy loading, hydration, and rendering improvements address likely sources of overhead; their impact should be confirmed with field data in Search Console or CrUX. Localhost timing is not a substitute for international visitor performance.

## Validation

The production build includes a failing check for duplicate titles/descriptions, missing H1s, incorrect canonical/OG URLs, unresolved lazy content, invalid JSON-LD, broken internal links and fragments, missing local image paths, sitemap omissions, incorrect robots content, Google verification changes, and missing noindex 404 output.

See seo-build-results.json and responsive-checks.json for the recorded checks. Representative service, blog, article, project, Services, and About pages were checked at 375px and 1440px. All tested pages had one H1, no horizontal overflow, and no broken loaded images. Client navigation and hydration were checked without captured browser errors.

## Maintenance

Edit services.js, articles.js, projects.js, and project-details.js under src/content. Run the production build after adding content; it regenerates the lightweight metadata manifest, route configuration, public sitemap, and robots before building and validating all pages. Keep published article dates accurate if content is revised.

The deployment verification and live HTTP results are reported separately after release. External project URLs and authenticated Upwork content cannot be treated as proof of independently verified commercial outcomes.

## Google Search Console actions after release

1. Keep the verified domain property and submit https://taseelwork.co.uk/sitemap.xml.
2. Use URL Inspection on a service page, article, and case study. Check the rendered HTML and selected canonical.
3. Request indexing for representative new pages; indexing is decided by Google.
4. Monitor Pages, Sitemaps, Core Web Vitals, and Performance reports after data accumulates.
5. Compare relevant commercial queries, countries, and inquiries over time. Review article accuracy and improve weak content with genuine project evidence.

## Remaining recommendations

- Confirm public case study descriptions and screenshots remain approved for publication.
- Add more detailed Retool project evidence when it can be shared legitimately.
- Collect real lead outcomes and conversion events only with an appropriate privacy and measurement plan; none was added silently.
- Review the current CSP, access controls, and Vercel deployment protection separately if changing them is needed; this task did not weaken those protections.
- Check official API and platform documentation periodically because features, pricing, and service limits change.
- Rankings, traffic, and rich results cannot be guaranteed by these changes.
