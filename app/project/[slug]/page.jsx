import { cache } from 'react';
import { notFound } from 'next/navigation';
import sitePages from '../../../content/site-pages.json';
import serviceData from '../../../service-pages.json';
import SitePage from '../../../components/SitePage';
import publishedProjectFallback from '../../../published-projects-fallback.json';

const SITE_URL = 'https://www.eaglebytes.in';
const SERVICE_PAGES = serviceData.pages.map(({ slug: serviceSlug, name }) => ({
  slug: serviceSlug,
  name
}));

function jsonLd(value) {
  return JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026');
}

function projectDescription(project) {
  let description = String(project.summary || project.description || `${project.title} project by Eaglebytes.`)
    .replace(/\s+/g, ' ')
    .trim();
  if (description.length < 140) {
    description += ' Explore website design, features and creative direction in this Eaglebytes portfolio project.';
  }
  if (description.length > 160) {
    const clipped = description.slice(0, 157);
    description = `${clipped.slice(0, clipped.lastIndexOf(' '))}...`;
  }
  return description;
}

function initialProject(project) {
  return {
    slug: project.slug,
    title: project.title,
    category: project.category || '',
    summary: project.summary || '',
    description: project.description || '',
    live_url: project.live_url || '',
    demo_url: project.demo_url || '',
    media: Array.isArray(project.media) ? project.media : [],
    locked: project.locked !== false,
    has_source: Boolean(project.has_source),
    has_prompt: Boolean(project.has_prompt),
    has_archive: Boolean(project.has_archive)
  };
}

function fallbackProject(slug) {
  if (slug === 'velluto-soft-serve') {
    return {
      slug,
      title: 'Velluto Soft Serve',
      category: 'Food & Beverage',
      summary: 'A playful soft-serve storefront demo with product details, cart interactions and warm, cinematic visuals.',
      description: 'Visual storefront demo only. Cart and booking data stay in the visitor’s browser and are not sent to a business or processed as real orders or reservations.',
      live_url: 'https://velluto-soft-serve.onrender.com/',
      demo_url: '/demo/velluto',
      media: [],
      locked: true,
      has_source: false,
      has_prompt: false,
      has_archive: false
    };
  }
  const project = publishedProjectFallback.find((item) => item.slug === slug);
  if (!project) return null;
  return {
    ...project,
    description: project.summary || '',
    live_url: '',
    demo_url: `/demo/${slug}`,
    media: [],
    locked: true,
    has_source: false,
    has_prompt: false,
    has_archive: false
  };
}

