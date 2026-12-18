import { notFound, permanentRedirect } from 'next/navigation';
import sitePages from '../../content/site-pages.json';
import serviceData from '../../service-pages.json';
import ServiceLanding from '../../components/ServiceLanding';
import SitePage from '../../components/SitePage';

const SITE_URL = 'https://www.eaglebytes.in';
const SERVICE_PAGES = serviceData.pages;
const STATIC_ROUTES = [
  'about',
  'account',
  'admin',
  'login',
  'portfolio',
  'pricing',
  'privacy-policy',
  'register',
  'services',
  'solutions',
  'terms-of-service'
];
const SERVICE_SHELL = {
  title: '',
  description: '',
  bodyAttrs: { 'data-page': 'service-detail' },
  styles: ['/style.css', '/site.css'],
  scripts: ['/analytics.js', '/lib.js', '/site.js', '/interaction-guard.js'],
  inlineStyles: [],
  content: []
};
const SERVICE_LINKS = SERVICE_PAGES.map(({ slug, name }) => ({ slug, name }));

function routePath(slug = []) {
  return slug.join('/');
}

function getPage(slug = []) {
  const route = routePath(slug);
  if (route === '') return sitePages.home;
  if (slug.length === 2 && slug[0] === 'services') {
    return SERVICE_PAGES.find((service) => service.slug === slug[1]) || null;
  }
  if (slug.length !== 1 || slug[0] === 'project') return null;
  return sitePages[slug[0]] || null;
}

function jsonLd(value) {
  return JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026');
}

function getGtmId() {
  return /^GTM-[A-Z0-9]+$/.test(process.env.GTM_ID || '')
    ? process.env.GTM_ID
    : 'GTM-T7KT6JZ8';
}

export async function generateStaticParams() {
  return [
    { slug: [] },
    ...STATIC_ROUTES.map((route) => ({ slug: [route] })),
    ...SERVICE_PAGES.map((service) => ({ slug: ['services', service.slug] }))
  ];
}

export async function generateMetadata({ params }) {
  const { slug = [] } = await params;
  const page = getPage(slug);
  if (!page) return { title: 'Page not found – Eaglebytes', robots: { index: false, follow: false } };

  const title = page.title;
  const description = page.description;
  const pathname = slug.length ? `/${slug.join('/')}` : '/';
  const noIndex = ['admin', 'account', 'login', 'register'].includes(slug[0]);
  return {
    title,
    description,
    alternates: { canonical: `${SITE_URL}${pathname}` },
    robots: noIndex
      ? { index: false, follow: false, googleBot: { index: false, follow: false } }
      : {
          index: true,
          follow: true,
          googleBot: { index: true, follow: true, maxImagePreview: 'large', maxSnippet: -1, maxVideoPreview: -1 }
        },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      url: `${SITE_URL}${pathname}`,
      title,
      description,
      siteName: 'Eaglebytes',
      images: [{ url: '/eaglebytes-logo-light.png', alt: 'Eaglebytes web design and development studio' }]
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/eaglebytes-logo-light.png']
    }
  };
}

export default async function Page({ params, searchParams }) {
  const { slug = [] } = await params;
  const lastSegment = slug.at(-1);
  if (lastSegment?.toLowerCase().endsWith('.html')) {
    const cleanSlug = [...slug];
    cleanSlug[cleanSlug.length - 1] = lastSegment.replace(/\.html$/i, '');
    if (cleanSlug.at(-1)?.toLowerCase() === 'index') cleanSlug.pop();
    const query = await searchParams;
    const search = new URLSearchParams();
    for (const [key, value] of Object.entries(query || {})) {
      for (const item of Array.isArray(value) ? value : [value]) search.append(key, item);
    }
    const suffix = search.size ? `?${search}` : '';
    permanentRedirect(`${cleanSlug.length ? `/${cleanSlug.join('/')}` : '/'}${suffix}`);
  }
  const page = getPage(slug);
  if (!page) notFound();

  const servicePages = SERVICE_LINKS;
  const gtmId = getGtmId();
  const pathname = slug.length ? `/${slug.join('/')}` : '/';
  const title = page.title;
  const description = page.description;
  const organizationId = `${SITE_URL}/#organization`;
  const websiteId = `${SITE_URL}/#website`;
  const canonicalUrl = `${SITE_URL}${pathname}`;
  const noIndex = ['admin', 'account', 'login', 'register'].includes(slug[0]);
  const service = slug[0] === 'services' && slug.length > 1 ? page : null;
  const initialSeoRoute = ['services', 'solutions', 'portfolio', 'pricing'].includes(slug[0]) && slug.length === 1
    ? slug[0]
    : undefined;
  const structuredData = noIndex ? [] : [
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
        '@type': 'ContactPoint',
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
      name: title,
      description,
      url: canonicalUrl,
      inLanguage: 'en-IN',
      isPartOf: { '@id': websiteId },
      about: service
        ? { '@type': 'Service', name: service.name }
        : { '@id': organizationId }
    }
  ];

  if (!noIndex && pathname === '/services') {
    structuredData.push({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: servicePages.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'Service',
          name: item.name,
          url: `${SITE_URL}/services/${item.slug}`,
          provider: { '@id': organizationId }
        }
      }))
    });
  }

  if (!noIndex && service) {
    structuredData.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${canonicalUrl}#service`,
      name: service.name,
      serviceType: service.name,
      description: service.description,
      url: canonicalUrl,
      provider: { '@id': organizationId },
      areaServed: [{ '@type': 'City', name: 'Kolkata' }, { '@type': 'Country', name: 'India' }]
    });
  }

  if (!noIndex && pathname !== '/') {
    const breadcrumbItems = [{ name: 'Home', url: `${SITE_URL}/` }];
    if (slug[0] === 'services' && slug.length > 1) {
      breadcrumbItems.push({ name: 'Services', url: `${SITE_URL}/services` });
    }
    breadcrumbItems.push({ name: service?.name || title, url: canonicalUrl });
    structuredData.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: breadcrumbItems.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: item.url
      }))
    });
  }

  return (
    <>
      {structuredData.map((schema, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      ))}
      <SitePage
        page={service ? SERVICE_SHELL : page}
        servicePages={servicePages}
        gtmId={gtmId}
        initialSeoRoute={initialSeoRoute}
      >
        {service ? <ServiceLanding service={service} /> : null}
      </SitePage>
    </>
  );
}
