import { Link, useLocation } from 'react-router-dom';
import services from './content/services';
import articles from './content/articles';
import projects from './content/projects';
import { projectSlugs } from './content/project-details';
import { projectChallenges, projectFeatures } from './content/project-case-content';
import { breadcrumbs } from './seo';
import './content-pages.css';

function Crumbs({ path }) {
  const trail = breadcrumbs(path);
  return <nav className="cp-crumbs" aria-label="Breadcrumb"><ol>{trail.map((item, i) => <li key={item.path}>{i === trail.length - 1 ? <span aria-current="page">{item.name}</span> : <Link to={item.path}>{item.name}</Link>}</li>)}</ol></nav>;
}
function ContactCta({ title = 'Let’s talk about your project' }) {
  return <section className="cp-cta"><div><h2>{title}</h2><p>Share the workflow, product idea, or technical problem you want to discuss. I work remotely with clients in the USA, UK, UAE, and internationally from Lahore.</p></div><div className="cp-actions"><Link className="cp-button" to="/contact">Discuss your project <span aria-hidden="true">↗</span></Link><a href="mailto:taseel.work@gmail.com">Email Taseel</a></div></section>;
}
function ProjectCards({ slugs }) {
  return <div className="cp-project-grid">{slugs.map(slug => {
    const project = projects[projectSlugs.indexOf(slug)];
    return <article key={slug} className="cp-project"><Link to={`/portfolio/${slug}`}><img src={project.image} alt={`${project.title} interface preview`} loading="lazy" decoding="async" width={project.width} height={project.height} /><h3>{project.title}</h3></Link><p>{project.description}</p><Link className="cp-link" to={`/portfolio/${slug}`}>Read the case study <span aria-hidden="true">→</span></Link></article>;
  })}</div>;
}
function ServicePage({ service }) {
  const guide = articles.find(article => article.slug === service.article);
  return <>
    <header className="cp-hero"><p className="cp-eyebrow">Development services</p><h1>{service.title}</h1><p className="cp-lead">{service.intro}</p><div className="cp-actions"><Link to="/contact" className="cp-button">Discuss your requirements <span aria-hidden="true">↗</span></Link><a href="#service-work">Explore relevant work</a></div></header>
    <section className="cp-split"><h2>Is this the right fit?</h2><p>{service.fit}</p></section>
    <section className="cp-section"><h2>What I can help you build</h2><div className="cp-capabilities">{service.capabilities.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div><h3>Tools and technologies</h3><ul className="cp-tags">{service.tools.map(tool => <li key={tool}>{tool}</li>)}</ul></section>
    <section className="cp-section"><h2>How the work moves forward</h2><ol className="cp-process">{service.process.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol></section>
    <section className="cp-section" id="service-work"><h2>Relevant project work</h2>{service.projects.length ? <ProjectCards slugs={service.projects} /> : <><p>{service.evidence}</p><a className="cp-link" href="https://www.upwork.com/freelancers/~01af62dd25502a2237" target="_blank" rel="noreferrer">Read the existing Upwork feedback ↗</a><p>For examples of adjacent application work, explore <Link to="/portfolio">the portfolio</Link>.</p></>}</section>
    <section className="cp-section cp-faq"><h2>Questions before we start</h2>{service.faqs.map(([question, answer]) => <details key={question}><summary><h3>{question}</h3></summary><p>{answer}</p></details>)}</section>
    <section className="cp-section"><h2>Plan your next step</h2><p><Link to={`/blog/${guide.slug}`}>{guide.title}</Link></p><p>Need a different approach? <Link to="/services">Explore all development and automation services</Link>.</p></section>
    <ContactCta />
  </>;
}
function BlogPage() {
  return <><header className="cp-hero"><p className="cp-eyebrow">Practical guides</p><h1>Better decisions before you build</h1><p className="cp-lead">Notes on planning a product, choosing a developer, and making business workflows more useful.</p></header><div className="cp-article-grid">{articles.map(article => <article className="cp-article-card" key={article.slug}><p className="cp-eyebrow">{article.category}</p><h2><Link to={`/blog/${article.slug}`}>{article.title}</Link></h2><p>{article.description}</p><Link className="cp-link" to={`/blog/${article.slug}`}>Read the guide <span aria-hidden="true">→</span></Link></article>)}</div><ContactCta /></>;
}
function ArticlePage({ article }) {
  const service = services.find(service => service.slug === article.service);
  return <><header className="cp-hero cp-reading"><p className="cp-eyebrow">{article.category}</p><h1>{article.title}</h1><p className="cp-byline">By <Link to="/about">Taseel Anwar</Link> · <time dateTime="2026-12-01">1 December 2026</time></p><p className="cp-lead">{article.intro}</p></header><div className="cp-article-layout"><nav className="cp-toc" aria-label="On this page"><h2>In this guide</h2><ol>{article.sections.map((section, i) => <li key={section.heading}><a href={`#section-${i + 1}`}>{section.heading}</a></li>)}</ol></nav><article className="cp-reading cp-article-body">{article.sections.map((section, i) => <section key={section.heading} id={`section-${i + 1}`}><h2>{section.heading}</h2>{section.paragraphs.map(text => <p key={text}>{text}</p>)}{section.bullets && <ul>{section.bullets.map(text => <li key={text}>{text}</li>)}</ul>}</section>)}<section className="cp-sources"><h2>Official references</h2><ul>{article.sources.map(([title, href]) => <li key={href}><a href={href} target="_blank" rel="noreferrer">{title} ↗</a></li>)}</ul><p>Platform features and prices can change. Check the linked documentation when planning your project.</p></section><section><h2>Related reading and services</h2><p><Link to={`/${service.slug}`}>{service.name} with Taseel Anwar</Link></p><ul>{articles.filter(other => other.slug !== article.slug).sort((a, b) => Number(b.service === article.service) - Number(a.service === article.service)).slice(0, 2).map(other => <li key={other.slug}><Link to={`/blog/${other.slug}`}>{other.title}</Link></li>)}</ul><Link to="/blog">View all guides →</Link></section></article></div><ContactCta title="Have a question about your own project?" /></>;
}
function CaseStudy({ slug }) {
  const i = projectSlugs.indexOf(slug);
  const project = projects[i];
  const related = services.filter(service => service.projects.includes(slug));
  return <><header className="cp-hero"><p className="cp-eyebrow">Project case study</p><h1>{project.title}</h1><p className="cp-lead">{project.description}</p><ul className="cp-tags">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul></header><figure className="cp-case-image"><img src={project.image} alt={`${project.title} application screenshot`} width={project.width} height={project.height} fetchPriority="high" decoding="async" /><figcaption>Interface preview from the existing project portfolio</figcaption></figure><div className="cp-reading"><section className="cp-section"><h2>The workflow addressed</h2><p>{projectChallenges[i]}</p></section><section className="cp-section"><h2>Implemented solution</h2><p>{project.description}</p><h3>Delivered capabilities</h3><p>{project.outcome}</p>{projectFeatures[i].map(([title, text]) => <div key={title}><h3>{title}</h3><p>{text}</p></div>)}</section><section className="cp-section"><h2>Technologies and connections</h2><p>The project portfolio records the following tools and platforms:</p><ul className="cp-tags">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>{project.source && <a className="cp-link" href={project.source} target="_blank" rel="noreferrer">{project.sourceLabel || 'View project evidence on Upwork'} ↗</a>}</section><section className="cp-section"><h2>Results and evidence</h2><p>The result described here is the implemented functionality shown in the project material. Revenue, conversion changes, time savings, and other measured business outcomes have not been published for this project.</p><p>A useful next step for a similar build is to define success measures before development, then compare them with real usage after launch.</p></section><section className="cp-section"><h2>Build something related</h2><ul>{related.map(service => <li key={service.slug}><Link to={`/${service.slug}`}>{service.name}</Link></li>)}</ul><Link to="/portfolio">Back to the project portfolio →</Link></section></div><ContactCta title="Working on a similar challenge?" /></>;
}
export default function ContentPages() {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/$/, '');
  const service = services.find(service => path === `/${service.slug}`);
  const article = articles.find(article => path === `/blog/${article.slug}`);
  const slug = path.startsWith('/portfolio/') ? path.slice('/portfolio/'.length) : null;
  return <main className="content-page"><div className="cp-wrap"><Crumbs path={path} />{service ? <ServicePage service={service} /> : path === '/blog' ? <BlogPage /> : article ? <ArticlePage article={article} /> : projectSlugs.includes(slug) ? <CaseStudy slug={slug} /> : null}</div></main>;
}