const getProject = cache(async (slug) => {
  if (!/^[\w-]+$/.test(slug)) return null;

  const staticProject = fallbackProject(slug);

  const apiOrigin = process.env.BACKEND_URL
    || (process.env.VERCEL === '1'
      ? new URL(SITE_URL).origin
      : `http://127.0.0.1:${process.env.BACKEND_PORT || '3001'}`);
  const url = `${apiOrigin}/api/projects/${encodeURIComponent(slug)}`;

  try {
    const response = await fetch(url, { cache: 'no-store' });
    if (response.status === 404) return staticProject
      ? {
          title: `${staticProject.title} – Eaglebytes`,
          description: projectDescription(staticProject),
          category: staticProject.category || '',
          initialProject: staticProject
        }
      : null;
    if (!response.ok) throw new Error(`Project metadata request failed with status ${response.status}`);
    const project = await response.json();
    return {
      title: `${project.title} – Eaglebytes`,
      description: projectDescription(project),
      category: project.category || '',
      initialProject: initialProject(project)
    };
  } catch (error) {
    console.error('Project metadata could not be loaded:', error);
    if (!staticProject) throw error;
    return {
      title: `${staticProject.title} – Eaglebytes`,
      description: projectDescription(staticProject),
      category: staticProject.category || '',
      initialProject: staticProject
    };
  }
});

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return { title: 'Page not found – Eaglebytes', robots: { index: false, follow: false } };

  const canonicalUrl = `${SITE_URL}/project/${slug}`;
  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: canonicalUrl },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, maxImagePreview: 'large', maxSnippet: -1, maxVideoPreview: -1 }
    },
    openGraph: {
      type: 'article',
      locale: 'en_IN',
      url: canonicalUrl,
      title: project.title,
      description: project.description,
      siteName: 'Eaglebytes',
      images: [{ url: '/eaglebytes-logo-light.png', alt: 'Eaglebytes web design and development studio' }]
    },
    twitter: {
      card: 'summary_large_image',
      title: project.title,
      description: project.description,
      images: ['/eaglebytes-logo-light.png']
    }
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  const page = sitePages.project;
  const gtmId = /^GTM-[A-Z0-9]+$/.test(process.env.GTM_ID || '')
    ? process.env.GTM_ID
    : 'GTM-T7KT6JZ8';
  const canonicalUrl = `${SITE_URL}/project/${slug}`;
  const organizationId = `${SITE_URL}/#organization`;
  const websiteId = `${SITE_URL}/#website`;
  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': organizationId,
      name: 'Eaglebytes',
      url: `${SITE_URL}/`,
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/favicon.svg` },
      sameAs: [
        'https://www.instagram.com/eaglebytes/',
        'https://www.linkedin.com/company/eaglebytes/',
        'https://www.facebook.com/eaglebytes/'
      ],
      areaServed: [
        { '@type': 'City', name: 'Kolkata' },
        { '@type': 'AdministrativeArea', name: 'West Bengal' },
        { '@type': 'Country', name: 'India' }
      ],
      contactPoint: {
        telephone: '+91-89101-56533',
        email: 'hello@eaglebytes.in',
        contactType: 'customer service',
        areaServed: 'IN'
      }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': websiteId,
      name: 'Eaglebytes',
      url: `${SITE_URL}/`,
      publisher: { '@id': organizationId },
      inLanguage: 'en-IN'
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      name: project.title,
      description: project.description,
      url: canonicalUrl,
      inLanguage: 'en-IN',
      isPartOf: { '@id': websiteId },
      about: project.category
        ? { '@type': 'CreativeWork', name: project.title, genre: project.category }
        : { '@id': organizationId }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Portfolio', item: `${SITE_URL}/portfolio` },
        { '@type': 'ListItem', position: 3, name: project.title.replace(/ – Eaglebytes$/, ''), item: canonicalUrl }
      ]
    }
  ];

  return (
    <>
      {page.styles.map((href) => (
        <link key={href} rel="stylesheet" href={href} precedence="default" />
      ))}
      {structuredData.map((schema, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      ))}
      <SitePage
        page={page}
        servicePages={SERVICE_PAGES}
        gtmId={gtmId}
        initialProject={project.initialProject}
      >
        <>
          <nav id="nav" aria-label="Main" />
          <div id="drop" />
          <main id="app" className="pg">
            <div className="wrap">
              <div className="detail">
                <div>
                  <div className="view" id="project-media" aria-label={`${project.initialProject.title} project media`} />
                  <div className="thumbs" id="project-thumbs" />
                </div>
                <div className="info" data-server-rendered-page="project">
                  <a href="/portfolio" className="muted">← All projects</a>
                  <div className="cat" style={{ marginTop: 14 }}>{project.initialProject.category || 'Project'}</div>
                  <h1>{project.initialProject.title}</h1>
                  {project.initialProject.summary && <p className="muted">{project.initialProject.summary}</p>}
                  {project.initialProject.description && <div className="desc">{project.initialProject.description}</div>}
                  {project.initialProject.demo_url && (
                    <a className="btn" href={project.initialProject.demo_url} target="_blank" rel="noopener noreferrer">Open live demo ↗</a>
                  )}
                  {!project.initialProject.demo_url && project.initialProject.live_url && (
                    <a className="btn ghost" href={project.initialProject.live_url} target="_blank" rel="noopener noreferrer">Open live project ↗</a>
                  )}
                  <div id="project-access" />
                </div>
              </div>
            </div>
          </main>
          <footer id="foot" className="ft" />
        </>
      </SitePage>
    </>
  );
}
